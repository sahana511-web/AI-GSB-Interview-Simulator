import { NextRequest } from 'next/server';

function stripHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<nav[\s\S]*?<\/nav>/gi, '')
    .replace(/<footer[\s\S]*?<\/footer>/gi, '')
    .replace(/<header[\s\S]*?<\/header>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json() as { url: string };

    if (!url) {
      return Response.json({ error: 'URL is required' }, { status: 400 });
    }

    let validUrl: URL;
    try {
      validUrl = new URL(url);
      if (!['http:', 'https:'].includes(validUrl.protocol)) {
        throw new Error('Invalid protocol');
      }
    } catch {
      return Response.json({ error: 'Invalid URL' }, { status: 400 });
    }

    const response = await fetch(validUrl.toString(), {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; InterviewSimulator/1.0)',
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      return Response.json({ error: 'Failed to fetch the page' }, { status: 502 });
    }

    const html = await response.text();
    let text = stripHtml(html);

    // Truncate to ~3000 chars
    if (text.length > 3000) {
      text = text.slice(0, 3000) + '...';
    }

    return Response.json({ text });
  } catch (error) {
    console.error('Company fetch error:', error);
    return Response.json({ error: 'Failed to fetch company information' }, { status: 500 });
  }
}
