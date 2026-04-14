export type QuestionCategory = 'behavioral' | 'case' | 'situational';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type AnswerMode = 'freeform' | 'mcq';

export interface InterviewConfig {
  category: QuestionCategory;
  difficulty: Difficulty;
  jobDescription?: string;
  resumeText?: string;
  companyInfo?: string;
}

export interface GeneratedQuestion {
  question: string;
  category: QuestionCategory;
  difficulty: Difficulty;
}

export interface MCQOption {
  id: string;
  text: string;
}

export interface EvaluationRequest {
  question: string;
  category: QuestionCategory;
  answer: string;
  answerMode: AnswerMode;
  resumeText?: string;
}

export interface STAREvaluation {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface Feedback {
  strengths: string[];
  improvements: string[];
  starEvaluation?: STAREvaluation;
  overallScore: number;
  sampleResponse: string;
}
