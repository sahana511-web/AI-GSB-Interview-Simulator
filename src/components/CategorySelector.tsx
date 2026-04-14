'use client';

import { QuestionCategory, Difficulty } from '@/lib/types';

interface CategorySelectorProps {
  category: QuestionCategory;
  difficulty: Difficulty;
  onCategoryChange: (c: QuestionCategory) => void;
  onDifficultyChange: (d: Difficulty) => void;
}

const categories: { value: QuestionCategory; label: string; description: string; color: string; activeColor: string }[] = [
  { value: 'behavioral', label: 'Behavioral', description: 'STAR method questions', color: 'border-cyan/30 hover:border-cyan', activeColor: 'border-cyan bg-cyan-light ring-1 ring-cyan' },
  { value: 'case', label: 'Case Study', description: 'Business scenario analysis', color: 'border-yellow/30 hover:border-yellow', activeColor: 'border-yellow bg-yellow-light ring-1 ring-yellow' },
  { value: 'situational', label: 'Situational', description: 'Hypothetical scenarios', color: 'border-purple/30 hover:border-purple', activeColor: 'border-purple bg-purple-light ring-1 ring-purple' },
];

const difficulties: { value: Difficulty; label: string; activeColor: string }[] = [
  { value: 'easy', label: 'Easy', activeColor: 'bg-cyan text-dark font-bold' },
  { value: 'medium', label: 'Medium', activeColor: 'bg-yellow text-dark font-bold' },
  { value: 'hard', label: 'Hard', activeColor: 'bg-coral text-white font-bold' },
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
        <label className="mb-3 block text-sm font-bold text-dark uppercase tracking-wider">Question Type</label>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {categories.map((c) => (
            <button
              key={c.value}
              onClick={() => onCategoryChange(c.value)}
              className={`rounded-xl border-2 p-4 text-left transition-all ${
                category === c.value ? c.activeColor : `${c.color} bg-white`
              }`}
            >
              <div className="font-bold text-dark">{c.label}</div>
              <div className="mt-1 text-xs text-gray-500">{c.description}</div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="mb-3 block text-sm font-bold text-dark uppercase tracking-wider">Difficulty Level</label>
        <div className="flex gap-3">
          {difficulties.map((d) => (
            <button
              key={d.value}
              onClick={() => onDifficultyChange(d.value)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                difficulty === d.value
                  ? d.activeColor
                  : 'border-2 border-gray-200 bg-white text-gray-500 hover:border-gray-300'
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
