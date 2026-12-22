import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { checkOrderMatch, moveArrayItem, seededShuffle } from '../../game/questLogic';
import type { CodeAssemblyLine, TimelineItem } from '../../types/quest';

interface Stage4PuzzlesProps {
  puzzleATabLabel: string;
  puzzleAHeading: string;
  puzzleASubtitle: string;
  puzzleAItems: TimelineItem[];
  puzzleASeed: number;
  puzzleBTabLabel: string;
  puzzleBHeading: string;
  puzzleBSubtitle: string;
  puzzleBItems: CodeAssemblyLine[];
  puzzleBSeed: number;
  badgeName: string;
  timelineSolved: boolean;
  codeSolved: boolean;
  onSolveTimeline: () => void;
  onSolveCodePuzzle: () => void;
  onNextStage: () => void;
  onFeedbackSound: (ok: boolean) => void;
}

type PuzzleTab = 'timeline' | 'code';

export function Stage4Puzzles({
  puzzleATabLabel,
  puzzleAHeading,
  puzzleASubtitle,
  puzzleAItems,
  puzzleASeed,
  puzzleBTabLabel,
  puzzleBHeading,
  puzzleBSubtitle,
  puzzleBItems,
  puzzleBSeed,
  badgeName,
  timelineSolved,
  codeSolved,
  onSolveTimeline,
  onSolveCodePuzzle,
  onNextStage,
  onFeedbackSound,
}: Stage4PuzzlesProps) {
  const [tab, setTab] = useState<PuzzleTab>('timeline');

  const [timelineOrder, setTimelineOrder] = useState<string[]>(() =>
    timelineSolved
      ? puzzleAItems.map((i) => i.id)
      : seededShuffle(
          puzzleAItems.map((i) => i.id),
          puzzleASeed
        )
  );
  const [timelineChecked, setTimelineChecked] = useState<boolean[] | null>(
    timelineSolved ? puzzleAItems.map(() => true) : null
  );

  const [codeOrder, setCodeOrder] = useState<string[]>(() =>
    codeSolved
      ? puzzleBItems.map((i) => i.id)
      : seededShuffle(
          puzzleBItems.map((i) => i.id),
          puzzleBSeed
        )
  );
  const [codeChecked, setCodeChecked] = useState<boolean[] | null>(
    codeSolved ? puzzleBItems.map(() => true) : null
  );

  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const bothSolved = timelineSolved && codeSolved;

  const activeItems =
    tab === 'timeline'
      ? timelineOrder.map((id) => puzzleAItems.find((i) => i.id === id)!)
      : codeOrder.map((id) => puzzleBItems.find((i) => i.id === id)!);

  const activeChecked = tab === 'timeline' ? timelineChecked : codeChecked;
  const activeSolved = tab === 'timeline' ? timelineSolved : codeSolved;

  function updateActiveOrder(next: string[]) {
    if (tab === 'timeline') {
      setTimelineOrder(next);
      setTimelineChecked(null);
    } else {
      setCodeOrder(next);
      setCodeChecked(null);
    }
  }

  function handleMove(from: number, to: number) {
    const source = tab === 'timeline' ? timelineOrder : codeOrder;
    updateActiveOrder(moveArrayItem(source, from, to));
  }

  function handleCheck() {
    if (tab === 'timeline') {
      const res = checkOrderMatch(timelineOrder, puzzleAItems);
      setTimelineChecked(res.perIndexCorrect);
      onFeedbackSound(res.allCorrect);
      if (res.allCorrect) onSolveTimeline();
    } else {
      const res = checkOrderMatch(codeOrder, puzzleBItems);
      setCodeChecked(res.perIndexCorrect);
      onFeedbackSound(res.allCorrect);
      if (res.allCorrect) onSolveCodePuzzle();
    }
  }

  function handleShuffle() {
    if (tab === 'timeline') {
      setTimelineOrder(
        seededShuffle(
          puzzleAItems.map((i) => i.id),
          Date.now() % 10000
        )
      );
      setTimelineChecked(null);
    } else {
      setCodeOrder(
        seededShuffle(
          puzzleBItems.map((i) => i.id),
          Date.now() % 10000
        )
      );
      setCodeChecked(null);
    }
  }

  return (
    <div className="animate-cq-fade-up space-y-6">
      {/* Sub-puzzle switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Puzzle type"
          className="flex flex-wrap gap-1.5 rounded-lg border border-slate-400/15 bg-[#121A30] p-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={tab === 'timeline'}
            onClick={() => setTab('timeline')}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
              tab === 'timeline'
                ? 'bg-amber-500 text-slate-950'
                : timelineSolved
                  ? 'text-emerald-300 hover:bg-slate-800'
                  : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>{puzzleATabLabel}</span>
            {timelineSolved && (
              <CheckCircle2
                className={`h-3.5 w-3.5 ${tab === 'timeline' ? 'text-slate-950' : 'text-emerald-400'}`}
                aria-label="Solved"
              />
            )}
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={tab === 'code'}
            onClick={() => setTab('code')}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
              tab === 'code'
                ? 'bg-amber-500 text-slate-950'
                : codeSolved
                  ? 'text-emerald-300 hover:bg-slate-800'
                  : 'text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span>{puzzleBTabLabel}</span>
            {codeSolved && (
              <CheckCircle2
                className={`h-3.5 w-3.5 ${tab === 'code' ? 'text-slate-950' : 'text-emerald-400'}`}
                aria-label="Solved"
              />
            )}
          </button>
        </div>

        <span className="font-mono text-xs tabular-nums text-slate-400">
          {(timelineSolved ? 1 : 0) + (codeSolved ? 1 : 0)}/2 puzzles solved
        </span>
      </div>

      {/* Puzzle Board */}
      <div className="rounded-xl border border-slate-400/15 bg-[#121A30] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-400/15 pb-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-300">
              {tab === 'timeline' ? puzzleASubtitle : puzzleBSubtitle}
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-white">
              {tab === 'timeline' ? puzzleAHeading : puzzleBHeading}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-slate-800/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Shuffle</span>
            </button>
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Check Order</span>
            </button>
          </div>
        </div>

        <ol className="mt-5 space-y-2.5">
          {activeItems.map((item, idx) => {
            const checkedStatus = activeChecked?.[idx];
            const isCorrectPos = checkedStatus === true;
            const isWrongPos = checkedStatus === false;
            const isTimeline = tab === 'timeline';
            const tlItem = isTimeline ? (item as TimelineItem) : null;
            const codeItem = !isTimeline ? (item as CodeAssemblyLine) : null;

            return (
              <li
                key={item.id}
                draggable
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex !== null && dragIndex !== idx) {
                    handleMove(dragIndex, idx);
                  }
                  setDragIndex(null);
                }}
                onDragEnd={() => setDragIndex(null)}
                className={`flex items-center gap-3 rounded-lg border px-3.5 py-3 transition-colors ${
                  dragIndex === idx
                    ? 'border-amber-400 bg-amber-500/15 opacity-80'
                    : isCorrectPos
                      ? 'border-emerald-400/50 bg-emerald-500/10'
                      : isWrongPos
                        ? 'border-rose-400/50 bg-rose-500/10'
                        : 'border-slate-400/20 bg-[#0D1426] hover:border-slate-300/40'
                }`}
              >
                <GripVertical
                  className="h-4 w-4 shrink-0 cursor-grab text-slate-500"
                  aria-hidden="true"
                />

                <span className="font-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-800 text-xs font-semibold tabular-nums text-slate-200">
                  {idx + 1}
                </span>

                <div className="min-w-0 flex-1">
                  {tlItem ? (
                    <>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-semibold text-white">
                          {tlItem.label}
                        </span>
                        {activeSolved && (
                          <span className="font-mono text-xs tabular-nums text-emerald-300">
                            {tlItem.eraHint}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {tlItem.description}
                      </p>
                    </>
                  ) : codeItem ? (
                    <>
                      <code className="block whitespace-pre font-mono text-sm text-sky-200">
                        {codeItem.code}
                      </code>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {codeItem.roleHint}
                      </p>
                    </>
                  ) : null}
                </div>

                {checkedStatus !== undefined && (
                  <span
                    className={`hidden shrink-0 items-center gap-1 text-xs font-semibold sm:inline-flex ${
                      isCorrectPos ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    {isCorrectPos ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Right
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        Move
                      </>
                    )}
                  </span>
                )}

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    aria-label={`Move item ${idx + 1} up`}
                    onClick={() => handleMove(idx, idx - 1)}
                    className="rounded-md border border-slate-400/20 bg-slate-800/80 p-1.5 text-slate-200 transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === activeItems.length - 1}
                    aria-label={`Move item ${idx + 1} down`}
                    onClick={() => handleMove(idx, idx + 1)}
                    className="rounded-md border border-slate-400/20 bg-slate-800/80 p-1.5 text-slate-200 transition-colors hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </li>
            );
          })}
        </ol>

        {activeChecked && !activeSolved && (
          <p className="mt-4 text-xs font-medium text-amber-200">
            {activeChecked.filter(Boolean).length}/{activeItems.length} positions are correct. Adjust the highlighted rows and click Check Order again!
          </p>
        )}

        {activeSolved && !bothSolved && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-100">
            <span>
              {tab === 'timeline'
                ? `Spot on! Now complete ${puzzleBTabLabel}.`
                : `Correct order! Now complete ${puzzleATabLabel}.`}
            </span>
            <button
              type="button"
              onClick={() => setTab(tab === 'timeline' ? 'code' : 'timeline')}
              className="font-semibold text-amber-300 underline underline-offset-2 hover:text-amber-200"
            >
              Switch to {tab === 'timeline' ? 'Part B' : 'Part A'}
            </button>
          </div>
        )}
      </div>

      {bothSolved && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-5 py-4">
          <div className="text-sm text-emerald-100">
            Both puzzles cleared! <strong>{badgeName}</strong> badge unlocked. The Boss Battle is now open!
          </div>
          <button
            type="button"
            onClick={onNextStage}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            <span>Enter Boss Challenge</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
