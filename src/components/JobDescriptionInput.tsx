'use client';

import { useState } from 'react';
import { useInterview } from '@/context/InterviewContext';

export default function JobDescriptionInput() {
  const { jobDescription, setJobDescription, companyUrl, setCompanyUrl, setCompanyInfo } = useInterview();
  const [isFetching, setIsFetching] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [companyFetched, setCompanyFetched] = useState(false);

  async function handleFetchCompany() {
    if (!companyUrl.trim()) return;
    setIsFetching(true);
    setFetchError(null);

    try {
      const res = await fetch('/api/fetch-company', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: companyUrl }),
      });
      const data = await res.json();

      if (!res.ok) {
        setFetchError(data.error || 'Failed to fetch company info');
        return;
      }

      setCompanyInfo(data.text);
      setCompanyFetched(true);
    } catch {
      setFetchError('Failed to fetch company information');
    } finally {
      setIsFetching(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Job Description
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          rows={4}
          className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-y"
        />
        {jobDescription && (
          <p className="mt-1 text-xs text-slate-400">{jobDescription.length} characters</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Company Website
        </label>
        <div className="flex gap-2">
          <input
            type="url"
            value={companyUrl}
            onChange={(e) => {
              setCompanyUrl(e.target.value);
              setCompanyFetched(false);
              setFetchError(null);
            }}
            placeholder="https://company.com"
            className="flex-1 rounded-xl border-2 border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button
            onClick={handleFetchCompany}
            disabled={!companyUrl.trim() || isFetching}
            className="rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isFetching ? 'Fetching...' : companyFetched ? 'Fetched' : 'Fetch Info'}
          </button>
        </div>
        {companyFetched && (
          <p className="mt-1 text-xs text-emerald-600">Company information loaded</p>
        )}
        {fetchError && (
          <p className="mt-1 text-xs text-red-600">{fetchError}</p>
        )}
      </div>
    </div>
  );
}
