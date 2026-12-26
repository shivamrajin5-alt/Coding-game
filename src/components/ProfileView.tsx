import { useState } from 'react';
import { Award, Check, Coins, Flame, Star, User } from 'lucide-react';
import { ALL_BADGES } from '../data/roadmap';
import { LEVEL1_VIDEO_DURATION_SEC } from '../data/level1';
import { LEVEL2_VIDEO_DURATION_SEC } from '../data/level2';
import { LEVEL3_VIDEO_DURATION_SEC } from '../data/level3';
import { LEVEL4_VIDEO_DURATION_SEC } from '../data/level4';
import { LEVEL5_VIDEO_DURATION_SEC } from '../data/level5';
import { LEVEL6_VIDEO_DURATION_SEC } from '../data/level6';
import { LEVEL7_VIDEO_DURATION_SEC } from '../data/level7';
import {
  EXTRA_HEART_COST_COINS,
  HINT_COST_COINS,
  RANK_TIERS,
  computeWatchPercent,
  getLevel2State,
  getLevel3State,
  getLevel4State,
  getLevel5State,
  getLevel6State,
  getLevel7State,
  getAtmMissionState,
  getPlayerCoins,
  getPlayerRank,
  isAtmMissionUnlocked,
} from '../game/questLogic';
import type { PlayerProgress } from '../types/quest';

interface ProfileViewProps {
  progress: PlayerProgress;
  onUpdateName: (name: string) => void;
}

