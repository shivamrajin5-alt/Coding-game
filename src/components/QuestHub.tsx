import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  Flame,
  Landmark,
  Lock,
  MapPin,
  MonitorPlay,
  Sparkles,
  Star,
} from 'lucide-react';
import { ATM_MISSION_META } from '../data/atmMission';
import { STAGE_META } from '../data/level1';
import { LEVEL2_STAGE_META } from '../data/level2';
import { LEVEL3_STAGE_META } from '../data/level3';
import { LEVEL4_STAGE_META } from '../data/level4';
import { LEVEL5_STAGE_META } from '../data/level5';
import { LEVEL6_STAGE_META } from '../data/level6';
import { LEVEL7_STAGE_META } from '../data/level7';
import { ROADMAP_LEVELS } from '../data/roadmap';
import {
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
  isLevel2Unlocked,
  isLevel3Unlocked,
  isLevel4Completed,
  isLevel4Unlocked,
  isLevel5Completed,
  isLevel5Unlocked,
  isLevel6Completed,
  isLevel6Unlocked,
  isLevel7Completed,
  isLevel7Unlocked,
  isStageUnlocked,
} from '../game/questLogic';
import type { LevelId, PlayerProgress, StageId } from '../types/quest';

interface QuestHubProps {
  progress: PlayerProgress;
  onEnterLevel1: (stage?: StageId) => void;
  onEnterLevel2: (stage?: StageId) => void;
  onEnterLevel3: (stage?: StageId) => void;
  onEnterLevel4: (stage?: StageId) => void;
  onEnterLevel5: (stage?: StageId) => void;
  onEnterLevel6: (stage?: StageId) => void;
  onEnterLevel7: (stage?: StageId) => void;
  onEnterAtmMission: () => void;
  onOpenMap: () => void;
}

