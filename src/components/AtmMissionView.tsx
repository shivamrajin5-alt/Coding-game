import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  CreditCard,
  KeyRound,
  Landmark,
  Lightbulb,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ATM_CHALLENGES, ATM_HINT_COST_COINS, ATM_MISSION_META } from '../data/atmMission';
import { evaluateAtmChallenge } from '../game/cEvaluator';
import type { AtmEvalResult, SpecialMissionProgress } from '../types/quest';

interface AtmMissionViewProps {
  playerName: string;
  coins: number;
  missionState: SpecialMissionProgress;
  onSolveChallenge: (challengeId: string, xp: number) => {
    newlyEarnedXp: number;
    missionJustCompleted: boolean;
  };
  onUnlockHint: (challengeId: string, challengeTitle: string) => boolean;
  onSaveDraft: (code: string) => void;
  onBackToMap: () => void;
  onViewAchievements: () => void;
  onSound: (kind: 'click' | 'correct' | 'wrong' | 'victory') => void;
}

type MissionScreen = 'intro' | 'lab' | 'certificate';

export function AtmMissionView({
  playerName,
  coins,
  missionState,
  onSolveChallenge,
  onUnlockHint,
  onSaveDraft,
  onBackToMap,
  onViewAchievements,
  onSound,
}: AtmMissionViewProps) {
  const [screen, setScreen] = useState<MissionScreen>('intro');
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    const firstUnsolved = ATM_CHALLENGES.findIndex(
      (c) => !missionState.completedChallenges.includes(c.id)
    );
    return firstUnsolved === -1 ? 0 : firstUnsolved;
  });
  const [code, setCode] = useState<string>(() => missionState.draftCode ?? '');
  const [results, setResults] = useState<Record<string, AtmEvalResult>>({});
  const [selectedTestIds, setSelectedTestIds] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);
  const [rewardBanner, setRewardBanner] = useState<{
    title: string;
    subtitle: string;
    xp?: number;
    isReplay?: boolean;
    missionDone?: boolean;
  } | null>(null);

  const challenge = ATM_CHALLENGES[activeIndex];
  const result = results[challenge.id];
  const completedIds = missionState.completedChallenges;
  const completedCount = ATM_CHALLENGES.filter((c) => completedIds.includes(c.id)).length;
  const earnedXp = ATM_CHALLENGES.reduce(
    (sum, c) => sum + (completedIds.includes(c.id) ? c.xp : 0),
    0
  );
  const progressPct = Math.round((completedCount / ATM_CHALLENGES.length) * 100);
  const isCurrentSolved = completedIds.includes(challenge.id);
  const hintUnlocked = missionState.unlockedHints.includes(challenge.id);
  const canAffordHint = coins >= ATM_HINT_COST_COINS;

  const activeTestId =
    selectedTestIds[challenge.id] ??
    result?.testResults[0]?.id ??
    challenge.testCases[0]?.id;
  const activeTestResult =
    result?.testResults.find((t) => t.id === activeTestId) ?? result?.testResults[0];
  const activeTestDef =
    challenge.testCases.find((t) => t.id === activeTestId) ?? challenge.testCases[0];

  const lineCount = Math.max(12, code.split('\n').length);

  function handleStartMission() {
    onSound('click');
    const firstUnsolved = ATM_CHALLENGES.findIndex((c) => !completedIds.includes(c.id));
    setActiveIndex(firstUnsolved === -1 ? 0 : firstUnsolved);
    setRewardBanner(null);
    setShowHint(false);
    setScreen('lab');
  }

  function handleSwitchChallenge(idx: number) {
    onSound('click');
    setActiveIndex(idx);
    setShowHint(false);
    setRewardBanner(null);
  }

  function handleRun() {
    const evalRes = evaluateAtmChallenge(code, challenge);
    setResults((prev) => ({ ...prev, [challenge.id]: evalRes }));
    if (evalRes.testResults.length > 0) {
      const firstFail = evalRes.testResults.find((t) => !t.passed);
      setSelectedTestIds((prev) => ({
        ...prev,
        [challenge.id]: (firstFail ?? evalRes.testResults[0]).id,
      }));
    }

    if (evalRes.success) {
      const outcome = onSolveChallenge(challenge.id, challenge.xp);
      if (outcome.missionJustCompleted) {
        onSound('victory');
        setRewardBanner({
          title: 'Mission Complete · ATM Master Unlocked!',
          subtitle: `You built Ashish’s complete ATM Simulator and unlocked the ${ATM_MISSION_META.badgeTitle} badge.`,
          xp: outcome.newlyEarnedXp,
          missionDone: true,
        });
      } else if (outcome.newlyEarnedXp > 0) {
        onSound('correct');
        setRewardBanner({
          title: `${challenge.shortTitle} Complete!`,
          subtitle: `Step ${challenge.number} passed! Keep building on your same atm_simulator.c code in the next step.`,
          xp: outcome.newlyEarnedXp,
        });
      } else {
        onSound('correct');
        setRewardBanner({
          title: 'All Test Cases Passed (Replay)',
          subtitle: 'Great practice! Reward was already claimed for this step.',
          isReplay: true,
        });
      }
    } else {
      onSound('wrong');
      setRewardBanner(null);
    }
  }

  function handleCodeChange(nextCode: string) {
    setCode(nextCode);
    onSaveDraft(nextCode);
  }

  function handleReset() {
    onSound('click');
    setCode('');
    onSaveDraft('');
    setResults({});
    setRewardBanner(null);
  }

  function handleHintClick() {
    if (hintUnlocked) {
      setShowHint((prev) => !prev);
      return;
    }
    if (onUnlockHint(challenge.id, challenge.title)) {
      setShowHint(true);
    }
  }

  function handleInsertHintLines() {
    if (!challenge.hintCodeLines?.length) return;
    onSound('click');
    const snippet = challenge.hintCodeLines.join('\n');
    const nextCode = code.trim() ? `${code.trimEnd()}\n${snippet}` : snippet;
    handleCodeChange(nextCode);
  }

  function handleFillAnswer() {
    onSound('click');
    handleCodeChange(challenge.solutionCode);
  }

  return (
    <div className="animate-cq-fade-up space-y-6">
      {/* Shared Top Mission Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            onSound('click');
            if (screen === 'intro') onBackToMap();
            else setScreen('intro');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{screen === 'intro' ? 'Back to Quest Map' : 'Back to Mission Overview'}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/35 bg-sky-500/12 px-2.5 py-1 font-semibold text-sky-200">
            <Landmark className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span>{ATM_MISSION_META.category}</span>
          </span>
          <span className="font-mono font-semibold tabular-nums text-violet-300">
            {earnedXp}/{ATM_MISSION_META.totalXp} XP
          </span>
          <span className="font-mono tabular-nums text-emerald-300">
            {completedCount}/{ATM_CHALLENGES.length} Done
          </span>
        </div>
      </div>

      {/* ================================================================= */}
      {/* SCREEN 1: MISSION INTRODUCTION                                    */}
      {/* ================================================================= */}
      {screen === 'intro' && (
        <div className="space-y-6">
          {/* Hero Story Card + Realistic ATM Visual */}
          <section className="relative overflow-hidden rounded-2xl border border-sky-400/35 bg-gradient-to-br from-[#132554] via-[#131C42] to-[#0B1229] p-6 shadow-[0_24px_60px_-24px_rgba(14,165,233,0.35)] sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-sky-500/15 blur-3xl"
            />

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-violet-400/45 bg-violet-500/20 px-2.5 py-1 font-bold uppercase tracking-wide text-violet-200">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Special Mission
                  </span>
                  <span className="rounded-md border border-sky-400/35 bg-sky-500/15 px-2.5 py-1 font-semibold text-sky-200">
                    {ATM_MISSION_META.bridgeLabel}
                  </span>
                  {missionState.missionCompleted && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/45 bg-emerald-500/20 px-2.5 py-1 font-semibold text-emerald-200">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Completed
                    </span>
                  )}
                </div>

                <h1 className="font-display text-balance text-3xl font-bold leading-tight text-white sm:text-4xl">
                  {ATM_MISSION_META.title}
                </h1>

                <div className="rounded-xl border border-sky-400/25 bg-[#0A1329]/75 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                    Mission Briefing
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    &ldquo;{ATM_MISSION_META.story}&rdquo;
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>Difficulty: <strong className="text-white">{ATM_MISSION_META.difficultyLabel}</strong></span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Trophy className="h-4 w-4 text-amber-300" aria-hidden="true" />
                    <span>Reward: <strong className="font-mono text-amber-300">+{ATM_MISSION_META.totalXp} XP</strong> &amp; ATM Master Badge</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    data-atm-start="true"
                    onClick={handleStartMission}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-300/60 bg-gradient-to-r from-sky-500 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(56,189,248,0.65)] transition-all hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>
                      {missionState.missionCompleted
                        ? 'Replay Challenges'
                        : completedCount > 0
                          ? 'Continue Mission'
                          : 'Start Mission'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {missionState.missionCompleted && (
                    <button
                      type="button"
                      onClick={() => {
                        onSound('click');
                        setScreen('certificate');
                      }}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-5 py-3.5 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25"
                    >
                      <Award className="h-4 w-4" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Educational ATM Hardware Mock Preview */}
              <div className="lg:col-span-5">
                <div className="mx-auto max-w-sm rounded-2xl border-2 border-sky-400/40 bg-gradient-to-b from-[#17264D] to-[#0B1224] p-4 shadow-[0_20px_50px_-15px_rgba(56,189,248,0.3)]">
                  <div className="flex items-center justify-between border-b border-sky-400/20 pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/20 text-sky-300">
                        <Landmark className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-display text-xs font-bold tracking-wide text-white">
                        CODEVERSE BANK · ATM
                      </span>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" aria-hidden="true" />
                  </div>

                  {/* Glowing ATM Screen */}
                  <div className="mt-3 rounded-xl border border-sky-400/35 bg-[#060C1A] p-4 font-mono text-xs shadow-inner">
                    <div className="flex items-center justify-between text-[10px] text-sky-300/80">
                      <span>TERM #0607</span>
                      <span>SINGLE-RUN C</span>
                    </div>
                    <p className="mt-2.5 text-sm font-bold text-emerald-300">
                      WELCOME, ASHISH
                    </p>
                    <p className="mt-1 text-slate-300">Starting Bal: ₹5000</p>
                    <div className="mt-3 space-y-1 border-t border-slate-700/80 pt-2.5 text-sky-200">
                      <p>1. Check Balance</p>
                      <p>2. Deposit Money</p>
                      <p>3. Withdraw Money</p>
                    </div>
                    <p className="mt-3 text-amber-300">ENTER PIN: ****_</p>
                  </div>

                  {/* Keypad & Card Slot accents */}
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="grid grid-cols-3 gap-1.5">
                      {['1', '2', '3', '4', '5', '6'].map((k) => (
                        <span
                          key={k}
                          className="flex h-6 w-8 items-center justify-center rounded border border-slate-500/30 bg-[#121D3A] font-mono text-[10px] font-semibold text-slate-300"
                        >
                          {k}
                        </span>
                      ))}
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 rounded-lg border border-violet-400/30 bg-violet-500/10 px-2.5 py-2 text-[10px] font-semibold text-violet-200">
                        <CreditCard className="h-3.5 w-3.5 shrink-0 text-violet-300" aria-hidden="true" />
                        <span>No Loops Needed</span>
                      </div>
                      <div className="h-2.5 rounded-full border border-emerald-400/40 bg-[#07161B]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Learning Objectives + Progress Strip */}
          <div className="grid gap-5 lg:grid-cols-12">
            <section className="rounded-2xl border border-indigo-300/20 bg-[#111C38] p-5 lg:col-span-5">
              <h2 className="font-display text-base font-bold text-white">
                Learning Objectives
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {ATM_MISSION_META.learningObjectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                    <span className="leading-snug">{obj}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-2 text-xs text-violet-200">
                Uses only <strong>Level 1–6</strong> concepts: variables, printf/scanf, operators, if-else, and switch-case.
              </p>
            </section>

            {/* 3 Progressive Challenges Overview */}
            <section className="rounded-2xl border border-indigo-300/20 bg-[#111C38] p-5 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-white">
                  1 Complete Program · 3 Steps
                </h2>
                <span className="font-mono text-xs tabular-nums text-emerald-300">
                  {progressPct}% Complete
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#091124]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="mt-4 space-y-3">
                {ATM_CHALLENGES.map((ch, idx) => {
                  const done = completedIds.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        onSound('click');
                        setActiveIndex(idx);
                        setRewardBanner(null);
                        setShowHint(false);
                        setScreen('lab');
                      }}
                      className={`group flex w-full items-center justify-between gap-4 rounded-xl border p-4 text-left transition-all hover:-translate-y-0.5 ${
                        done
                          ? 'border-emerald-400/40 bg-emerald-500/10 hover:bg-emerald-500/15'
                          : 'border-indigo-300/20 bg-[#0C152B] hover:border-sky-400/45'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                              ch.difficulty === 'Hard'
                                ? 'border border-rose-400/45 bg-rose-500/15 text-rose-200'
                                : ch.difficulty === 'Medium'
                                  ? 'border border-amber-400/45 bg-amber-500/15 text-amber-200'
                                  : 'border border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                            }`}
                          >
                            {ch.difficulty}
                          </span>
                          <span className="font-mono text-xs font-semibold tabular-nums text-sky-300">
                            +{ch.xp} XP
                          </span>
                        </div>
                        <p className="font-display mt-1 text-sm font-bold text-white sm:text-base">
                          {ch.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">{ch.summary}</p>
                      </div>

                      <div className="shrink-0">
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-label="Completed" />
                        ) : (
                          <ArrowRight
                            className="h-4 w-4 text-sky-300 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SCREEN 2: INTERACTIVE ATM CODING LAB                              */}
      {/* ================================================================= */}
      {screen === 'lab' && (
        <div className="space-y-5">
          {/* Challenge Tabs & Overall Progress */}
          <div className="rounded-2xl border border-indigo-300/20 bg-[#101A34] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="ATM mission challenges"
                className="flex flex-wrap gap-1.5 rounded-lg border border-slate-400/15 bg-[#090F20] p-1"
              >
                {ATM_CHALLENGES.map((item, idx) => {
                  const active = idx === activeIndex;
                  const done = completedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => handleSwitchChallenge(idx)}
                      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-gradient-to-r from-sky-500 to-violet-500 text-white'
                          : done
                            ? 'text-emerald-300 hover:bg-slate-800'
                            : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="font-mono">{item.number}.</span>
                      <span>{item.shortTitle}</span>
                      <span className="font-mono text-[10px] opacity-80">+{item.xp}</span>
                      {done && (
                        <CheckCircle2
                          className={`h-3.5 w-3.5 ${active ? 'text-white' : 'text-emerald-400'}`}
                          aria-label="Completed"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <div className="h-2 w-24 overflow-hidden rounded-full bg-[#090F20]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="font-mono text-xs tabular-nums text-slate-300">
                  {progressPct}%
                </span>
              </div>
            </div>
          </div>

          {/* Animated Success / Replay Reward Banner */}
          {rewardBanner && (
            <div
              role="status"
              aria-live="polite"
              className="animate-cq-pop flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-400/50 bg-gradient-to-r from-emerald-500/18 via-sky-500/12 to-violet-500/15 p-5 shadow-[0_14px_40px_-14px_rgba(16,185,129,0.45)]"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-300/50 bg-emerald-500/20 text-emerald-300">
                  {rewardBanner.missionDone ? (
                    <Trophy className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-white">
                      {rewardBanner.title}
                    </h3>
                    {rewardBanner.xp ? (
                      <span className="rounded-md bg-emerald-400/20 px-2 py-0.5 font-mono text-xs font-bold text-emerald-200">
                        +{rewardBanner.xp} XP Earned
                      </span>
                    ) : rewardBanner.isReplay ? (
                      <span className="rounded-md bg-slate-700/80 px-2 py-0.5 text-[11px] font-medium text-slate-200">
                        Already Claimed
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-200">{rewardBanner.subtitle}</p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2">
                {rewardBanner.missionDone || missionState.missionCompleted ? (
                  <button
                    type="button"
                    onClick={() => {
                      onSound('click');
                      setScreen('certificate');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-300"
                  >
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span>View Certificate</span>
                  </button>
                ) : activeIndex < ATM_CHALLENGES.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleSwitchChallenge(activeIndex + 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-300"
                  >
                    <span>Continue to Step {activeIndex + 2}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>
          )}

          {/* Challenge Instructions Card */}
          <div className="rounded-2xl border border-indigo-300/20 bg-[#111A33] p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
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
                  <span className="font-mono text-xs font-semibold tabular-nums text-sky-300">
                    Reward: +{challenge.xp} XP
                  </span>
                  {isCurrentSolved && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Completed (Replay ok)
                    </span>
                  )}
                </div>
                <h2 className="font-display mt-1.5 text-xl font-bold text-white">
                  {challenge.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {challenge.prompt}
                </p>

                <ul className="mt-3 grid gap-1.5 text-xs text-slate-300 sm:grid-cols-2">
                  {challenge.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <KeyRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-3 text-xs text-violet-200">
                  <strong className="text-violet-300">Tip:</strong> {challenge.starterTip}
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
                    : `Unlock Hint (${ATM_HINT_COST_COINS} coins)`}
                </span>
              </button>
            </div>

            {hintUnlocked && showHint && (
              <div className="mt-4 space-y-3 rounded-xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs text-amber-100">
                <p className="leading-relaxed">
                  <strong className="text-amber-300">Hint:</strong> {challenge.hint}
                </p>

                {challenge.hintCodeLines && challenge.hintCodeLines.length > 0 && (
                  <pre className="overflow-x-auto rounded-lg border border-amber-400/25 bg-[#080F20] px-3.5 py-2.5 font-mono text-xs leading-6 text-sky-200">
                    <code>{challenge.hintCodeLines.join('\n')}</code>
                  </pre>
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  {challenge.hintCodeLines && challenge.hintCodeLines.length > 0 && (
                    <button
                      type="button"
                      onClick={handleInsertHintLines}
                      className="rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25"
                    >
                      Insert 2 Lines
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleFillAnswer}
                    className="rounded-lg border border-amber-400/45 bg-amber-400/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/25"
                  >
                    Fill Answer
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Split Editor + Realistic ATM Console */}
          <div className="grid items-stretch gap-5 lg:grid-cols-12">
            {/* Code Editor */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-sky-400/25 bg-[#080D1A] lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/15 bg-[#121C36] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-sky-200">atm_simulator.c</span>
                  <span className="rounded border border-sky-400/30 bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-medium text-sky-300">
                    1 file · Step {challenge.number}/3
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Clear Code</span>
                  </button>
                  <button
                    type="button"
                    data-atm-run="true"
                    onClick={handleRun}
                    className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>Check Step {challenge.number}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-1">
                <div
                  aria-hidden="true"
                  className="select-none border-r border-slate-400/10 bg-[#0B1224] px-3 py-4 text-right font-mono text-xs leading-6 text-slate-600 tabular-nums"
                >
                  {Array.from({ length: lineCount }, (_, i) => (
                    <div key={i}>{i + 1}</div>
                  ))}
                </div>
                <label htmlFor="atm-c-editor" className="sr-only">
                  ATM Simulator C Code Editor
                </label>
                <textarea
                  id="atm-c-editor"
                  value={code}
                  placeholder={`Write your complete atm_simulator.c program here, step by step...\n\nYour code stays in this one editor as you move from Step 1 → Step 2 → Step 3.\nStuck? Click "Unlock Hint" above for guidance.`}
                  onChange={(e) => handleCodeChange(e.target.value)}
                  spellCheck={false}
                  className="min-h-[340px] w-full flex-1 resize-y bg-transparent p-4 font-mono text-sm leading-6 text-sky-200 placeholder:text-slate-500 focus:outline-none"
                />
              </div>

              <div className="border-t border-slate-400/15 bg-[#0C1428] px-4 py-2 text-[11px] text-slate-400">
                <strong className="text-sky-300">In-Browser C Simulator:</strong> Supports Level 1–6 C concepts (variables, printf/scanf, operators, if-else, switch, ternary). Not a full GCC compiler.
              </div>
            </div>

            {/* Realistic ATM Screen Console + Test Cases */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {/* ATM Terminal Output */}
              <div className="rounded-2xl border border-sky-400/35 bg-gradient-to-b from-[#132042] to-[#090F20] p-4 shadow-[0_12px_32px_-18px_rgba(56,189,248,0.45)]">
                <div className="flex items-center justify-between border-b border-sky-400/20 pb-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                    <Terminal className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    ATM Output Console
                  </span>
                  {result && (
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        result.success ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {result.success ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {result.passedCount}/{result.totalCount} Passed
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {result.passedCount}/{result.totalCount} Passed
                        </>
                      )}
                    </span>
                  )}
                </div>

                {/* Live ATM Screen */}
                <div className="mt-3 rounded-xl border border-sky-400/25 bg-[#050A15] p-3.5 font-mono text-xs">
                  <div className="flex items-center justify-between text-[10px] text-sky-400/80">
                    <span>CODEVERSE ATM</span>
                    <span>
                      Input: {activeTestDef ? activeTestDef.inputs.join(', ') : '—'}
                    </span>
                  </div>
                  <div className="mt-2 min-h-[68px] whitespace-pre-wrap text-sm leading-relaxed text-emerald-300">
                    {activeTestResult
                      ? activeTestResult.stdout || '(no output produced)'
                      : `Ready for your C program...\nClick "Check Step ${challenge.number}" to test Ashish’s ATM!`}
                  </div>
                </div>

                {result && (
                  <div className="mt-3 space-y-1.5">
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

              {/* Test Cases List */}
              <div className="flex-1 rounded-2xl border border-indigo-300/20 bg-[#111A33] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wide text-slate-200">
                    ATM Test Cases ({challenge.testCases.length})
                  </h3>
                  <span className="text-[11px] text-slate-400">Click to inspect</span>
                </div>

                <ul className="mt-3 max-h-[260px] space-y-2 overflow-y-auto pr-1">
                  {challenge.testCases.map((tc) => {
                    const tcRes = result?.testResults.find((r) => r.id === tc.id);
                    const isSelected = activeTestId === tc.id;
                    return (
                      <li key={tc.id}>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedTestIds((prev) => ({
                              ...prev,
                              [challenge.id]: tc.id,
                            }))
                          }
                          className={`w-full rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                            isSelected
                              ? 'border-sky-400/60 bg-sky-500/12'
                              : tcRes
                                ? tcRes.passed
                                  ? 'border-emerald-400/30 bg-emerald-500/8'
                                  : 'border-rose-400/30 bg-rose-500/8'
                                : 'border-slate-400/15 bg-[#0B1326] hover:border-slate-400/35'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-white">{tc.label}</span>
                            {tcRes ? (
                              tcRes.passed ? (
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-300">
                                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  PASS
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-rose-300">
                                  <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                  FAIL
                                </span>
                              )
                            ) : (
                              <span className="font-mono text-[10px] text-slate-400">
                                in: [{tc.inputs.join(', ')}]
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {tcRes && !tcRes.passed && tcRes.reason
                              ? tcRes.reason
                              : tc.expectedDescription}
                          </p>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SCREEN 3: MISSION COMPLETION CERTIFICATE                          */}
      {/* ================================================================= */}
      {screen === 'certificate' && (
        <section className="animate-cq-pop mx-auto max-w-3xl overflow-hidden rounded-3xl border-2 border-sky-400/50 bg-gradient-to-br from-[#13265A] via-[#131C40] to-[#0B1228] p-7 text-center shadow-[0_28px_80px_-20px_rgba(56,189,248,0.45)] sm:p-10">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-emerald-300/60 bg-gradient-to-br from-sky-500/25 via-violet-500/25 to-emerald-500/25 text-emerald-300 shadow-[0_0_40px_rgba(52,211,153,0.4)]">
            <Award className="h-11 w-11" aria-hidden="true" />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
            CodeVerse Special Mission Certificate
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
            {ATM_MISSION_META.badgeTitle}
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            Proudly awarded to
          </p>
          <p className="font-display mt-1 text-2xl font-bold text-amber-300">
            {playerName}
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
            for successfully building <strong className="text-white">{ATM_MISSION_META.title}</strong> in C using variables, scanf(), arithmetic operators, conditional branching, and smart banking validations — helping Ashish withdraw cash safely!
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
            {ATM_CHALLENGES.map((ch) => (
              <div
                key={ch.id}
                className="rounded-xl border border-emerald-400/35 bg-[#0A1328]/80 p-3.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-emerald-300">+{ch.xp} XP</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                </div>
                <p className="mt-1 text-sm font-bold text-white">{ch.shortTitle}</p>
                <p className="text-[11px] text-slate-400">{ch.difficulty} Challenge</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-300">
            <span className="font-mono font-bold text-violet-300">
              Total Reward: +{ATM_MISSION_META.totalXp} XP
            </span>
            <span className="text-slate-600">·</span>
            <span className="font-mono font-bold text-amber-300">
              {ATM_MISSION_META.bonusCoinsLabel}
            </span>
            {missionState.completedAt && (
              <>
                <span className="text-slate-600">·</span>
                <span>Completed {missionState.completedAt}</span>
              </>
            )}
          </div>

          <div className="mt-6 rounded-xl border border-violet-400/30 bg-violet-500/10 p-4 text-xs leading-relaxed text-violet-100">
            <strong className="text-violet-300">What&rsquo;s Next?</strong> {ATM_MISSION_META.level7Teaser}
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleStartMission}
              className="rounded-xl border border-sky-400/40 bg-[#0D1834] px-5 py-3 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-500/15"
            >
              Replay Challenges
            </button>
            <button
              type="button"
              onClick={onViewAchievements}
              className="rounded-xl border border-violet-400/40 bg-violet-500/20 px-5 py-3 text-sm font-semibold text-violet-100 transition-colors hover:bg-violet-500/30"
            >
              View Achievements
            </button>
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5"
            >
              <span>Back to Level Map</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
