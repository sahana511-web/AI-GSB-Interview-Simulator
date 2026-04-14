'use client';

import { GeneratedQuestion } from '@/lib/types';

const categoryConfig = {
  behavioral: { label: 'Behavioral', bg: 'bg-cyan', text: 'text-dark' },
  case: { label: 'Case Study', bg: 'bg-yellow', text: 'text-dark' },
  situational: { label: 'Situational', bg: 'bg-purple', text: 'text-white' },
};

const difficultyConfig = {
  easy: { bg: 'bg-cyan-light', text: 'text-cyan' },
  medium: { bg: 'bg-yellow-light', text: 'text-yellow' },
  hard: { bg: 'bg-coral-light', text: 'text-coral' },
};

export default function QuestionCard({ question }: { question: GeneratedQuestion }) {
  const cat = categoryConfig[question.category];
  const diff = difficultyConfig[question.difficulty];

  return (
    <div className="rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <span className={`rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wide ${cat.bg} ${cat.text}`}>
          {cat.label}
        </span>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${diff.bg} ${diff.text}`}>
          {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
        </span>
      </div>
      <p className="text-lg font-medium leading-relaxed text-dark">{question.question}</p>
    </div>
  );
}