export function QuestHub({
  progress,
  onEnterLevel1,
  onEnterLevel2,
  onEnterLevel3,
  onEnterLevel4,
  onEnterLevel5,
  onEnterLevel6,
  onEnterLevel7,
  onEnterAtmMission,
  onOpenMap,
}: QuestHubProps) {
  const rank = getPlayerRank(progress.xp);
  const coins = getPlayerCoins(progress);
  const level1Done = isLevel2Unlocked(progress);
  const l2 = getLevel2State(progress);
  const l3 = getLevel3State(progress);
  const l4 = getLevel4State(progress);
  const l5 = getLevel5State(progress);
  const l6 = getLevel6State(progress);
  const l7 = getLevel7State(progress);
  const atm = getAtmMissionState(progress);
  const atmUnlocked = isAtmMissionUnlocked(progress);
  const level2Done = isLevel3Unlocked(progress);
  const level3Done = isLevel4Unlocked(progress);
  const level4Done = isLevel5Unlocked(progress);
  const level5Done = isLevel5Completed(progress);
  const level5AllUnlocked = isLevel6Unlocked(progress);
  const level6Done = isLevel6Completed(progress);
  const level7Unlocked = isLevel7Unlocked(progress);
  const level7Done = isLevel7Completed(progress);
  const l4SelfDone = isLevel4Completed(progress);

  const defaultFocused: LevelId = level7Unlocked
    ? 7
    : level5AllUnlocked
      ? 6
      : level4Done
        ? 5
        : level3Done
          ? 4
          : level2Done
            ? 3
            : level1Done
              ? 2
              : 1;
  const [focusedLevel, setFocusedLevel] = useState<LevelId>(defaultFocused);
  const effectiveFocusedLevel: LevelId =
    focusedLevel === 7 && level7Unlocked
      ? 7
      : focusedLevel === 6 && level5AllUnlocked
        ? 6
        : focusedLevel === 5 && level4Done
          ? 5
          : focusedLevel === 4 && level3Done
            ? 4
            : focusedLevel === 3 && level2Done
              ? 3
              : focusedLevel === 2 && level1Done
                ? 2
                : focusedLevel === 1
                  ? 1
                  : defaultFocused;

  const l1CompletedCount = progress.level1CompletedStages.length;
  const l2CompletedCount = l2.completedStages.length;
  const l3CompletedCount = l3.completedStages.length;
  const l4CompletedCount = l4.completedStages.length;
  const l5CompletedCount = l5.completedStages.length;
  const l6CompletedCount = l6.completedStages.length;
  const l7CompletedCount = l7.completedStages.length;

  const activeStages =
    effectiveFocusedLevel === 7
      ? LEVEL7_STAGE_META
      : effectiveFocusedLevel === 6
        ? LEVEL6_STAGE_META
        : effectiveFocusedLevel === 5
          ? LEVEL5_STAGE_META
          : effectiveFocusedLevel === 4
            ? LEVEL4_STAGE_META
            : effectiveFocusedLevel === 3
              ? LEVEL3_STAGE_META
              : effectiveFocusedLevel === 2
                ? LEVEL2_STAGE_META
                : STAGE_META;
  const activeCompleted =
    effectiveFocusedLevel === 7
      ? l7.completedStages
      : effectiveFocusedLevel === 6
        ? l6.completedStages
        : effectiveFocusedLevel === 5
          ? l5.completedStages
          : effectiveFocusedLevel === 4
            ? l4.completedStages
            : effectiveFocusedLevel === 3
              ? l3.completedStages
              : effectiveFocusedLevel === 2
                ? l2.completedStages
                : progress.level1CompletedStages;
  const activeCompletedCount = activeCompleted.length;
  const activePct = Math.round((activeCompletedCount / activeStages.length) * 100);
  const nextIncompleteStage: StageId =
    activeStages.find((s) => !activeCompleted.includes(s.id))?.id ?? 1;

  const displayName = progress.playerName?.trim() || 'C Explorer';
  const currentLevelNumber = level1Done
    ? level2Done
      ? level3Done
        ? l4SelfDone
          ? level5Done
            ? level6Done
              ? level7Done
                ? 8
                : 7
              : 6
            : 5
          : 4
        : 3
      : 2
    : 1;
  const levelHeroTarget: LevelId = level7Unlocked
    ? 7
    : level5AllUnlocked
      ? 6
      : level4Done
        ? 5
        : level3Done
          ? 4
          : level2Done
            ? 3
            : level1Done
              ? 2
              : 1;
  const levelHeroCompleted =
    levelHeroTarget === 7
      ? level7Done
      : levelHeroTarget === 6
        ? level6Done
        : levelHeroTarget === 5
          ? level5Done
          : levelHeroTarget === 4
            ? l4SelfDone
            : levelHeroTarget === 3
              ? level3Done
              : levelHeroTarget === 2
                ? level2Done
                : level1Done;
  const heroStages =
    levelHeroTarget === 7
      ? LEVEL7_STAGE_META
      : levelHeroTarget === 6
        ? LEVEL6_STAGE_META
        : levelHeroTarget === 5
          ? LEVEL5_STAGE_META
          : levelHeroTarget === 4
            ? LEVEL4_STAGE_META
            : levelHeroTarget === 3
              ? LEVEL3_STAGE_META
              : levelHeroTarget === 2
                ? LEVEL2_STAGE_META
                : STAGE_META;
  const heroCompletedList =
    levelHeroTarget === 7
      ? l7.completedStages
      : levelHeroTarget === 6
        ? l6.completedStages
        : levelHeroTarget === 5
          ? l5.completedStages
          : levelHeroTarget === 4
            ? l4.completedStages
            : levelHeroTarget === 3
              ? l3.completedStages
              : levelHeroTarget === 2
                ? l2.completedStages
                : progress.level1CompletedStages;
  const nextStageForHero: StageId =
    heroStages.find((s) => !heroCompletedList.includes(s.id))?.id ?? 1;

  function launchFocusedLevel(stage?: StageId) {
    if (effectiveFocusedLevel === 7 && level7Unlocked) {
      onEnterLevel7(stage);
    } else if (effectiveFocusedLevel === 6 && level5AllUnlocked) {
      onEnterLevel6(stage);
    } else if (effectiveFocusedLevel === 5 && level4Done) {
      onEnterLevel5(stage);
    } else if (effectiveFocusedLevel === 4 && level3Done) {
      onEnterLevel4(stage);
    } else if (effectiveFocusedLevel === 3 && level2Done) {
      onEnterLevel3(stage);
    } else if (effectiveFocusedLevel === 2 && level1Done) {
      onEnterLevel2(stage);
    } else {
      onEnterLevel1(stage);
    }
  }

  function handleHeroLaunch() {
    const targetStage = levelHeroCompleted ? 1 : nextStageForHero;
    if (levelHeroTarget === 7) {
      onEnterLevel7(targetStage);
    } else if (levelHeroTarget === 6) {
      onEnterLevel6(targetStage);
    } else if (levelHeroTarget === 5) {
      onEnterLevel5(targetStage);
    } else if (levelHeroTarget === 4) {
      onEnterLevel4(targetStage);
    } else if (levelHeroTarget === 3) {
      onEnterLevel3(targetStage);
    } else if (levelHeroTarget === 2) {
      onEnterLevel2(targetStage);
    } else {
      onEnterLevel1(targetStage);
    }
  }

  return (
    <div className="animate-cq-fade-up space-y-5">
      {/* Compact Welcome Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-indigo-300/25 bg-gradient-to-br from-[#162958] via-[#132248] to-[#0D1732] p-6 shadow-[0_18px_48px_-22px_rgba(0,0,0,0.85)] sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-amber-300">
              Welcome back, {displayName} · {rank.title}
            </p>
            <h1 className="font-display mt-2 text-balance text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Ready to continue your C journey?
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              Learn C programming step by step through animated lessons, beginner-friendly Easy &amp; Medium quizzes, hands-on coding labs, puzzles, and boss battles.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 sm:items-end">
            <button
              type="button"
              data-start="true"
              onClick={handleHeroLaunch}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-amber-200/70 bg-gradient-to-b from-amber-400 to-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_10px_28px_-8px_rgba(245,158,11,0.7)] transition-all duration-150 hover:-translate-y-0.5 hover:from-amber-300 hover:to-amber-400 sm:w-auto"
            >
              <span>
                {l1CompletedCount === 0 &&
                l2CompletedCount === 0 &&
                l3CompletedCount === 0 &&
                l4CompletedCount === 0 &&
                l5CompletedCount === 0 &&
                l6CompletedCount === 0 &&
                l7CompletedCount === 0
                  ? 'Start Learning'
                  : level7Done
                    ? 'Replay Level 7'
                    : level7Unlocked
                      ? l7CompletedCount > 0
                        ? 'Continue Level 7'
                        : 'Start Level 7'
                      : level6Done
                        ? 'Replay Level 6'
                        : level5AllUnlocked
                          ? l6CompletedCount > 0
                            ? 'Continue Level 6'
                            : 'Start Level 6'
                          : level4Done
                            ? l5CompletedCount > 0
                              ? 'Continue Level 5'
                              : 'Start Level 5'
                            : level3Done
                              ? l4CompletedCount > 0
                                ? 'Continue Level 4'
                                : 'Start Level 4'
                              : level2Done
                                ? l3CompletedCount > 0
                                  ? 'Continue Level 3'
                                  : 'Start Level 3'
                                : level1Done
                                  ? l2CompletedCount > 0
                                    ? 'Continue Level 2'
                                    : 'Start Level 2'
                                  : 'Continue Learning'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenMap}
              className="inline-flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-indigo-300/25 bg-[#0D1834]/80 px-4 py-2 text-xs font-semibold text-sky-200 transition-colors hover:border-sky-400/50 hover:text-white sm:w-auto"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Level Map</span>
            </button>
          </div>
        </div>
      </section>

      {/* Your Progress Card */}
      <section
        aria-label="Your progress"
        className="rounded-2xl border border-indigo-300/25 bg-gradient-to-b from-[#13224A] to-[#0D1732] p-5 shadow-[0_16px_42px_-20px_rgba(0,0,0,0.8)] sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-white">
            Your Progress
          </h2>
          <span className="font-mono text-sm font-semibold tabular-nums text-slate-200">
            Level {currentLevelNumber} / {ROADMAP_LEVELS.length}
          </span>
        </div>

        {/* Vivid Progress Bar */}
        <div className="mt-4 flex items-center gap-3">
          <Star
            className="h-7 w-7 shrink-0 fill-amber-400 text-amber-300 drop-shadow-[0_2px_6px_rgba(251,191,36,0.55)]"
            aria-hidden="true"
          />
          <div className="relative h-6 flex-1 overflow-hidden rounded-full border border-indigo-300/20 bg-[#0A1329]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-green-400 to-lime-400 transition-all duration-300"
              style={{ width: `${activePct}%` }}
            />
            <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold tabular-nums text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              {activePct}%
            </span>
          </div>
        </div>

        {/* 3 Real Stat Tiles */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3.5 rounded-xl border border-indigo-300/20 bg-[#0D1836] px-4 py-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
              <Star className="h-5 w-5 fill-violet-400" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Total XP</p>
              <p className="font-mono text-xl font-bold leading-tight tabular-nums text-white">
                {progress.xp}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-indigo-300/20 bg-[#0D1836] px-4 py-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <Coins className="h-5 w-5 text-amber-400" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Coins</p>
              <p className="font-mono text-xl font-bold leading-tight tabular-nums text-white">
                {coins}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-indigo-300/20 bg-[#0D1836] px-4 py-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/20 text-orange-300">
              <Flame className="h-5 w-5 fill-orange-400" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-400">Stage Streak</p>
              <p className="font-mono text-xl font-bold leading-tight tabular-nums text-white">
                {progress.streak} {progress.streak === 1 ? 'stage' : 'stages'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Playable Levels Switcher Banner Card */}
      <section
        aria-label="Current level"
        className="flex flex-col gap-4 rounded-2xl border border-indigo-300/25 bg-gradient-to-r from-[#132145] via-[#101C3B] to-[#0D1732] p-5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 text-sky-300">
            <MonitorPlay className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold text-amber-300">
              {effectiveFocusedLevel > 1 ? 'Unlocked · Playable Level' : 'Active Level'}
            </p>
            <h2 className="font-display text-lg font-bold text-white sm:text-xl">
              {effectiveFocusedLevel === 7
                ? `Level 7: ${ROADMAP_LEVELS[6].title}`
                : effectiveFocusedLevel === 6
                  ? `Level 6: ${ROADMAP_LEVELS[5].title}`
                  : effectiveFocusedLevel === 5
                    ? `Level 5: ${ROADMAP_LEVELS[4].title}`
                    : effectiveFocusedLevel === 4
                      ? `Level 4: ${ROADMAP_LEVELS[3].title}`
                      : effectiveFocusedLevel === 3
                        ? `Level 3: ${ROADMAP_LEVELS[2].title}`
                        : effectiveFocusedLevel === 2
                          ? `Level 2: ${ROADMAP_LEVELS[1].title}`
                          : `Level 1: ${ROADMAP_LEVELS[0].title}`}
            </h2>
            <p className="text-sm text-slate-400">
              {effectiveFocusedLevel === 7
                ? 'Master for, while, do-while loops, break vs continue, and nested loops across 7 days.'
                : effectiveFocusedLevel === 6
                  ? 'Master if, if-else, else-if ladders, nested if, switch-case with break;, and ternary (? :) decisions.'
                  : effectiveFocusedLevel === 5
                    ? 'Master + - * / %, relational, logical (&& || !), +=, ++/--, and operator precedence with Easy & Medium drills.'
                    : effectiveFocusedLevel === 4
                      ? 'Master printf(), scanf(), &age, format specifiers (%d %f %c %s %lf), and a 4-round tricky boss.'
                      : effectiveFocusedLevel === 3
                        ? 'Master the 5 C tokens: keywords, identifier rules, assignment =, constants, and semicolons.'
                        : effectiveFocusedLevel === 2
                          ? 'Master int, float, char, double, constants, and a 3-round boss battle.'
                          : 'Learn how C began at Bell Labs and write your very first C program.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => launchFocusedLevel(nextIncompleteStage)}
          className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-lime-300/60 bg-gradient-to-b from-lime-400 to-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_8px_22px_-6px_rgba(34,197,94,0.65)] transition-all hover:-translate-y-0.5 hover:from-lime-300 hover:to-emerald-400"
        >
          <span>
            {effectiveFocusedLevel === 7
              ? level7Done
                ? 'Replay Level 7'
                : 'Go to Level 7'
              : effectiveFocusedLevel === 6
                ? level6Done
                  ? 'Replay Level 6'
                  : 'Go to Level 6'
                : effectiveFocusedLevel === 5
                  ? level5Done
                    ? 'Replay Level 5'
                    : 'Go to Level 5'
                  : effectiveFocusedLevel === 4
                    ? l4SelfDone
                      ? 'Replay Level 4'
                      : 'Go to Level 4'
                    : effectiveFocusedLevel === 3
                      ? level3Done
                        ? 'Replay Level 3'
                        : 'Go to Level 3'
                      : effectiveFocusedLevel === 2
                        ? level2Done
                          ? 'Replay Level 2'
                          : 'Go to Level 2'
                        : level1Done
                          ? 'Replay Level 1'
                          : 'Go to Level 1'}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>

      {/* Level 1 - Level 5 Stage Strip with Switcher */}
      <section aria-label={`Level ${effectiveFocusedLevel} stages`} className="pt-1">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-400/15 bg-[#0D1732] p-1">
            <button
              type="button"
              onClick={() => setFocusedLevel(1)}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                effectiveFocusedLevel === 1
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Level 1 ({l1CompletedCount}/5)
            </button>
            <button
              type="button"
              disabled={!level1Done}
              title={level1Done ? 'View Level 2 stages' : 'Complete Level 1 to unlock Level 2'}
              onClick={() => level1Done && setFocusedLevel(2)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                !level1Done
                  ? 'cursor-not-allowed text-slate-500 opacity-75'
                  : effectiveFocusedLevel === 2
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
              }`}
            >
              {!level1Done && <Lock className="h-3 w-3" aria-hidden="true" />}
              <span>Level 2 ({l2CompletedCount}/5)</span>
            </button>
            <button
              type="button"
              disabled={!level2Done}
              title={level2Done ? 'View Level 3 stages' : 'Complete Level 2 to unlock Level 3'}
              onClick={() => level2Done && setFocusedLevel(3)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                !level2Done
                  ? 'cursor-not-allowed text-slate-500 opacity-75'
                  : effectiveFocusedLevel === 3
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
              }`}
            >
              {!level2Done && <Lock className="h-3 w-3" aria-hidden="true" />}
              <span>Level 3 ({l3CompletedCount}/5)</span>
            </button>
            <button
              type="button"
              disabled={!level3Done}
              title={level3Done ? 'View Level 4 stages' : 'Complete Level 3 to unlock Level 4'}
              onClick={() => level3Done && setFocusedLevel(4)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                !level3Done
                  ? 'cursor-not-allowed text-slate-500 opacity-75'
                  : effectiveFocusedLevel === 4
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
              }`}
            >
              {!level3Done && <Lock className="h-3 w-3" aria-hidden="true" />}
              <span>Level 4 ({l4CompletedCount}/5)</span>
            </button>
            <button
              type="button"
              disabled={!level4Done}
              title={level4Done ? 'View Level 5 stages' : 'Complete Level 4 to unlock Level 5'}
              onClick={() => level4Done && setFocusedLevel(5)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                !level4Done
                  ? 'cursor-not-allowed text-slate-500 opacity-75'
                  : effectiveFocusedLevel === 5
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
              }`}
            >
              {!level4Done && <Lock className="h-3 w-3" aria-hidden="true" />}
              <span>Level 5 ({l5CompletedCount}/5)</span>
            </button>
            <button
              type="button"
              disabled={!level5AllUnlocked}
              title={level5AllUnlocked ? 'View Level 6 stages' : 'Complete Level 5 to unlock Level 6'}
              onClick={() => level5AllUnlocked && setFocusedLevel(6)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                !level5AllUnlocked
                  ? 'cursor-not-allowed text-slate-500 opacity-75'
                  : effectiveFocusedLevel === 6
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
              }`}
            >
              {!level5AllUnlocked && <Lock className="h-3 w-3" aria-hidden="true" />}
              <span>Level 6 ({l6CompletedCount}/5)</span>
            </button>
            <button
              type="button"
              disabled={!level7Unlocked}
              title={level7Unlocked ? 'View Level 7 stages' : 'Complete Level 6 to unlock Level 7'}
              onClick={() => level7Unlocked && setFocusedLevel(7)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                !level7Unlocked
                  ? 'cursor-not-allowed text-slate-500 opacity-75'
                  : effectiveFocusedLevel === 7
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
              }`}
            >
              {!level7Unlocked && <Lock className="h-3 w-3" aria-hidden="true" />}
              <span>Level 7 ({l7CompletedCount}/5)</span>
            </button>
          </div>
          <span className="font-mono tabular-nums text-slate-200">
            {activeCompletedCount}/5 completed
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {activeStages.map((stage) => {
            const done = activeCompleted.includes(stage.id);
            const unlocked = isStageUnlocked(stage.id, activeCompleted);
            return (
              <button
                key={`${effectiveFocusedLevel}-${stage.id}`}
                type="button"
                disabled={!unlocked}
                onClick={() => launchFocusedLevel(stage.id)}
                className={`group flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                  done
                    ? 'border-emerald-400/40 bg-emerald-500/12 text-emerald-100 hover:-translate-y-0.5 hover:bg-emerald-500/18'
                    : unlocked
                      ? 'border-amber-400/45 bg-[#152447] text-slate-100 hover:-translate-y-0.5'
                      : 'cursor-not-allowed border-slate-400/12 bg-[#0D1326]/80 text-slate-500'
                }`}
              >
                <span className="flex w-full items-center justify-between text-[11px] font-medium">
                  <span className="font-mono tabular-nums">0{stage.id}</span>
                  {done ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-label="Completed" />
                  ) : unlocked ? (
                    <ArrowRight className="h-3.5 w-3.5 text-amber-300 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  ) : (
                    <Lock className="h-3 w-3 text-slate-600" aria-label="Locked" />
                  )}
                </span>
                <span className="mt-1.5 whitespace-nowrap text-xs font-semibold">
                  {stage.shortTitle}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Special Mission Bridge Card (Level 6 -> Level 7) */}
      <section
        aria-label="Special Mission: ATM Simulator"
        className={`flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between ${
          atmUnlocked
            ? 'border-sky-400/45 bg-gradient-to-r from-[#142758] via-[#131C42] to-[#0D1732] shadow-[0_14px_38px_-20px_rgba(56,189,248,0.45)]'
            : 'border-indigo-300/18 bg-[#0E162B]/90'
        }`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
              atm.missionCompleted
                ? 'border-emerald-400/45 bg-emerald-500/20 text-emerald-300'
                : atmUnlocked
                  ? 'border-sky-400/45 bg-gradient-to-br from-sky-500/25 to-violet-500/25 text-sky-300'
                  : 'border-slate-500/30 bg-slate-800/70 text-slate-400'
            }`}
          >
            <Landmark className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 font-bold uppercase tracking-wide text-violet-300">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Special Mission · Bridge L6 → L7
              </span>
              <span className="font-mono tabular-nums text-emerald-300">
                +{ATM_MISSION_META.totalXp} XP
              </span>
              {atm.missionCompleted && (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  ATM Master
                </span>
              )}
            </div>
            <h2 className="font-display mt-1 text-base font-bold text-white sm:text-lg">
              {ATM_MISSION_META.title}
            </h2>
            <p className="mt-0.5 max-w-xl text-xs leading-relaxed text-slate-400">
              {atmUnlocked
                ? `Help Ashish build a working single-run ATM in C (${atm.completedChallenges.length}/3 challenges done).`
                : 'Complete Level 6 (Decision Making) and defeat The Decision Judge boss to unlock this bridge mission.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={!atmUnlocked}
          onClick={onEnterAtmMission}
          className={`inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-bold transition-all ${
            atmUnlocked
              ? 'bg-gradient-to-r from-sky-500 to-violet-500 text-white shadow-lg shadow-sky-500/25 hover:-translate-y-0.5 hover:brightness-110'
              : 'cursor-not-allowed border border-slate-500/25 bg-slate-800/70 text-slate-400'
          }`}
        >
          {!atmUnlocked && <Lock className="h-4 w-4" aria-hidden="true" />}
          <span>
            {atm.missionCompleted
              ? 'Replay ATM Mission'
              : atmUnlocked
                ? atm.completedChallenges.length > 0
                  ? 'Continue Mission'
                  : 'Start Mission'
                : 'Locked (L6 Boss)'}
          </span>
          {atmUnlocked && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>
      </section>
    </div>
  );
}
