import { NextRequest } from 'next/server';
import { getAnthropicClient } from '@/lib/anthropic';
import { buildMCQSystemPrompt, buildMCQUserPrompt } from '@/lib/prompts';
import { QuestionCategory } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const { question, category } = await req.json() as {
      question: string;
      category: QuestionCategory;
    };

    if (!question || !category) {
      return Response.json({ error: 'Question and category are required' }, { status: 400 });
    }

    const client = getAnthropicClient();
    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 800,
      system: buildMCQSystemPrompt(),
      messages: [
        {
          role: 'user',
          content: buildMCQUserPrompt(question, category),
        },
      ],
    });

    const textBlock = message.content.find(block => block.type === 'text');
    const raw = textBlock ? textBlock.text.trim() : '{}';

    const parsed = JSON.parse(raw);
    return Response.json(parsed);
  } catch (error) {
    console.error('MCQ generation error:', error);
    return Response.json({ error: 'Failed to generate options' }, { status: 500 });
  }
}