export function ProfileView({ progress, onUpdateName }: ProfileViewProps) {
  const currentName = progress.playerName?.trim() || 'C Explorer';
  const [nameInput, setNameInput] = useState(currentName);
  const [saved, setSaved] = useState(false);

  const rank = getPlayerRank(progress.xp);
  const coins = getPlayerCoins(progress);
  const l2 = getLevel2State(progress);
  const l3 = getLevel3State(progress);
  const l4 = getLevel4State(progress);
  const l5 = getLevel5State(progress);
  const l6 = getLevel6State(progress);
  const l7 = getLevel7State(progress);
  const atm = getAtmMissionState(progress);
  const atmUnlocked = isAtmMissionUnlocked(progress);
  const watchPct = progress.videoWatched
    ? 100
    : computeWatchPercent(progress.videoMaxWatchedSec, LEVEL1_VIDEO_DURATION_SEC);
  const l2WatchPct = l2.videoWatched
    ? 100
    : computeWatchPercent(l2.videoMaxWatchedSec, LEVEL2_VIDEO_DURATION_SEC);
  const l3WatchPct = l3.videoWatched
    ? 100
    : computeWatchPercent(l3.videoMaxWatchedSec, LEVEL3_VIDEO_DURATION_SEC);
  const l4WatchPct = l4.videoWatched
    ? 100
    : computeWatchPercent(l4.videoMaxWatchedSec, LEVEL4_VIDEO_DURATION_SEC);
  const l5WatchPct = l5.videoWatched
    ? 100
    : computeWatchPercent(l5.videoMaxWatchedSec, LEVEL5_VIDEO_DURATION_SEC);
  const l6WatchPct = l6.videoWatched
    ? 100
    : computeWatchPercent(l6.videoMaxWatchedSec, LEVEL6_VIDEO_DURATION_SEC);
  const l7WatchPct = l7.videoWatched
    ? 100
    : computeWatchPercent(l7.videoMaxWatchedSec, LEVEL7_VIDEO_DURATION_SEC);
  const totalStagesCleared =
    progress.level1CompletedStages.length +
    l2.completedStages.length +
    l3.completedStages.length +
    l4.completedStages.length +
    l5.completedStages.length +
    l6.completedStages.length +
    l7.completedStages.length;

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = nameInput.trim().slice(0, 28) || 'C Explorer';
    setNameInput(cleaned);
    onUpdateName(cleaned);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  return (
    <section aria-labelledby="profile-heading" className="animate-cq-fade-up space-y-6">
      <div className="border-b border-slate-400/15 pb-5">
        <p className="text-xs font-medium text-sky-300">Player Identity & Stats</p>
        <h1 id="profile-heading" className="font-display mt-1.5 text-3xl font-bold text-white">
          Player Profile
        </h1>
      </div>

      {/* Player Card & Name Editor */}
      <div className="rounded-2xl border border-indigo-300/25 bg-gradient-to-b from-[#162752]/95 to-[#0E1832]/95 p-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-300/60 bg-gradient-to-b from-sky-500/25 to-indigo-600/35 text-amber-300 shadow-lg">
              <User className="h-8 w-8" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                {currentName}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-amber-300">
                Rank: {rank.title}
              </p>
            </div>
          </div>

          <form onSubmit={handleSave} className="flex w-full gap-2 sm:w-auto">
            <label htmlFor="player-name-input" className="sr-only">
              Display name
            </label>
            <input
              id="player-name-input"
              type="text"
              value={nameInput}
              maxLength={28}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full rounded-xl border border-slate-400/25 bg-[#0A1226] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none sm:w-52"
              placeholder="Your name"
            />
            <button
              type="submit"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              {saved ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Saved
                </>
              ) : (
                'Save Name'
              )}
            </button>
          </form>
        </div>

        {/* Rank Progress */}
        <div className="mt-6 border-t border-slate-400/15 pt-5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300">Rank Progress</span>
            <span className="font-mono tabular-nums text-amber-300">
              {rank.isMax ? `${progress.xp} XP · Max Rank` : `${progress.xp} / ${rank.nextXp} XP`}
            </span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#0A1226]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-300"
              style={{ width: `${rank.progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Real Stats Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-4">
          <Star className="h-5 w-5 text-violet-400" aria-hidden="true" />
          <p className="mt-2 text-xs text-slate-400">Total XP</p>
          <p className="font-mono mt-0.5 text-2xl font-bold tabular-nums text-white">
            {progress.xp}
          </p>
        </div>
        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-4">
          <Coins className="h-5 w-5 text-amber-400" aria-hidden="true" />
          <p className="mt-2 text-xs text-slate-400">Coins Earned</p>
          <p className="font-mono mt-0.5 text-2xl font-bold tabular-nums text-white">
            {coins}
          </p>
        </div>
        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-4">
          <Flame className="h-5 w-5 text-orange-400" aria-hidden="true" />
          <p className="mt-2 text-xs text-slate-400">Stages Cleared</p>
          <p className="font-mono mt-0.5 text-2xl font-bold tabular-nums text-white">
            {totalStagesCleared}/35
          </p>
        </div>
        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-4">
          <Award className="h-5 w-5 text-emerald-400" aria-hidden="true" />
          <p className="mt-2 text-xs text-slate-400">Badges</p>
          <p className="font-mono mt-0.5 text-2xl font-bold tabular-nums text-white">
            {progress.unlockedBadges.length}/{ALL_BADGES.length}
          </p>
        </div>
      </div>

      {/* Detailed Activity */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
          <h3 className="font-display text-base font-bold text-white">
            Level 1 Breakdown
          </h3>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-400">Video Watched</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-emerald-300">
                {watchPct}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Best Quiz</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-sky-300">
                {progress.quizBestScore}/8
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Coding Labs</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-amber-300">
                {progress.solvedChallenges.length}/3
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
          <h3 className="font-display text-base font-bold text-white">
            Level 2 Breakdown
          </h3>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-400">Video Watched</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-emerald-300">
                {l2WatchPct}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Best Quiz</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-sky-300">
                {l2.quizBestScore}/9
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Coding Labs</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-amber-300">
                {l2.solvedChallenges.length}/3
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
          <h3 className="font-display text-base font-bold text-white">
            Level 3 Breakdown
          </h3>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-400">Video Watched</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-emerald-300">
                {l3WatchPct}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Best Quiz</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-sky-300">
                {l3.quizBestScore}/8
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Coding Labs</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-amber-300">
                {l3.solvedChallenges.length}/3
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
          <h3 className="font-display text-base font-bold text-white">
            Level 4 Breakdown
          </h3>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-400">Video Watched</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-emerald-300">
                {l4WatchPct}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Best Quiz</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-sky-300">
                {l4.quizBestScore}/8
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Coding Labs</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-amber-300">
                {l4.solvedChallenges.length}/3
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
          <h3 className="font-display text-base font-bold text-white">
            Level 5 Breakdown
          </h3>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-400">Video Watched</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-emerald-300">
                {l5WatchPct}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Best Quiz</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-sky-300">
                {l5.quizBestScore}/9
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Coding Labs</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-amber-300">
                {l5.solvedChallenges.length}/3
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
          <h3 className="font-display text-base font-bold text-white">
            Level 6 Breakdown
          </h3>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-400">Video Watched</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-emerald-300">
                {l6WatchPct}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Best Quiz</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-sky-300">
                {l6.quizBestScore}/9
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Coding Labs</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-amber-300">
                {l6.solvedChallenges.length}/3
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
          <h3 className="font-display text-base font-bold text-white">
            Level 7 Breakdown
          </h3>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-400">Video Watched</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-emerald-300">
                {l7WatchPct}%
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Best Quiz</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-sky-300">
                {l7.quizBestScore}/9
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Coding Labs</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-amber-300">
                {l7.solvedChallenges.length}/3
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-sky-400/30 bg-gradient-to-br from-[#13244D] to-[#0E1832] p-5 md:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-white">
              Special Mission: ATM Simulator (Bridge L6 → L7)
            </h3>
            <span
              className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                atm.missionCompleted
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : atmUnlocked
                    ? 'bg-sky-500/20 text-sky-200'
                    : 'bg-slate-700/60 text-slate-400'
              }`}
            >
              {atm.missionCompleted ? 'Completed' : atmUnlocked ? 'Unlocked' : 'Locked'}
            </span>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-xs text-slate-400">Challenges</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-sky-300">
                {atm.completedChallenges.length}/3
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Badge</dt>
              <dd className="mt-1 font-semibold text-amber-300">
                {atm.missionCompleted ? 'ATM Master' : 'Locked'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Reward Pool</dt>
              <dd className="font-mono mt-1 font-semibold tabular-nums text-emerald-300">
                150 XP
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* XP Rank Ladder */}
      <div className="rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-white">
            XP Rank Ladder
          </h3>
          <span className="text-xs text-slate-400">
            Spend coins in challenges: {HINT_COST_COINS} for Hints · {EXTRA_HEART_COST_COINS} for +1 Heart
          </span>
        </div>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {RANK_TIERS.map((tier) => {
            const isCurrent = rank.title === tier.title;
            const reached = progress.xp >= tier.minXp;
            return (
              <div
                key={tier.title}
                className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs ${
                  isCurrent
                    ? 'border-amber-400/70 bg-amber-500/15 text-amber-100'
                    : reached
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                      : 'border-slate-400/15 bg-[#0D1426] text-slate-400'
                }`}
              >
                <span className="font-semibold text-white">
                  {tier.title}
                  {isCurrent && (
                    <span className="ml-1.5 text-[10px] font-bold text-amber-300">
                      (You)
                    </span>
                  )}
                </span>
                <span className="font-mono tabular-nums">
                  {tier.rangeLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
