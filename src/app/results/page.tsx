'use client';

import { useRouter } from 'next/navigation';
import { useInterview } from '@/context/InterviewContext';
import FeedbackPanel from '@/components/FeedbackPanel';
import QuestionCard from '@/components/QuestionCard';

export default function ResultsPage() {
  const router = useRouter();
  const { currentQuestion, feedback, userAnswer, answerMode } = useInterview();

  if (!feedback || !currentQuestion) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
            <svg className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
            </svg>
          </div>
        </div>
        <h2 className="text-xl font-semibold text-slate-900">No results yet</h2>
        <p className="mt-2 text-sm text-slate-500">
          Complete an interview question to see your detailed feedback here.
        </p>
        <button
          onClick={() => router.push('/interview')}
          className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Start Practicing
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Detailed Results</h1>
        <p className="mt-1 text-sm text-slate-500">
          Review your complete interview feedback below.
        </p>
      </div>

      {/* Question */}
      <div className="mb-6">
        <h3 className="mb-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">Question</h3>
        <QuestionCard question={currentQuestion} />
      </div>

      {/* Your Answer */}
      <div className="mb-6">
        <h3 className="mb-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">Your Answer</h3>
        <div className="rounded-xl border-2 border-slate-200 bg-white p-5">
          <div className="mb-2 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {answerMode === 'freeform' ? 'Free-form' : 'Multiple Choice'}
          </div>
          <p className="text-sm leading-relaxed text-slate-700">{userAnswer}</p>
        </div>
      </div>

      {/* Feedback */}
      <div className="mb-8">
        <h3 className="mb-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">Feedback</h3>
        <div className="rounded-2xl border-2 border-slate-200 bg-white p-6">
          <FeedbackPanel
            feedback={feedback}
            isBehavioral={currentQuestion.category === 'behavioral'}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={() => router.push('/interview')}
          className="flex-1 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
        >
          Practice Again
        </button>
        <button
          onClick={() => router.push('/')}
          className="flex-1 rounded-xl border-2 border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}
