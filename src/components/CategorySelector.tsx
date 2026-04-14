'use client';

import { QuestionCategory, Difficulty } from '@/lib/types';

interface CategorySelectorProps {
  category: QuestionCategory;
  difficulty: Difficulty;
  onCategoryChange: (c: QuestionCategory) => void;
  onDifficultyChange: (d: Difficulty) => void;
}

const categories: { value: QuestionCategory; label: string; description: string }[] = [
  { value: 'behavioral', label: 'Behavioral', description: 'STAR method questions' },
  { value: 'case', label: 'Case Study', description: 'Business scenario analysis' },
  { value: 'situational', label: 'Situational', description: 'Hypothetical scenarios' },
];

const difficulties: { value: Difficulty; label: string; color: string }[] = [
  { value: 'easy', label: 'Easy', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { value: 'medium', label: 'Medium', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  { value: 'hard', label: 'Hard', color: 'bg-red-100 text-red-700 border-red-200' },
];

export default function CategorySelector({
  category,
  difficulty,
  onCategoryChange,
  onDifficultyChange,
}: CategorySelectorProps) {
  return (
    <div className="space-y-6">
      <div>
        <label className="mb-3 block text-sm font-medium text-slate-700">Question Type</label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {categories.map((c) => (
            <button
              key={c.value}
              onClick={() => onCategoryChange(c.value)}
              className={`rounded-xl border-2 p-4 text-left transition-all ${
                category === c.value
                  ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="font-medium text-slate-900">{c.label}</div>
              <div className="mt-1 text-xs text-slate-500">{c.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-3 block text-sm font-medium text-slate-700">Difficulty Level</label>
        <div className="flex gap-3">
          {difficulties.map((d) => (
            <button
              key={d.value}
              onClick={() => onDifficultyChange(d.value)}
              className={`rounded-lg border px-5 py-2 text-sm font-medium transition-all ${
                difficulty === d.value
                  ? `${d.color} ring-1 ring-current`
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
