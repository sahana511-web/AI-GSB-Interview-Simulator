import { QuestionCategory, Difficulty, AnswerMode } from './types';

export function buildQuestionSystemPrompt(): string {
  return `You are an expert interview coach. Generate exactly one interview question. Respond with ONLY the question text — no preamble, no numbering, no quotes.`;
}

export function buildQuestionUserPrompt(
  category: QuestionCategory,
  difficulty: Difficulty,
  jobDescription?: string,
  resumeText?: string,
  companyInfo?: string
): string {
  const categoryInstructions: Record<QuestionCategory, string> = {
    behavioral: `Generate a BEHAVIORAL interview question that invites a STAR-method response (Situation, Task, Action, Result). Begin with "Tell me about a time..." or "Describe a situation where..." or similar phrasing.`,
    case: `Generate an OPEN-ENDED CASE question. Present a brief business scenario and ask an analytical question about it.`,
    situational: `Generate a SITUATIONAL JUDGMENT question. Describe a hypothetical workplace scenario and ask what the candidate would do.`,
  };

  const difficultyInstructions: Record<Difficulty, string> = {
    easy: `Difficulty: EASY — Common scenarios, straightforward skills, entry-level appropriate.`,
    medium: `Difficulty: MEDIUM — Cross-functional challenges, some ambiguity, mid-level professional scenarios.`,
    hard: `Difficulty: HARD — High-stakes situations, conflicting priorities, leadership under pressure, senior-level scenarios.`,
  };

  let prompt = `${categoryInstructions[category]}\n\n${difficultyInstructions[difficulty]}`;

  if (resumeText) {
    prompt += `\n\nThe candidate has provided their resume. Tailor the question to their background, experience, and skills:\n---\n${resumeText}\n---`;
  }

  if (jobDescription) {
    prompt += `\n\nThe candidate is preparing for this specific role. Tailor the question to the skills and competencies mentioned:\n---\n${jobDescription}\n---`;
  }

  if (companyInfo) {
    prompt += `\n\nThe candidate is interviewing at this company. Consider the company's context when crafting the question:\n---\n${companyInfo}\n---`;
  }

  return prompt;
}

export function buildMCQSystemPrompt(): string {
  return `You are an interview assessment designer. Given an interview question, generate exactly 4 answer options. Respond ONLY with valid JSON in this format: {"options": [{"id": "A", "text": "..."}, {"id": "B", "text": "..."}, {"id": "C", "text": "..."}, {"id": "D", "text": "..."}]}`;
}

export function buildMCQUserPrompt(question: string, category: QuestionCategory): string {
  return `Question: ${question}
Category: ${category}

Requirements:
- One option should be a strong, exemplary answer
- One option should be acceptable but not ideal
- Two options should be clearly weaker (missing key elements, too vague, or demonstrating poor judgment)
- Shuffle the quality levels randomly across A-D
- Each option should be 2-3 sentences`;
}

export function buildEvalSystemPrompt(): string {
  return `You are a senior interview coach providing constructive feedback. Evaluate the candidate's response and respond ONLY with valid JSON. Do not include any text outside the JSON object.`;
}

export function buildEvalUserPrompt(
  question: string,
  category: QuestionCategory,
  answer: string,
  answerMode: AnswerMode,
  resumeText?: string
): string {
  const starSection = category === 'behavioral'
    ? `
  "starEvaluation": {
    "situation": "Assessment of how well they set context (present/missing/vague)",
    "task": "Assessment of task/challenge clarity",
    "action": "Assessment of specific actions described",
    "result": "Assessment of outcomes and impact mentioned"
  },`
    : '';

  let prompt = `Question: ${question}
Category: ${category}
Answer mode: ${answerMode}
Candidate's answer: ${answer}

Provide feedback in this exact JSON format:
{
  "strengths": ["strength 1", "strength 2"],
  "improvements": ["improvement 1", "improvement 2"],${starSection}
  "overallScore": <number 1-10>,
  "sampleResponse": "A concise model answer demonstrating best practices"
}

Guidelines:
- Be encouraging but honest
- For MCQ answers, explain why the chosen option was strong/weak
- For freeform answers, evaluate depth, specificity, and structure
- Score calibration: 1-3 poor, 4-5 needs work, 6-7 good, 8-9 strong, 10 exceptional
- Provide 2-4 strengths and 2-4 improvements
- The sample response should be a complete, well-structured answer (3-5 sentences)`;

  if (resumeText) {
    prompt += `\n\nThe candidate's resume is provided below. Reference their actual experience in your feedback — suggest how they could leverage their background more effectively:\n---\n${resumeText}\n---`;
  }

  return prompt;
}
