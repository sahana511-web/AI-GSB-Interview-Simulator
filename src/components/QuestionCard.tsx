'use client';

import { GeneratedQuestion } from '@/lib/types';

const categoryLabels = {
  behavioral: 'Behavioral',
  case: 'Case Study',
  situational: 'Situational',
};

const difficultyStyles = {
  easy: 'bg-emerald-100 text-emerald-700',
  medium: 'bg-amber-100 text-amber-700',
  hard: 'bg-red-100 text-red-700',
};

export default function QuestionCard({ question }: { question: GeneratedQuestion }) {
  return (
    <div className="rounded-xl border-2 border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
          {categoryLabels[question.category]}
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${difficultyStyles[question.difficulty]}`}>
          {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
        </span>
      </div>
      <p className="text-lg leading-relaxed text-slate-900">{question.question}</p>
    </div>
  );
}
