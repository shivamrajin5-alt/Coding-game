import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function createAiClient(apiKey: string) {
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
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
  - Level 7 (Loops & Iterations): for loop (init; condition; update — best when count is known, e.g., 100 rounds), while loop (checks condition first — best when count is unknown, runs 0 times if initially false), do-while loop (runs body at least once before checking condition, ends with ;), break (exits the loop immediately), continue (skips only the current round and continues next iteration), and nested loops (outer x inner iterations, e.g., 7 days x 100 rounds = 700).
- Never mention being an AI platform or internal system details. Stay warm, encouraging, and precise.`;

interface DoubtMessage {
  role: 'user' | 'model';
  text: string;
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

  // Interactions multi-turn history must begin with a user turn
  const firstUserIdx = valid.findIndex((m) => m.role === 'user');
  return firstUserIdx === -1 ? [] : valid.slice(firstUserIdx);
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/doubt', async (req, res) => {
    try {
      const rawKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
      const apiKey = rawKey.trim().replace(/^["']|["']$/g, '');
      if (!apiKey || apiKey === 'MY GEMINI API KEY') {
        return res.status(503).json({
          error: 'AI Mentor is not configured yet. Please select a Gemini API key in Settings > Secrets.',
        });
      }

      const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
      const rawStage = typeof req.body?.stageContext === 'string' ? req.body.stageContext.trim() : '';
      const history = normalizeHistory(req.body?.history);

      if (!rawQuestion) {
        return res.status(400).json({ error: 'Please type your question first.' });
      }
      if (rawQuestion.length > 800) {
        return res.status(400).json({ error: 'Please keep your question under 800 characters.' });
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

      const ai = createAiClient(apiKey);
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
        return res.status(502).json({ error: 'AI Mentor could not generate an answer. Please try again.' });
      }

      return res.json({ answer });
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
        console.warn('Gemini API authentication issue in /api/doubt (status:', status ?? 401, ')');
        return res.status(401).json({
          error:
            'Your Gemini API key is missing or invalid. Please check or select your API key in Settings > Secrets.',
        });
      }

      if (status === 429 || message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        console.warn('Gemini API quota reached in /api/doubt');
        return res.status(429).json({
          error: 'Quota limit reached. Please try again shortly or upgrade your key in Settings > Secrets.',
        });
      }

      if (status === 400 || status === 404) {
        console.warn('Gemini API request issue in /api/doubt:', status, message);
        return res.status(status).json({
          error: 'Could not process that question right now. Please try rephrasing it.',
        });
      }

      console.error('Unexpected error in /api/doubt:', message);
      return res.status(500).json({
        error: 'Could not connect to AI Mentor. Please try again.',
      });
    }
  });

  app.get('/api/health', (_req, res) => {
    const rawKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || '';
    const apiKey = rawKey.trim().replace(/^["']|["']$/g, '');
    res.json({ ok: true, hasAiKey: Boolean(apiKey && apiKey !== 'MY GEMINI API KEY') });
  });

  const distDir = path.resolve(__dirname, 'dist');
  const shouldServeStatic = isProd && fs.existsSync(distDir);

  if (!shouldServeStatic) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CodeVerse server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
