'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { GeneratedQuestion, Feedback, AnswerMode } from '@/lib/types';

interface InterviewState {
  resumeText: string | null;
  resumeFileName: string | null;
  jobDescription: string;
  companyInfo: string | null;
  companyUrl: string;
  currentQuestion: GeneratedQuestion | null;
  userAnswer: string;
  answerMode: AnswerMode;
  feedback: Feedback | null;
  setResumeText: (text: string | null) => void;
  setResumeFileName: (name: string | null) => void;
  setJobDescription: (jd: string) => void;
  setCompanyInfo: (info: string | null) => void;
  setCompanyUrl: (url: string) => void;
  setCurrentQuestion: (q: GeneratedQuestion | null) => void;
  setUserAnswer: (answer: string) => void;
  setAnswerMode: (mode: AnswerMode) => void;
  setFeedback: (fb: Feedback | null) => void;
}

const InterviewContext = createContext<InterviewState | null>(null);

export function InterviewProvider({ children }: { children: ReactNode }) {
  const [resumeText, setResumeText] = useState<string | null>(null);
  const [resumeFileName, setResumeFileName] = useState<string | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [companyInfo, setCompanyInfo] = useState<string | null>(null);
  const [companyUrl, setCompanyUrl] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState<GeneratedQuestion | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [answerMode, setAnswerMode] = useState<AnswerMode>('freeform');
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  return (
    <InterviewContext.Provider
      value={{
        resumeText,
        resumeFileName,
        jobDescription,
        companyInfo,
        companyUrl,
        currentQuestion,
        userAnswer,
        answerMode,
        feedback,
        setResumeText,
        setResumeFileName,
        setJobDescription,
        setCompanyInfo,
        setCompanyUrl,
        setCurrentQuestion,
        setUserAnswer,
        setAnswerMode,
        setFeedback,
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
}

export function useInterview() {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error('useInterview must be used within InterviewProvider');
  }
  return context;
}
