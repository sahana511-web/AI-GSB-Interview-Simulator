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
        <label className="mb-2 block text-sm font-bold text-dark">
          Job Description
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          rows={4}
          className="w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-sm text-dark placeholder:text-gray-400 transition-all focus:border-pink focus:outline-none focus:ring-2 focus:ring-pink/20 resize-y"
        />
        {jobDescription && (
          <p className="mt-1 text-xs text-gray-400">{jobDescription.length} characters</p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-dark">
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
            className="flex-1 rounded-xl border-2 border-gray-200 bg-white px-4 py-2.5 text-sm text-dark placeholder:text-gray-400 transition-all focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20"
          />
          <button
            onClick={handleFetchCompany}
            disabled={!companyUrl.trim() || isFetching}
            className={`rounded-xl px-5 py-2.5 text-sm font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
              companyFetched
                ? 'bg-cyan-light text-cyan'
                : 'bg-blue text-white hover:opacity-90'
            }`}
          >
            {isFetching ? 'Fetching...' : companyFetched ? 'Fetched' : 'Fetch Info'}
          </button>
        </div>
        {companyFetched && (
          <p className="mt-1 text-xs text-cyan font-medium">Company information loaded</p>
        )}
        {fetchError && (
          <p className="mt-1 text-xs text-coral font-medium">{fetchError}</p>
        )}
      </div>
    </div>
  );
}
