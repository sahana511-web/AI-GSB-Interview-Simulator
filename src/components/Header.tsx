'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white font-bold text-sm">
            IS
          </div>
          <span className="text-lg font-semibold text-slate-900">InterviewSim</span>
        </Link>
        <nav className="flex gap-4">
          <Link
            href="/interview"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
          >
            Practice
          </Link>
        </nav>
      </div>
    </header>
  );
}
