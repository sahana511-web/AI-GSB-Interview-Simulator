'use client';

import { useState } from 'react';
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
  isLoadingMCQ,
  onSubmit,
  isSubmitting,
}: AnswerInputProps) {
  const canSubmit = answerMode === 'freeform'
    ? freeformAnswer.trim().length > 0
    : selectedMCQ !== null;

  return (
    <div className="space-y-4">
      <div className="flex rounded-lg bg-slate-100 p-1">
        <button
          onClick={() => onAnswerModeChange('freeform')}
          className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all ${
            answerMode === 'freeform'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Free-form Answer
        </button>
        <button
          onClick={() => onAnswerModeChange('mcq')}
          className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all ${
            answerMode === 'mcq'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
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
          className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-y"
        />
      ) : isLoadingMCQ ? (
        <div className="flex flex-col items-center gap-3 py-8">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-600" />
          <p className="text-sm text-slate-500">Generating options...</p>
        </div>
      ) : (
        <div className="space-y-3">
          {mcqOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => onMCQSelect(option.id)}
              className={`w-full rounded-xl border-2 p-4 text-left transition-all ${
                selectedMCQ === option.id
                  ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <span className="mr-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">
                {option.id}
              </span>
              <span className="text-sm text-slate-700">{option.text}</span>
            </button>
          ))}
        </div>
      )}

      <button
        onClick={onSubmit}
        disabled={!canSubmit || isSubmitting}
        className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Analyzing your answer...' : 'Submit Answer'}
      </button>
    </div>
  );
}
