import { useState } from 'react';
import { Award, CheckCircle2, Lock, RotateCcw } from 'lucide-react';
import { ALL_BADGES } from '../data/roadmap';
import { getPlayerRank } from '../game/questLogic';
import type { PlayerProgress } from '../types/quest';

interface AchievementsViewProps {
  progress: PlayerProgress;
  onResetProgress: () => void;
  onBackToLevel1: () => void;
}

export function AchievementsView({
  progress,
  onResetProgress,
  onBackToLevel1,
}: AchievementsViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const rank = getPlayerRank(progress.xp);

  return (
    <section className="animate-cq-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-400/15 pb-5">
        <div>
          <p className="text-xs font-medium text-amber-300">
            Level 1–6 &amp; Special Mission Trophies · {progress.unlockedBadges.length}/{ALL_BADGES.length} unlocked
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold text-white">
            Badges & Player Progress
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Rank: <span className="font-semibold text-slate-100">{rank.title}</span> ·{' '}
            <span className="font-mono tabular-nums text-amber-300">{progress.xp} XP</span>
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToLevel1}
          className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
        >
          Continue Quest
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_BADGES.map((badge) => {
          const unlocked = progress.unlockedBadges.includes(badge.id);
          return (
            <div
              key={badge.id}
              className={`rounded-xl border p-5 ${
                unlocked
                  ? 'border-amber-400/40 bg-[#151E36]'
                  : 'border-slate-400/12 bg-[#0F1629] opacity-80'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-lg ${
                    unlocked ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {unlocked ? (
                    <Award className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium ${
                    unlocked ? 'text-emerald-300' : 'text-slate-500'
                  }`}
                >
                  {unlocked ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Unlocked
                    </>
                  ) : (
                    'Locked'
                  )}
                </span>
              </div>

              <h2 className="font-display mt-4 text-lg font-bold text-white">
                {badge.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                {badge.description}
              </p>

              <div className="mt-4 border-t border-slate-400/12 pt-3 text-xs text-slate-400">
                <span className="font-mono tabular-nums text-amber-300">+{badge.xpBonus} XP</span>
                <span className="mx-2 text-slate-600">·</span>
                <span>{badge.unlockedWhen}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline Reset Confirmation */}
      <div className="mt-12 rounded-xl border border-slate-400/15 bg-[#121A30] p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-semibold text-white">
              Reset local progress
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Clear saved XP, stages, and badges if you want to replay Level 1 from scratch.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-400"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-400/20 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
