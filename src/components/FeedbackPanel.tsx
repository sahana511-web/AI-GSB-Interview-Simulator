'use client';

import { Feedback } from '@/lib/types';
import { useState } from 'react';

function ScoreBadge({ score }: { score: number }) {
  return (
    <div className="flex flex-col items-center">
      <span className="score-gradient text-5xl font-extrabold">{score * 10}%</span>
      <span className="text-xs font-semibold text-gray-500 mt-1">
        {score >= 8 ? 'Excellent' : score >= 6 ? 'Good' : score >= 4 ? 'Fair' : 'Needs Work'}
      </span>
    </div>
  );
}

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
      <div
        className={`h-full rounded-full ${color} transition-all duration-500`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export default function FeedbackPanel({ feedback, isBehavioral }: { feedback: Feedback; isBehavioral: boolean }) {
  const [showSample, setShowSample] = useState(false);

  return (
    <div className="space-y-6">
      {/* Score */}
      <div className="flex items-center justify-between rounded-2xl bg-gray-50 p-6">
        <div>
          <h3 className="text-lg font-bold text-dark">Readiness Score</h3>
          <p className="text-xs text-gray-500 mt-1">Based on your answer quality</p>
        </div>
        <ScoreBadge score={feedback.overallScore} />
      </div>

      {/* Domain Mastery Bar */}
      <div className="rounded-2xl bg-white border-2 border-gray-100 p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-bold text-dark">Answer Quality</span>
          <span className="text-sm font-bold text-blue">{feedback.overallScore * 10}%</span>
        </div>
        <ProgressBar value={feedback.overallScore * 10} color="bg-blue" />
      </div>

      {/* Strengths */}
      <div className="rounded-2xl border-2 border-cyan/30 bg-cyan-light/50 p-5">
        <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-dark uppercase tracking-wider">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan text-white text-xs">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </span>
          Strengths
        </h4>
        <ul className="space-y-2">
          {feedback.strengths.map((s, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-gray-700">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      {/* Areas for Improvement */}
      <div className="rounded-2xl border-2 border-yellow/30 bg-yellow-light/50 p-5">
        <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-dark uppercase tracking-wider">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow text-dark text-xs">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
            </svg>
          </span>
          Areas for Improvement
        </h4>
        <ul className="space-y-2">
          {feedback.improvements.map((imp, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-gray-700">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow" />
              {imp}
            </li>
          ))}
        </ul>
      </div>

      {/* STAR Evaluation */}
      {isBehavioral && feedback.starEvaluation && (
        <div className="rounded-2xl border-2 border-purple/30 bg-purple-light/50 p-5">
          <h4 className="mb-4 text-sm font-bold text-dark uppercase tracking-wider">STAR Framework</h4>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { key: 'situation', label: 'Situation', icon: 'S', color: 'bg-cyan' },
              { key: 'task', label: 'Task', icon: 'T', color: 'bg-yellow' },
              { key: 'action', label: 'Action', icon: 'A', color: 'bg-purple' },
              { key: 'result', label: 'Result', icon: 'R', color: 'bg-pink' },
            ].map(({ key, label, icon, color }) => (
              <div key={key} className="rounded-xl bg-white p-3.5 border border-gray-100 shadow-sm">
                <div className="mb-1.5 flex items-center gap-2">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${color} text-xs font-bold text-white`}>
                    {icon}
                  </span>
                  <span className="text-sm font-bold text-dark">{label}</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {feedback.starEvaluation![key as keyof typeof feedback.starEvaluation]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sample Response */}
      <div className="rounded-2xl border-2 border-gray-100 bg-white p-5">
        <button
          onClick={() => setShowSample(!showSample)}
          className="flex w-full items-center justify-between"
        >
          <h4 className="text-sm font-bold text-dark">Sample Response</h4>
          <svg
            className={`h-5 w-5 text-gray-400 transition-transform ${showSample ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </button>
        {showSample && (
          <p className="mt-3 text-sm leading-relaxed text-gray-600 border-t border-gray-100 pt-3">
            {feedback.sampleResponse}
          </p>
        )}
      </div>
    </div>
  );
}
