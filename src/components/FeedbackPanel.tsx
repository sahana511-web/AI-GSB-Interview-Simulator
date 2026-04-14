'use client';

import { Feedback } from '@/lib/types';
import { useState } from 'react';

function ScoreBadge({ score }: { score: number }) {
  let color = 'text-red-600 bg-red-50 border-red-200';
  let label = 'Needs Work';
  if (score >= 8) {
    color = 'text-emerald-600 bg-emerald-50 border-emerald-200';
    label = 'Excellent';
  } else if (score >= 6) {
    color = 'text-indigo-600 bg-indigo-50 border-indigo-200';
    label = 'Good';
  } else if (score >= 4) {
    color = 'text-amber-600 bg-amber-50 border-amber-200';
    label = 'Fair';
  }

  return (
    <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 ${color}`}>
      <span className="text-2xl font-bold">{score}</span>
      <span className="text-xs font-medium">/10 {label}</span>
    </div>
  );
}

export default function FeedbackPanel({ feedback, isBehavioral }: { feedback: Feedback; isBehavioral: boolean }) {
  const [showSample, setShowSample] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Your Feedback</h3>
        <ScoreBadge score={feedback.overallScore} />
      </div>

      {/* Strengths */}
      <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50/50 p-5">
        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-800">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Strengths
        </h4>
        <ul className="space-y-2">
          {feedback.strengths.map((s, i) => (
            <li key={i} className="flex gap-2 text-sm text-emerald-700">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Areas for Improvement */}
      <div className="rounded-xl border-2 border-amber-200 bg-amber-50/50 p-5">
        <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-amber-800">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
          Areas for Improvement
        </h4>
        <ul className="space-y-2">
          {feedback.improvements.map((imp, i) => (
            <li key={i} className="flex gap-2 text-sm text-amber-700">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              {imp}
            </li>
          ))}
        </ul>
      </div>

      {/* STAR Evaluation */}
      {isBehavioral && feedback.starEvaluation && (
        <div className="rounded-xl border-2 border-indigo-200 bg-indigo-50/50 p-5">
          <h4 className="mb-4 text-sm font-semibold text-indigo-800">STAR Framework Evaluation</h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { key: 'situation', label: 'Situation', icon: 'S' },
              { key: 'task', label: 'Task', icon: 'T' },
              { key: 'action', label: 'Action', icon: 'A' },
              { key: 'result', label: 'Result', icon: 'R' },
            ].map(({ key, label, icon }) => (
              <div key={key} className="rounded-lg bg-white p-3 border border-indigo-100">
                <div className="mb-1 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded bg-indigo-600 text-xs font-bold text-white">
                    {icon}
                  </span>
                  <span className="text-sm font-medium text-indigo-900">{label}</span>
                </div>
                <p className="text-xs text-indigo-700">
                  {feedback.starEvaluation![key as keyof typeof feedback.starEvaluation]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sample Response */}
      <div className="rounded-xl border-2 border-slate-200 bg-white p-5">
        <button
          onClick={() => setShowSample(!showSample)}
          className="flex w-full items-center justify-between"
        >
          <h4 className="text-sm font-semibold text-slate-700">Sample Response</h4>
          <svg
            className={`h-5 w-5 text-slate-400 transition-transform ${showSample ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </button>
        {showSample && (
          <p className="mt-3 text-sm leading-relaxed text-slate-600 border-t border-slate-100 pt-3">
            {feedback.sampleResponse}
          </p>
        )}
      </div>
    </div>
  );
}
