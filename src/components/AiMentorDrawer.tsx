import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2, Send, Sparkles, X } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface AiMentorDrawerProps {
  open: boolean;
  stageContext: string;
  onClose: () => void;
}

const STARTER_PROMPTS = [
  'Why do we need break; inside a switch-case block?',
  'When should I use if-else vs switch vs ternary (? :)?',
  'Why does 10 + 5 * 2 equal 20 instead of 30 in C?',
  'What is the difference between = and == in C?',
];

export function AiMentorDrawer({ open, stageContext, onClose }: AiMentorDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Hello! I am Ritchie AI. Ask me anything about Levels 1–6 — stdio.h, variables, C tokens, printf()/scanf(), operators, or decision making (if, if-else, else-if, nested if, switch-case, break, and ? :)!',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  async function askQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setError(null);
    const priorHistory = messages.slice(1).slice(-6);
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/doubt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          stageContext,
          history: priorHistory,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { answer?: string; error?: string };
      if (!response.ok || !data.answer) {
        throw new Error(
          data.error || `Could not get a reply from the mentor (HTTP ${response.status}).`
        );
      }

      setMessages((prev) => [...prev, { role: 'model', text: data.answer! }]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error. Please try again.';
      setError(msg);
      setMessages((prev) => prev.slice(0, -1));
      setInput(trimmed);
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-label="Ask AI Mentor"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-400/20 bg-[#0F1629] shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-400/15 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Ritchie AI
              </h2>
              <p className="text-xs text-slate-400">Your C programming mentor</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close AI Mentor"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'ml-auto bg-amber-500 text-slate-950 font-medium'
                  : 'border border-slate-400/15 bg-[#151E36] text-slate-100'
              }`}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-400/15 bg-[#151E36] px-4 py-2.5 text-sm text-slate-300">
              <Loader2 className="h-4 w-4 animate-spin text-amber-300" aria-hidden="true" />
              <span>Ritchie AI is thinking...</span>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {messages.length === 1 && (
            <div className="pt-2">
              <p className="mb-2 text-xs text-slate-400">Quick doubts:</p>
              <div className="flex flex-wrap gap-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => askQuestion(prompt)}
                    className="rounded-lg border border-slate-400/20 bg-slate-800/70 px-3 py-1.5 text-left text-xs text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-200"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            askQuestion(input);
          }}
          className="border-t border-slate-400/15 p-4"
        >
          <div className="flex items-center gap-2">
            <label htmlFor="ai-doubt-input" className="sr-only">
              Ask a C programming doubt
            </label>
            <input
              id="ai-doubt-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about C..."
              maxLength={800}
              className="flex-1 rounded-lg border border-slate-400/20 bg-[#151E36] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Send question"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-slate-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
