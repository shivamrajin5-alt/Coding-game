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

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const SYSTEM_INSTRUCTION = `You are "Ritchie AI", the friendly mentor inside C QUEST, a gamified C programming learning platform for absolute beginners.
Guidelines:
- Respond in simple, clear, encouraging English (keep all programming terms and code precise).
- Keep answers short, practical, and easy to scan (3-6 lines max, with a tiny C code snippet only when helpful).
- Focus primarily on C programming concepts, especially Level 1: History of C (1960s machine language 0/1, Assembly, 1970 B language by Ken Thompson, 1972 C by Dennis Ritchie at Bell Labs, 1973 UNIX OS rewritten in C, 1978 K&R book, 1989 ANSI C, middle-level language, mother of languages), plus basic C structure (#include <stdio.h>, int main(), printf(), return 0;, variables like int year = 1972; and %d).
- Never mention being an AI platform or internal system details. Stay warm, encouraging, and precise.`;

interface DoubtMessage {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/doubt', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: 'AI Mentor is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
        });
      }

      const rawQuestion = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
      const rawStage = typeof req.body?.stageContext === 'string' ? req.body.stageContext.trim() : '';
      const rawHistory: DoubtMessage[] = Array.isArray(req.body?.history)
        ? req.body.history
            .filter(
              (m: unknown): m is DoubtMessage =>
                typeof m === 'object' &&
                m !== null &&
                ((m as DoubtMessage).role === 'user' || (m as DoubtMessage).role === 'model') &&
                typeof (m as DoubtMessage).text === 'string'
            )
            .slice(-8)
        : [];

      if (!rawQuestion) {
        return res.status(400).json({ error: 'Please type your question first.' });
      }
      if (rawQuestion.length > 800) {
        return res.status(400).json({ error: 'Please keep your question under 800 characters.' });
      }

      const contextNote = rawStage ? `[Student is currently on: ${rawStage.slice(0, 140)}]\n` : '';
      const inputSteps = [
        ...rawHistory.map((msg) => ({
          type: msg.role === 'user' ? ('user_input' as const) : ('model_output' as const),
          content: [{ type: 'text' as const, text: msg.text.slice(0, 1200) }],
        })),
        {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: `${contextNote}${rawQuestion}` }],
        },
      ];

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: inputSteps,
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
      const message = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('Error in /api/doubt:', message);

      if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
        return res.status(403).json({
          error: 'The API key appears invalid. Please check Settings > Secrets.',
        });
      }
      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        return res.status(429).json({
          error: 'Quota limit reached. Please try again in a little while.',
        });
      }

      return res.status(500).json({
        error: 'Could not connect to AI Mentor. Please try again.',
      });
    }
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, hasAiKey: Boolean(process.env.GEMINI_API_KEY) });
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
    console.log(`C QUEST server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
