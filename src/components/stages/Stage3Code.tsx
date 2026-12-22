import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { evaluateCCode } from '../../game/cEvaluator';
import { HINT_COST_COINS } from '../../game/questLogic';
import type { CodingChallenge, EvalResult } from '../../types/quest';

interface Stage3CodeProps {
  challenges: CodingChallenge[];
  badgeName: string;
  nextStageLabel: string;
  coins: number;
  solvedIds: string[];
  onSolveChallenge: (challengeId: string, xp: number) => void;
  onSpendCoins: (cost: number, reason: string) => boolean;
  onNextStage: () => void;
  onFeedbackSound: (ok: boolean) => void;
}

export function Stage3Code({
  challenges,
  badgeName,
  nextStageLabel,
  coins,
  solvedIds,
  onSolveChallenge,
  onSpendCoins,
  onNextStage,
  onFeedbackSound,
}: Stage3CodeProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(challenges.map((c) => [c.id, c.starterCode]))
  );
  const [results, setResults] = useState<Record<string, EvalResult>>({});
  const [showHint, setShowHint] = useState(false);
  const [unlockedHintIds, setUnlockedHintIds] = useState<string[]>([]);

  const challenge = challenges[activeIndex];
  const code = drafts[challenge.id] ?? challenge.starterCode;
  const result = results[challenge.id];
  const allSolved = challenges.every((c) => solvedIds.includes(c.id));
  const hintUnlocked = unlockedHintIds.includes(challenge.id);
  const canAffordHint = coins >= HINT_COST_COINS;

  function handleHintClick() {
    if (hintUnlocked) {
      setShowHint((prev) => !prev);
      return;
    }
    if (onSpendCoins(HINT_COST_COINS, `Hint for ${challenge.title}`)) {
      setUnlockedHintIds((prev) => [...prev, challenge.id]);
      setShowHint(true);
    }
  }

  function handleRun() {
    const evalRes = evaluateCCode(code, challenge);
    setResults((prev) => ({ ...prev, [challenge.id]: evalRes }));
    onFeedbackSound(evalRes.success);
    if (evalRes.success) {
      onSolveChallenge(challenge.id, challenge.xp);
    }
  }

  function handleReset() {
    setDrafts((prev) => ({ ...prev, [challenge.id]: challenge.starterCode }));
    setResults((prev) => {
      const next = { ...prev };
      delete next[challenge.id];
      return next;
    });
  }

  function handleShowSolution() {
    setDrafts((prev) => ({ ...prev, [challenge.id]: challenge.solutionCode }));
  }

  const lineCount = Math.max(8, code.split('\n').length);

  return (
    <div className="animate-cq-fade-up space-y-6">
      {/* Challenge Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Coding challenges"
          className="flex flex-wrap gap-1.5 rounded-lg bg-[#121A30] p-1 border border-slate-400/15"
        >
          {challenges.map((item, idx) => {
            const active = idx === activeIndex;
            const solved = solvedIds.includes(item.id);
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setActiveIndex(idx);
                  setShowHint(false);
                }}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-amber-500 text-slate-950'
                    : solved
                      ? 'text-emerald-300 hover:bg-slate-800'
                      : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className="font-mono">{idx + 1}.</span>
                <span>{item.title.replace(/^Challenge \d+: /, '')}</span>
                {solved && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${active ? 'text-slate-950' : 'text-emerald-400'}`}
                    aria-label="Solved"
                  />
                )}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs tabular-nums text-slate-400">
          {solvedIds.length}/{challenges.length} solved
        </span>
      </div>

      {/* Mission Brief */}
      <div className="rounded-xl border border-slate-400/15 bg-[#121A30] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              {challenge.difficulty && (
                <span
                  className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                    challenge.difficulty === 'Hard'
                      ? 'border-rose-400/45 bg-rose-500/15 text-rose-200'
                      : challenge.difficulty === 'Medium'
                        ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                        : 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                  }`}
                >
                  {challenge.difficulty}
                </span>
              )}
              <p className="font-mono text-xs tabular-nums text-amber-300">
                +{challenge.xp} XP · Expected Output
              </p>
            </div>
            <h2 className="font-display mt-1 text-xl font-bold text-white">
              {challenge.title}
            </h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-300">
              {challenge.prompt}
            </p>
          </div>

          <button
            type="button"
            disabled={!hintUnlocked && !canAffordHint}
            onClick={handleHintClick}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
              hintUnlocked
                ? 'border-amber-400/40 bg-amber-500/15 text-amber-200 hover:bg-amber-500/20'
                : canAffordHint
                  ? 'border-amber-400/35 bg-slate-800/70 text-amber-200 hover:bg-slate-800'
                  : 'cursor-not-allowed border-slate-400/15 bg-slate-900/60 text-slate-500'
            }`}
          >
            {hintUnlocked ? (
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Coins className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            )}
            <span>
              {hintUnlocked
                ? showHint
                  ? 'Hide Hint'
                  : 'Show Hint'
                : canAffordHint
                  ? `Unlock Hint (${HINT_COST_COINS} coins)`
                  : `Hint (${HINT_COST_COINS} coins)`}
            </span>
          </button>
        </div>

        {hintUnlocked && showHint && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-100">
            <span>{challenge.hint}</span>
            <button
              type="button"
              onClick={handleShowSolution}
              className="shrink-0 font-semibold text-amber-300 underline underline-offset-2 hover:text-amber-200"
            >
              Fill Answer
            </button>
          </div>
        )}
      </div>

      {/* Split Editor + Terminal */}
      <div className="grid items-stretch gap-5 lg:grid-cols-12">
        {/* Code Editor */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-slate-400/20 bg-[#090D1B] lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-400/15 bg-[#121A30] px-4 py-2.5">
            <span className="font-mono text-xs text-slate-300">main.c</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={handleRun}
                className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Run Code</span>
              </button>
            </div>
          </div>

          <div className="flex flex-1">
            <div
              aria-hidden="true"
              className="select-none border-r border-slate-400/10 bg-[#0D1325] px-3 py-4 text-right font-mono text-xs leading-6 text-slate-600 tabular-nums"
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <label htmlFor="c-code-editor" className="sr-only">
              C Code Editor
            </label>
            <textarea
              id="c-code-editor"
              value={code}
              onChange={(e) =>
                setDrafts((prev) => ({ ...prev, [challenge.id]: e.target.value }))
              }
              spellCheck={false}
              className="min-h-[240px] w-full flex-1 resize-y bg-transparent p-4 font-mono text-sm leading-6 text-sky-200 focus:outline-none"
            />
          </div>
        </div>

        {/* Output Console & Checklist */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex-1 rounded-xl border border-slate-400/15 bg-[#090D1B] p-4">
            <div className="flex items-center justify-between border-b border-slate-400/12 pb-2.5 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-200">
                <Terminal className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                Output Console
              </span>
              {result && (
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    result.success ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {result.success ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Passed
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Check errors
                    </>
                  )}
                </span>
              )}
            </div>

            {!result ? (
              <p className="mt-4 whitespace-pre-line font-mono text-xs leading-relaxed text-slate-500">
                Expected output:{'\n'}
                <span className="text-slate-300">{challenge.expectedOutput}</span>
                {'\n\n'}Click "Run Code" to test your program.
              </p>
            ) : (
              <div className="mt-3 space-y-3">
                <div className="rounded-lg bg-[#121A30] p-3 font-mono text-sm text-emerald-200 whitespace-pre-wrap">
                  {result.stdout ? result.stdout : '(no stdout produced)'}
                </div>

                <p
                  className={`text-xs font-medium ${
                    result.success ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {result.feedback}
                </p>

                {result.errors.length > 1 && (
                  <ul className="space-y-1 text-xs text-rose-200/90">
                    {result.errors.slice(1).map((err, i) => (
                      <li key={i}>• {err}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-400/15 bg-[#121A30] p-4">
            <h3 className="font-display text-xs font-bold text-slate-200">
              Code Checklist
            </h3>
            <ul className="mt-2.5 space-y-1.5 text-xs">
              {(result?.checklist ?? [
                { label: '#include <stdio.h>', passed: false },
                { label: 'int main() { }', passed: false },
                { label: 'printf(...) + ;', passed: false },
                { label: 'return 0;', passed: false },
                { label: 'Expected output matches', passed: false },
              ]).map((item) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-2 font-mono ${
                    result
                      ? item.passed
                        ? 'text-emerald-300'
                        : 'text-rose-300'
                      : 'text-slate-400'
                  }`}
                >
                  {result ? (
                    item.passed ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )
                  ) : (
                    <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-slate-600" />
                  )}
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Stage Navigation Footer */}
      {allSolved && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-5 py-4">
          <div className="text-sm text-emerald-100">
            All three coding challenges solved! <strong>{badgeName}</strong> badge unlocked.
          </div>
          <button
            type="button"
            onClick={onNextStage}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            <span>Next: {nextStageLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
