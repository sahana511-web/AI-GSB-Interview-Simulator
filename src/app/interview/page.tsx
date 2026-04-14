'use client';

import { Suspense, useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useInterview } from '@/context/InterviewContext';
import CategorySelector from '@/components/CategorySelector';
import ResumeUpload from '@/components/ResumeUpload';
import JobDescriptionInput from '@/components/JobDescriptionInput';
import QuestionCard from '@/components/QuestionCard';
import AnswerInput from '@/components/AnswerInput';
import FeedbackPanel from '@/components/FeedbackPanel';
import LoadingSpinner from '@/components/LoadingSpinner';
import { QuestionCategory, Difficulty, MCQOption, Feedback, AnswerMode } from '@/lib/types';

type Phase = 'config' | 'question' | 'feedback';

export default function InterviewPage() {
  return (
    <Suspense fallback={<LoadingSpinner message="Loading..." />}>
      <InterviewPageContent />
    </Suspense>
  );
}

function InterviewPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const ctx = useInterview();

  const [phase, setPhase] = useState<Phase>('config');
  const [category, setCategory] = useState<QuestionCategory>('behavioral');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [showJD, setShowJD] = useState(searchParams.get('mode') === 'jd');

  const [isGenerating, setIsGenerating] = useState(false);
  const [answerMode, setAnswerMode] = useState<AnswerMode>('freeform');
  const [freeformAnswer, setFreeformAnswer] = useState('');
  const [mcqOptions, setMCQOptions] = useState<MCQOption[]>([]);
  const [selectedMCQ, setSelectedMCQ] = useState<string | null>(null);
  const [isLoadingMCQ, setIsLoadingMCQ] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [streamText, setStreamText] = useState('');
  const [error, setError] = useState<string | null>(null);

  const fetchMCQOptions = useCallback(async () => {
    if (!ctx.currentQuestion || mcqOptions.length > 0) return;
    setIsLoadingMCQ(true);
    try {
      const res = await fetch('/api/generate-mcq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: ctx.currentQuestion.question,
          category: ctx.currentQuestion.category,
        }),
      });
      const data = await res.json();
      if (data.options) {
        setMCQOptions(data.options);
      }
    } catch {
      setError('Failed to generate options');
    } finally {
      setIsLoadingMCQ(false);
    }
  }, [ctx.currentQuestion, mcqOptions.length]);

  useEffect(() => {
    if (answerMode === 'mcq' && ctx.currentQuestion && mcqOptions.length === 0) {
      fetchMCQOptions();
    }
  }, [answerMode, ctx.currentQuestion, mcqOptions.length, fetchMCQOptions]);

  async function handleGenerateQuestion() {
    setIsGenerating(true);
    setError(null);

    try {
      const res = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          difficulty,
          jobDescription: ctx.jobDescription || undefined,
          resumeText: ctx.resumeText || undefined,
          companyInfo: ctx.companyInfo || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to generate question');
        return;
      }

      ctx.setCurrentQuestion({ question: data.question, category, difficulty });
      setFreeformAnswer('');
      setMCQOptions([]);
      setSelectedMCQ(null);
      setAnswerMode('freeform');
      setPhase('question');
    } catch {
      setError('Failed to generate question. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleSubmitAnswer() {
    if (!ctx.currentQuestion) return;

    const answer = answerMode === 'freeform'
      ? freeformAnswer
      : mcqOptions.find((o) => o.id === selectedMCQ)?.text || '';

    setIsSubmitting(true);
    setStreamText('');
    setError(null);

    try {
      const res = await fetch('/api/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: ctx.currentQuestion.question,
          category: ctx.currentQuestion.category,
          answer,
          answerMode,
          resumeText: ctx.resumeText || undefined,
        }),
      });

      if (!res.ok) {
        setError('Failed to evaluate answer');
        setIsSubmitting(false);
        return;
      }

      const reader = res.body?.getReader();
      if (!reader) {
        setError('Streaming not supported');
        setIsSubmitting(false);
        return;
      }

      const decoder = new TextDecoder();
      let accumulated = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });

        const lines = chunk.split('\n');
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const eventData = JSON.parse(line.slice(6));
              if (eventData.type === 'content_block_delta' && eventData.delta?.text) {
                accumulated += eventData.delta.text;
                setStreamText(accumulated);
              }
            } catch {
              // Skip non-JSON lines
            }
          }
        }
      }

      try {
        const feedback: Feedback = JSON.parse(accumulated);
        ctx.setFeedback(feedback);
        ctx.setUserAnswer(answer);
        ctx.setAnswerMode(answerMode);
        setPhase('feedback');
      } catch {
        const jsonMatch = accumulated.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const feedback: Feedback = JSON.parse(jsonMatch[0]);
          ctx.setFeedback(feedback);
          ctx.setUserAnswer(answer);
          ctx.setAnswerMode(answerMode);
          setPhase('feedback');
        } else {
          setError('Failed to parse feedback. Please try again.');
        }
      }
    } catch {
      setError('Failed to evaluate answer. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleTryAnother() {
    ctx.setCurrentQuestion(null);
    ctx.setFeedback(null);
    setFreeformAnswer('');
    setMCQOptions([]);
    setSelectedMCQ(null);
    setStreamText('');
    setError(null);
    setPhase('config');
  }

  const stepColors = ['bg-cyan', 'bg-yellow', 'bg-pink'];
  const stepTextColors = ['text-cyan', 'text-yellow', 'text-pink'];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      {/* Progress Steps */}
      <div className="mb-8 flex items-center justify-center gap-2">
        {[
          { key: 'config', label: 'Setup' },
          { key: 'question', label: 'Answer' },
          { key: 'feedback', label: 'Feedback' },
        ].map((step, i) => {
          const phaseIndex = ['config', 'question', 'feedback'].indexOf(phase);
          const isActive = phase === step.key;
          const isCompleted = phaseIndex > i;

          return (
            <div key={step.key} className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  isActive
                    ? `${stepColors[i]} text-dark`
                    : isCompleted
                    ? `${stepColors[i]}/30 ${stepTextColors[i]}`
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {isCompleted ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={`text-sm font-semibold ${
                  isActive ? stepTextColors[i] : 'text-gray-400'
                }`}
              >
                {step.label}
              </span>
              {i < 2 && <div className="mx-2 h-px w-8 bg-gray-200" />}
            </div>
          );
        })}
      </div>

      {error && (
        <div className="mb-6 rounded-xl border-2 border-coral/30 bg-coral-light p-4 text-sm text-coral font-medium">
          {error}
        </div>
      )}

      {/* Config Phase */}
      {phase === 'config' && (
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-extrabold text-dark">Set Up Your Practice</h2>
            <p className="mt-1 text-sm text-gray-500">
              Configure your interview question preferences below.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 space-y-6 shadow-sm">
            <div>
              <h3 className="mb-4 text-sm font-bold text-dark uppercase tracking-wider">
                Resume (Optional)
              </h3>
              <ResumeUpload />
            </div>

            <hr className="border-gray-100" />

            <CategorySelector
              category={category}
              difficulty={difficulty}
              onCategoryChange={setCategory}
              onDifficultyChange={setDifficulty}
            />

            <hr className="border-gray-100" />

            <div>
              <button
                onClick={() => setShowJD(!showJD)}
                className="flex items-center gap-2 text-sm font-semibold text-pink hover:opacity-80 transition-opacity"
              >
                <svg
                  className={`h-4 w-4 transition-transform ${showJD ? 'rotate-90' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
                {showJD ? 'Hide' : 'Add'} Job Description & Company Info
              </button>
              {showJD && (
                <div className="mt-4">
                  <JobDescriptionInput />
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleGenerateQuestion}
            disabled={isGenerating}
            className="w-full rounded-xl bg-purple px-6 py-4 text-base font-bold text-white transition-all hover:opacity-90 hover:shadow-lg hover:shadow-purple/25 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? 'Generating Question...' : 'Generate Question'}
          </button>

          {isGenerating && <LoadingSpinner message="Crafting your interview question..." />}
        </div>
      )}

      {/* Question Phase */}
      {phase === 'question' && ctx.currentQuestion && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-dark">Your Question</h2>
            <p className="mt-1 text-sm text-gray-500">
              Read the question carefully and provide your best answer.
            </p>
          </div>

          <QuestionCard question={ctx.currentQuestion} />

          <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-sm">
            <AnswerInput
              answerMode={answerMode}
              onAnswerModeChange={setAnswerMode}
              freeformAnswer={freeformAnswer}
              onFreeformChange={setFreeformAnswer}
              mcqOptions={mcqOptions}
              selectedMCQ={selectedMCQ}
              onMCQSelect={setSelectedMCQ}
              isLoadingMCQ={isLoadingMCQ}
              onSubmit={handleSubmitAnswer}
              isSubmitting={isSubmitting}
            />
          </div>

          {isSubmitting && streamText && (
            <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-sm">
              <p className="text-sm text-gray-500 mb-2 font-medium">Analyzing your answer...</p>
              <div className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-cyan via-purple to-pink animate-pulse" style={{ width: '70%' }} />
              </div>
            </div>
          )}

          <button
            onClick={handleTryAnother}
            className="text-sm font-semibold text-gray-400 hover:text-dark transition-colors"
          >
            &larr; Back to setup
          </button>
        </div>
      )}

      {/* Feedback Phase */}
      {phase === 'feedback' && ctx.feedback && (
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-extrabold text-dark">Your Results</h2>
            <p className="mt-1 text-sm text-gray-500">
              Here&apos;s how you did and what you can improve.
            </p>
          </div>

          <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-sm">
            <FeedbackPanel
              feedback={ctx.feedback}
              isBehavioral={ctx.currentQuestion?.category === 'behavioral'}
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleTryAnother}
              className="flex-1 rounded-xl bg-purple px-6 py-3 text-sm font-bold text-white transition-all hover:opacity-90 hover:shadow-lg hover:shadow-purple/25"
            >
              Try Another Question
            </button>
            <button
              onClick={() => router.push('/results')}
              className="flex-1 rounded-xl border-2 border-gray-200 bg-white px-6 py-3 text-sm font-bold text-dark transition-colors hover:border-gray-300 hover:bg-gray-50"
            >
              View Full Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
