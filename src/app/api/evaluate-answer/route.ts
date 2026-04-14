import { NextRequest } from 'next/server';
import { getAnthropicClient } from '@/lib/anthropic';
import { buildEvalSystemPrompt, buildEvalUserPrompt } from '@/lib/prompts';
import { QuestionCategory, AnswerMode } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const { question, category, answer, answerMode, resumeText } = await req.json() as {
      question: string;
      category: QuestionCategory;
      answer: string;
      answerMode: AnswerMode;
      resumeText?: string;
    };

    if (!question || !category || !answer || !answerMode) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const client = getAnthropicClient();
    const stream = client.messages.stream({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1500,
      system: buildEvalSystemPrompt(),
      messages: [
        {
          role: 'user',
          content: buildEvalUserPrompt(question, category, answer, answerMode, resumeText),
        },
      ],
    });

    return new Response(stream.toReadableStream(), {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Evaluation error:', error);
    return Response.json({ error: 'Failed to evaluate answer' }, { status: 500 });
  }
}
