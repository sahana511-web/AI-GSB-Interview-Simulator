'use client';

import { useRef, useState } from 'react';
import { useInterview } from '@/context/InterviewContext';

export default function ResumeUpload() {
  const { resumeText, resumeFileName, setResumeText, setResumeFileName } = useInterview();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    setError(null);
    setIsUploading(true);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/parse-resume', { method: 'POST', body: formData });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to parse resume');
        return;
      }

      setResumeText(data.text);
      setResumeFileName(file.name);
    } catch {
      setError('Failed to upload resume');
    } finally {
      setIsUploading(false);
    }
  }

  function handleRemove() {
    setResumeText(null);
    setResumeFileName(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  if (resumeText && resumeFileName) {
    return (
      <div className="rounded-xl border-2 border-cyan bg-cyan-light p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/20">
              <svg className="h-5 w-5 text-cyan" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-bold text-dark">Resume loaded</p>
              <p className="text-xs text-cyan">{resumeFileName}</p>
            </div>
          </div>
          <button
            onClick={handleRemove}
            className="text-sm font-semibold text-gray-500 hover:text-coral transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files[0];
          if (file) handleFile(file);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all ${
          isDragging
            ? 'border-purple bg-purple-light'
            : 'border-gray-300 bg-gray-50 hover:border-purple hover:bg-purple-light/50'
        }`}
      >
        {isUploading ? (
          <div className="flex flex-col items-center gap-2">
            <div className="h-7 w-7 animate-spin rounded-full border-3 border-gray-200 border-t-purple" />
            <p className="text-sm text-gray-500 font-medium">Parsing resume...</p>
          </div>
        ) : (
          <>
            <svg className="mx-auto h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <p className="mt-2 text-sm font-semibold text-dark">
              Drop your resume here or click to browse
            </p>
            <p className="mt-1 text-xs text-gray-400">PDF or DOCX, up to 5MB</p>
          </>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
      {error && (
        <p className="mt-2 text-sm text-coral font-medium">{error}</p>
      )}
    </div>
  );
}
