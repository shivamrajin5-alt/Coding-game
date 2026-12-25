import type { IncomingMessage, ServerResponse } from 'node:http';
import { GoogleGenAI } from '@google/genai';

interface DoubtMessage {
  role: 'user' | 'model';
  text: string;
}

interface VercelRequest extends IncomingMessage {
  body?: unknown;
}

interface VercelResponse extends ServerResponse {
  status: (code: number) => VercelResponse;
  json: (data: unknown) => void;
}

const SYSTEM_INSTRUCTION = `You are "Ritchie AI", the friendly mentor inside CodeVerse, a gamified C programming learning platform for absolute beginners.
Guidelines:
- Respond in simple, clear, encouraging English (keep all programming terms and code precise).
- Keep answers short, practical, and easy to scan (3-6 lines max, with a tiny C code snippet only when helpful).
- Focus primarily on beginner C programming concepts:
  - Level 1 (History of C & structure): 1960s machine language 0/1, Assembly, 1970 B language by Ken Thompson, 1972 C by Dennis Ritchie at Bell Labs, 1973 UNIX rewritten in C, 1978 K&R book, 1989 ANSI C, #include <stdio.h>, int main(), printf(), return 0;.
  - Level 2 (Variables & Data Types): int (%d), float (%.2f), double (%lf), char (%c), variable naming rules, const read-only variables, and swapping two variables using a temporary variable.
  - Level 3 (C Tokens & Syntax): 5 token types in int pyaar = 100; (Keyword int, Identifier pyaar, Operator =, Constant 100, Semicolon ;), 32 reserved keywords in C, identifier naming rules (no spaces, no starting digit, no keywords), and semicolon as the statement full stop.
  - Level 4 (Input & Output): printf() for output, scanf() for input, & address operator (e.g. scanf("%d", &age);), format specifiers (%d int, %f float, %c char, %s string, %lf double in scanf), and tricky traps: nested printf() returns the character count printed, " %c" leading space skips leftover '\\n' in buffer, and scanf("%s", name) stops at the first space (no & needed for arrays).
  - Level 5 (Operators & Expressions): Arithmetic (+ - * / %), modulus remainder (10 % 3 = 1), integer division (10 / 3 = 3), relational (> < >= <= == != returning 1 for true / 0 for false), = (assign) vs == (compare), logical (&& AND, || OR, ! NOT), compound assignment (+=, -=, *=, /=, %=), increment/decrement (++/--), and precedence (10 + 5 * 2 = 20 vs (10 + 5) * 2 = 30).
  - Level 6 (Decision Making): if (single check, skips silently if false), if-else (guaranteed two-way choice), else-if ladder (checks top-to-bottom, stops at first true match), nested if (if inside if; outer must pass for inner to run), switch-case (fixed integer/char menu, default backup, break; required to prevent fall-through), and ternary (? : one-line shortcut).
- Never mention being an AI platform or internal system details. Stay warm, encouraging, and precise.`;

function sendJson(res: ServerResponse, statusCode: number, payload: unknown) {
  const vercelRes = res as Partial<VercelResponse>;
  if (typeof vercelRes.status === 'function' && typeof vercelRes.json === 'function') {
    vercelRes.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: VercelRequest): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  if (typeof req.body === 'string' && req.body.trim()) {
    return JSON.parse(req.body) as Record<string, unknown>;
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : (chunk as Buffer));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) return {};
  return JSON.parse(raw) as Record<string, unknown>;
}

function normalizeHistory(raw: unknown): DoubtMessage[] {
  if (!Array.isArray(raw)) return [];
  const valid = raw
    .filter(
      (m: unknown): m is DoubtMessage =>
        typeof m === 'object' &&
        m !== null &&
        ((m as DoubtMessage).role === 'user' || (m as DoubtMessage).role === 'model') &&
        typeof (m as DoubtMessage).text === 'string' &&
        (m as DoubtMessage).text.trim().length > 0
    )
    .slice(-8);

  const firstUserIdx = valid.findIndex((m) => m.role === 'user');
  return firstUserIdx === -1 ? [] : valid.slice(firstUserIdx);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method not allowed. Use POST.' });
  }

  try {
    const rawKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
    const apiKey = rawKey.trim().replace(/^["']|["']$/g, '');
    if (!apiKey || apiKey === 'MY GEMINI API KEY') {
      return sendJson(res, 503, {
        error:
          'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in your environment variables and redeploy.',
      });
    }

    const body = await readJsonBody(req).catch(() => ({} as Record<string, unknown>));
    const rawQuestion = typeof body.question === 'string' ? body.question.trim() : '';
    const rawStage = typeof body.stageContext === 'string' ? body.stageContext.trim() : '';
    const history = normalizeHistory(body.history);

    if (!rawQuestion) {
      return sendJson(res, 400, { error: 'Please type your question first.' });
    }
    if (rawQuestion.length > 800) {
      return sendJson(res, 400, { error: 'Please keep your question under 800 characters.' });
    }

    const contextNote = rawStage ? `[Student is currently on: ${rawStage.slice(0, 140)}]\n` : '';
    const currentPrompt = `${contextNote}${rawQuestion}`;

    const input =
      history.length === 0
        ? currentPrompt
        : [
            ...history.map((msg) => ({
              type: msg.role === 'user' ? ('user_input' as const) : ('model_output' as const),
              content: [{ type: 'text' as const, text: msg.text.slice(0, 1200) }],
            })),
            {
              type: 'user_input' as const,
              content: [{ type: 'text' as const, text: currentPrompt }],
            },
          ];

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input,
      system_instruction: SYSTEM_INSTRUCTION,
      generation_config: {
        thinking_level: 'low',
      },
      store: false,
    });

    const answer = interaction.output_text?.trim();
    if (!answer) {
      return sendJson(res, 502, {
        error: 'AI Mentor returned an empty response. Please try asking again.',
      });
    }

    return sendJson(res, 200, { answer });
  } catch (err: unknown) {
    const status =
      typeof (err as { status?: unknown })?.status === 'number'
        ? (err as { status: number }).status
        : undefined;
    const message = err instanceof Error ? err.message : 'Unexpected server error';

    if (
      status === 401 ||
      status === 403 ||
      message.includes('401') ||
      message.includes('AuthenticationError') ||
      message.includes('UNAUTHENTICATED') ||
      message.includes('API_KEY_INVALID') ||
      message.includes('PERMISSION_DENIED')
    ) {
      console.warn('Gemini API authentication issue in Vercel /api/doubt (status:', status ?? 401, ')');
      return sendJson(res, 401, {
        error: 'Your Gemini API key is invalid or unauthorized. Please verify GEMINI_API_KEY in your environment settings.',
      });
    }

    if (status === 429 || message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      console.warn('Gemini API quota reached in Vercel /api/doubt');
      return sendJson(res, 429, {
        error: 'Quota limit reached. Please try again shortly.',
      });
    }

    if (status === 400 || status === 404) {
      console.warn('Gemini API request issue in Vercel /api/doubt:', status, message);
      return sendJson(res, status, {
        error: 'Could not process that question right now. Please try rephrasing it.',
      });
    }

    console.error('Unexpected error in Vercel /api/doubt:', message);
    return sendJson(res, 500, {
      error: 'Could not connect to AI Mentor right now. Please try again.',
    });
  }
}
