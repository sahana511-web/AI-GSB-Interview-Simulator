import { NextRequest } from 'next/server';
import { getAnthropicClient } from '@/lib/anthropic';
import { buildQuestionSystemPrompt, buildQuestionUserPrompt } from '@/lib/prompts';
import { QuestionCategory, Difficulty } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const { category, difficulty, jobDescription, resumeText, companyInfo } = await req.json() as {
      category: QuestionCategory;
      difficulty: Difficulty;
      jobDescription?: string;
      resumeText?: string;
      companyInfo?: string;
    };

    if (!category || !difficulty) {
      return Response.json({ error: 'Category and difficulty are required' }, { status: 400 });
    }

    const client = getAnthropicClient();
    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 300,
      system: buildQuestionSystemPrompt(),
      messages: [
        {
          role: 'user',
          content: buildQuestionUserPrompt(category, difficulty, jobDescription, resumeText, companyInfo),
        },
      ],
    });

    const textBlock = message.content.find(block => block.type === 'text');
    const question = textBlock ? textBlock.text.trim() : '';

    return Response.json({ question, category, difficulty });
  } catch (error) {
    console.error('Question generation error:', error);
    return Response.json({ error: 'Failed to generate question' }, { status: 500 });
  }
}
