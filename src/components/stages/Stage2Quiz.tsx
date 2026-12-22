import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { McqQuestion, QuestionDifficulty } from '../../types/quest';

interface Stage2QuizProps {
  questions: McqQuestion[];
  passThreshold: number;
  badgeThreshold: number;
  badgeName: string;
  completed: boolean;
  bestScore: number;
  onFinishQuiz: (score: number) => void;
  onNextStage: () => void;
  onFeedbackSound: (ok: boolean) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function getDifficultyClasses(difficulty: QuestionDifficulty): string {
  if (difficulty === 'Hard') {
    return 'border-rose-400/45 bg-rose-500/15 text-rose-200';
  }
  if (difficulty === 'Medium') {
    return 'border-amber-400/45 bg-amber-500/15 text-amber-200';
  }
  return 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200';
}

export function Stage2Quiz({
  questions,
  passThreshold,
  badgeThreshold,
  badgeName,
  completed,
  bestScore,
  onFinishQuiz,
  onNextStage,
  onFeedbackSound,
}: Stage2QuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = questions.length;
  const question = questions[currentIdx];
  const answered = selectedIdx !== null;
  const isCorrect = answered && selectedIdx === question.correctIndex;

  function handleSelect(optionIndex: number) {
    if (answered) return;
    setSelectedIdx(optionIndex);
    const ok = optionIndex === question.correctIndex;
    onFeedbackSound(ok);
    if (ok) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (currentIdx + 1 >= total) {
      setFinished(true);
      onFinishQuiz(score);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedIdx(null);
    }
  }

  function handleRetry() {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const passed = score >= passThreshold || completed;
    return (
      <div className="animate-cq-pop mx-auto max-w-2xl rounded-xl border border-slate-400/15 bg-[#121A30] p-8 text-center">
        <p className="text-xs font-medium text-amber-300">
          Knowledge Check Summary
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold text-white">
          Score: <span className="font-mono tabular-nums">{score}/{total}</span>
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300">
          {score >= badgeThreshold
            ? `Awesome! You unlocked the ${badgeName} badge — your understanding is rock solid.`
            : passed
              ? 'Great job! You cleared Stage 2 and unlocked the hands-on C coding challenges.'
              : `No worries! Score at least ${passThreshold}/${total} to pass. Review your notes and try again!`}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3 border-t border-slate-400/15 pt-6">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-400/20 bg-slate-800/70 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Retry Quiz</span>
          </button>

          {passed && (
            <button
              type="button"
              onClick={onNextStage}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              <span>Next: Coding Challenge</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="animate-cq-fade-up mx-auto max-w-3xl space-y-6">
      {/* Progress Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-300">
          Question{' '}
          <span className="font-mono font-semibold tabular-nums text-white">
            {currentIdx + 1}/{total}
          </span>
          <span className="mx-2 text-slate-600">·</span>
          <span className="font-mono tabular-nums text-amber-300">Score {score}</span>
        </div>
        <span className="text-xs text-slate-400">
          Pass: {passThreshold}/{total} · Best:{' '}
          <span className="font-mono tabular-nums">
            {bestScore}/{total}
          </span>
        </span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-amber-400 transition-all duration-300"
          style={{ width: `${((currentIdx + (answered ? 1 : 0)) / total) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-xl border border-slate-400/15 bg-[#121A30] p-6 sm:p-7">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          {question.difficulty ? (
            <span
              className={`rounded-md border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${getDifficultyClasses(
                question.difficulty
              )}`}
            >
              {question.difficulty}
            </span>
          ) : (
            <span />
          )}
          <span className="font-mono text-xs tabular-nums text-amber-300">
            +{question.xp} XP
          </span>
        </div>

        <h2 className="font-display whitespace-pre-line text-xl font-bold leading-snug text-white sm:text-2xl">
          {question.question}
        </h2>

        <div className="mt-6 grid gap-3">
          {question.options.map((option, idx) => {
            const isThisSelected = selectedIdx === idx;
            const isThisCorrect = idx === question.correctIndex;

            let optionClasses =
              'border-slate-400/20 bg-[#0D1426] text-slate-100 hover:border-amber-400/60 hover:bg-[#16213D]';
            if (answered) {
              if (isThisCorrect) {
                optionClasses = 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100';
              } else if (isThisSelected) {
                optionClasses = 'border-rose-400/60 bg-rose-500/15 text-rose-100';
              } else {
                optionClasses = 'border-slate-400/10 bg-[#0D1426] text-slate-500';
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={answered}
                onClick={() => handleSelect(idx)}
                className={`flex w-full items-center justify-between gap-4 rounded-lg border px-4 py-3.5 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${optionClasses}`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-semibold">
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span>{option}</span>
                </span>

                {answered && isThisCorrect && (
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Correct
                  </span>
                )}
                {answered && isThisSelected && !isThisCorrect && (
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-rose-300">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    Wrong
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {answered && (
          <div
            className={`mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4 ${
              isCorrect
                ? 'border-emerald-400/35 bg-emerald-500/10'
                : 'border-rose-400/35 bg-rose-500/10'
            }`}
          >
            <div className="max-w-lg">
              <p
                className={`text-xs font-semibold ${
                  isCorrect ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {isCorrect ? `Correct! (+${question.xp} XP concept)` : 'Keep learning — remember this:'}
              </p>
              <p className="mt-1 text-sm text-slate-200">{question.explanation}</p>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              <span>{currentIdx + 1 >= total ? 'See Result' : 'Next Question'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
