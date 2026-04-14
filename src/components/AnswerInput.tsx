'use client';

import { MCQOption, AnswerMode } from '@/lib/types';

interface AnswerInputProps {
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  freeformAnswer: string;
  onFreeformChange: (text: string) => void;
  mcqOptions: MCQOption[];
  selectedMCQ: string | null;
  onMCQSelect: (id: string) => void;
  isLoadingMCQ: boolean;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export default function AnswerInput({
  answerMode,
  onAnswerModeChange,
  freeformAnswer,
  onFreeformChange,
  mcqOptions,
  selectedMCQ,
  onMCQSelect,
  onSubmit,
  isSubmitting,
  isLoadingMCQ,
}: AnswerInputProps) {
  const canSubmit = answerMode === 'freeform'
    ? freeformAnswer.trim().length > 0
    : selectedMCQ !== null;

  return (
    <div className="space-y-4">
      {/* Mode Toggle */}
      <div className="flex rounded-xl bg-gray-100 p-1">
        <button
          onClick={() => onAnswerModeChange('freeform')}
          className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
            answerMode === 'freeform'
              ? 'bg-white text-dark shadow-sm'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Free-form Answer
        </button>
        <button
          onClick={() => onAnswerModeChange('mcq')}
          className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
            answerMode === 'mcq'
              ? 'bg-white text-dark shadow-sm'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          Multiple Choice
        </button>
      </div>

      {answerMode === 'freeform' ? (
        <textarea
          value={freeformAnswer}
          onChange={(e) => onFreeformChange(e.target.value)}
          placeholder="Type your answer here. For behavioral questions, try using the STAR method (Situation, Task, Action, Result)..."
          rows={6}
          className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-sm text-dark placeholder:text-gray-400 transition-all focus:border-purple focus:outline-none focus:ring-2 focus:ring-purple/20 resize-y"
        />
      ) : isLoadingMCQ ? (
        <div className="flex flex-col items-center gap-3 py-8">
          <div className="h-7 w-7 animate-spin rounded-full border-3 border-gray-200 border-t-purple" />
          <p className="text-sm text-gray-500 font-medium">Generating options...</p>
        </div>
      ) : (
        <div className="space-y-3">
          {mcqOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => onMCQSelect(option.id)}
              className={`w-full rounded-xl border-2 p-4 text-left transition-all ${
                selectedMCQ === option.id
                  ? 'border-purple bg-purple-light ring-1 ring-purple'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <span className={`mr-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-sm font-bold ${
                selectedMCQ === option.id ? 'bg-purple text-white' : 'bg-gray-100 text-gray-600'
              }`}>
                {option.id}
              </span>
              <span className="text-sm text-gray-700">{option.text}</span>
            </button>
          ))}
        </div>
      )}

      <button
        onClick={onSubmit}
        disabled={!canSubmit || isSubmitting}
        className="w-full rounded-xl bg-purple px-6 py-3.5 text-sm font-bold text-white transition-all hover:opacity-90 hover:shadow-lg hover:shadow-purple/25 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Analyzing your answer...' : 'Submit Answer'}
      </button>
    </div>
  );
}
