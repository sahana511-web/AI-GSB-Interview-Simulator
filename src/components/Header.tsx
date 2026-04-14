'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="gradient-bar" />
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-dark text-white font-bold text-sm">
            IS
          </div>
          <span className="text-xl font-bold text-dark tracking-tight">InterviewSim</span>
        </Link>
        <nav className="flex items-center gap-3">
          <Link
            href="/interview"
            className="rounded-full bg-purple px-5 py-2 text-sm font-semibold text-white transition-all hover:opacity-90 hover:shadow-md"
          >
            Start Practice
          </Link>
        </nav>
      </div>
    </header>
  );
}
