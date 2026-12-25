import { useState } from 'react';
import {
  Award,
  Bug,
  CheckCircle2,
  Coins,
  Heart,
  Lightbulb,
  RotateCcw,
  SearchCode,
  Shield,
  Swords,
  Terminal,
} from 'lucide-react';
import {
  EXTRA_HEART_COST_COINS,
  HINT_COST_COINS,
  computeBossRewardXp,
} from '../../game/questLogic';
import type { BossQuestion } from '../../types/quest';

interface Stage5BossProps {
  levelNumber: number;
  bossName: string;
  bossCodeTag: string;
  bossIntro: string;
  badgeName: string;
  questions: BossQuestion[];
  coins: number;
  bossDefeatedBefore: boolean;
  onBossVictory: (heartsLeft: number) => void;
  onSpendCoins: (cost: number, reason: string) => boolean;
  onBackToMap: () => void;
  onSound: (kind: 'hit' | 'wrong' | 'victory') => void;
}

const MAX_HEARTS = 3;

function getRoundIcon(index: number) {
  if (index === 0) return Terminal;
  if (index === 1) return Bug;
  if (index === 2) return SearchCode;
  return Shield;
}

export function Stage5Boss({
  levelNumber,
  bossName,
  bossCodeTag,
  bossIntro,
  badgeName,
  questions,
  coins,
  bossDefeatedBefore,
  onBossVictory,
  onSpendCoins,
  onBackToMap,
  onSound,
}: Stage5BossProps) {
  const BOSS_MAX_HP = questions.length;
  const TOTAL_BOSS_XP = computeBossRewardXp(questions);

  const [phaseIdx, setPhaseIdx] = useState(0);
  const [bossHp, setBossHp] = useState(BOSS_MAX_HP);
  const [playerHearts, setPlayerHearts] = useState(MAX_HEARTS);
  const [earnedXp, setEarnedXp] = useState(0);
  const [clearedRounds, setClearedRounds] = useState<number[]>([]);
  const [wrongIndices, setWrongIndices] = useState<number[]>([]);
  const [solvedCurrent, setSolvedCurrent] = useState(false);
  const [unlockedHints, setUnlockedHints] = useState<string[]>([]);
  const [battleLog, setBattleLog] = useState<string>(bossIntro);
  const [bossShake, setBossShake] = useState(false);
  const [playerShake, setPlayerShake] = useState(false);
  const [outcome, setOutcome] = useState<'playing' | 'victory' | 'defeat'>('playing');
  const [rewardClaimedThisRun, setRewardClaimedThisRun] = useState(false);

  const question = questions[phaseIdx];
  const RoundIcon = getRoundIcon(phaseIdx);
  const roundHintUnlocked = unlockedHints.includes(question.id);
  const canAffordHint = coins >= HINT_COST_COINS;
  const canAffordHeart = coins >= EXTRA_HEART_COST_COINS;

  function handleUnlockRoundHint() {
    if (roundHintUnlocked) return;
    if (onSpendCoins(HINT_COST_COINS, `Hint for ${question.roundLabel}`)) {
      setUnlockedHints((prev) => [...prev, question.id]);
    }
  }

  function handleBuyExtraHeart(revive = false) {
    if (playerHearts >= MAX_HEARTS) return;
    if (onSpendCoins(EXTRA_HEART_COST_COINS, revive ? 'Extra Heart & Revive' : '+1 Extra Heart')) {
      setPlayerHearts((prev) => Math.min(MAX_HEARTS, prev + 1));
      if (revive) {
        setOutcome('playing');
        setBattleLog(`Extra heart restored! Continue the battle and shatter ${bossName}.`);
      }
    }
  }

  function handleStrike(optionIndex: number) {
    if (solvedCurrent || wrongIndices.includes(optionIndex) || outcome !== 'playing') return;

    const hit = optionIndex === question.correctIndex;
    if (hit) {
      const nextBossHp = Math.max(0, bossHp - 1);
      setSolvedCurrent(true);
      setBossHp(nextBossHp);
      setEarnedXp((prev) => prev + question.xp);
      setClearedRounds((prev) => (prev.includes(phaseIdx) ? prev : [...prev, phaseIdx]));
      setBossShake(true);
      setBattleLog(question.hitLine);
      window.setTimeout(() => setBossShake(false), 360);

      if (nextBossHp === 0) {
        const isFirstWin = !bossDefeatedBefore;
        onSound('victory');
        window.setTimeout(() => {
          setRewardClaimedThisRun(isFirstWin);
          setOutcome('victory');
          onBossVictory(playerHearts);
        }, 550);
      } else {
        onSound('hit');
      }
    } else {
      const nextHearts = Math.max(0, playerHearts - 1);
      setWrongIndices((prev) => [...prev, optionIndex]);
      setPlayerHearts(nextHearts);
      setPlayerShake(true);
      setBattleLog(question.missLine);
      window.setTimeout(() => setPlayerShake(false), 360);
      onSound('wrong');

      if (nextHearts === 0) {
        window.setTimeout(() => {
          setOutcome('defeat');
        }, 550);
      }
    }
  }

  function handleNextRound() {
    if (phaseIdx + 1 < questions.length) {
      setPhaseIdx((prev) => prev + 1);
      setWrongIndices([]);
      setSolvedCurrent(false);
    }
  }

  function handleRestart() {
    setPhaseIdx(0);
    setBossHp(BOSS_MAX_HP);
    setPlayerHearts(MAX_HEARTS);
    setEarnedXp(0);
    setClearedRounds([]);
    setWrongIndices([]);
    setSolvedCurrent(false);
    setRewardClaimedThisRun(false);
    setOutcome('playing');
    const roundNames = questions.map((q) => q.challengeTitle).join(', ');
    setBattleLog(
      `New battle started! Clear all ${BOSS_MAX_HP} rounds (${roundNames}) to earn ${TOTAL_BOSS_XP} XP.`
    );
  }

  const accentHex =
    levelNumber === 6
      ? '#F43F5E'
      : levelNumber === 5
        ? '#10B981'
        : levelNumber === 4
          ? '#22D3EE'
          : levelNumber === 2
            ? '#A78BFA'
            : '#F59E0B';
  const accentTextHex =
    levelNumber === 6
      ? '#FDA4AF'
      : levelNumber === 5
        ? '#6EE7B7'
        : levelNumber === 4
          ? '#67E8F9'
          : levelNumber === 2
            ? '#C4B5FD'
            : '#38BDF8';
  const accentHpClass =
    levelNumber === 6
      ? 'bg-rose-400'
      : levelNumber === 5
        ? 'bg-emerald-400'
        : levelNumber === 4
          ? 'bg-cyan-400'
          : levelNumber === 2
            ? 'bg-violet-400'
            : 'bg-amber-400';

  if (outcome === 'victory') {
    return (
      <div className="animate-cq-pop mx-auto max-w-2xl rounded-xl border border-emerald-400/40 bg-[#121A30] p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300">
          <Award className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="mt-4 text-xs font-medium text-emerald-300">
          Boss Defeated · Level {levelNumber} Complete
        </p>
        <h2 className="font-display mt-2 text-3xl font-bold text-white">
          Victory! {bossName} Defeated
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300">
          You cleared all {BOSS_MAX_HP} boss rounds —{' '}
          {questions.map((q) => q.challengeTitle).join(', ')}.
        </p>

        {/* Round-by-Round Reward Breakdown */}
        <div className="mt-6 overflow-hidden rounded-lg border border-slate-400/15 bg-[#0D1426] text-left">
          {questions.map((round) => (
            <div
              key={round.id}
              className="flex items-center justify-between border-b border-slate-400/10 px-4 py-2.5 text-xs last:border-b-0"
            >
              <span className="inline-flex items-center gap-2 font-medium text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>
                  {round.roundLabel}: {round.challengeTitle}
                </span>
              </span>
              <span className="font-mono font-semibold tabular-nums text-amber-300">
                +{round.xp} XP
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-3 divide-x divide-slate-400/15 rounded-lg border border-slate-400/15 bg-[#0D1426] py-3">
          <div>
            <p className="text-[11px] text-slate-400">Total Reward</p>
            <p className="font-mono mt-0.5 text-base font-bold tabular-nums text-amber-300">
              {rewardClaimedThisRun ? `+${TOTAL_BOSS_XP} XP` : 'Cleared'}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Hearts Left</p>
            <p className="font-mono mt-0.5 text-base font-bold tabular-nums text-rose-300">
              {playerHearts}/{MAX_HEARTS}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Badge</p>
            <p className="mt-0.5 text-xs font-semibold text-emerald-300">
              {badgeName}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-400/20 bg-slate-800/70 px-5 py-2.5 text-sm font-medium text-slate-100 transition-colors hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Fight Again</span>
          </button>
          <button
            type="button"
            onClick={onBackToMap}
            className="rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            Back to Quest Map
          </button>
        </div>
      </div>
    );
  }

  if (outcome === 'defeat') {
    return (
      <div className="animate-cq-pop mx-auto max-w-xl rounded-xl border border-rose-400/40 bg-[#121A30] p-8 text-center">
        <p className="text-xs font-medium text-rose-300">Shield Broken</p>
        <h2 className="font-display mt-2 text-2xl font-bold text-white">
          {bossName} won!
        </h2>
        <p className="mt-3 text-sm text-slate-300">
          The boss only had <strong className="font-mono text-white">{bossHp} HP</strong> left. Review the hints and strike again!
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {canAffordHeart && (
            <button
              type="button"
              onClick={() => handleBuyExtraHeart(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-rose-400/50 bg-rose-500/20 px-5 py-2.5 text-sm font-semibold text-rose-100 transition-colors hover:bg-rose-500/30"
            >
              <Heart className="h-4 w-4 fill-rose-400 text-rose-400" aria-hidden="true" />
              <span>Revive +1 Heart ({EXTRA_HEART_COST_COINS} coins)</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-cq-fade-up space-y-5">
      {/* Round Battle Flow Strip */}
      <div
        aria-label="Boss challenge rounds"
        className={`grid gap-2.5 ${
          questions.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
        }`}
      >
        {questions.map((round, idx) => {
          const Icon = getRoundIcon(idx);
          const cleared = clearedRounds.includes(idx);
          const active = idx === phaseIdx;
          return (
            <div
              key={round.id}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 transition-colors ${
                cleared
                  ? 'border-emerald-400/45 bg-emerald-500/12'
                  : active
                    ? 'border-amber-400/60 bg-amber-500/12'
                    : 'border-slate-400/15 bg-[#0D1426] opacity-75'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    cleared
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : active
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {cleared ? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-slate-400">
                    {round.roundLabel}
                  </p>
                  <p className="truncate text-xs font-bold text-white">
                    {round.challengeTitle}
                  </p>
                </div>
              </div>
              <span
                className={`shrink-0 font-mono text-xs font-bold tabular-nums ${
                  cleared ? 'text-emerald-300' : active ? 'text-amber-300' : 'text-slate-400'
                }`}
              >
                {round.xp} XP
              </span>
            </div>
          );
        })}
      </div>

      {/* Boss Arena Stage */}
      <div
        className={`rounded-xl border border-slate-400/15 bg-[#121A30] p-5 sm:p-6 ${
          playerShake ? 'animate-cq-hit-shake border-rose-400/60' : ''
        }`}
      >
        <div className="grid items-center gap-6 md:grid-cols-12">
          {/* Boss SVG Avatar */}
          <div className="flex flex-col items-center md:col-span-4">
            <svg
              viewBox="0 0 180 150"
              className={`w-40 ${bossShake ? 'animate-cq-hit-shake' : 'animate-cq-float-slow'}`}
              role="img"
              aria-label={`${bossName} Boss Guardian`}
            >
              <defs>
                <radialGradient id={`bossGlow-${levelNumber}`} cx="50%" cy="50%" r="50%">
                  <stop
                    offset="0%"
                    stopColor={bossShake ? '#F43F5E' : accentHex}
                    stopOpacity="0.34"
                  />
                  <stop offset="100%" stopColor="#0B1020" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="90" cy="76" r="68" fill={`url(#bossGlow-${levelNumber})`} />
              <ellipse
                cx="90"
                cy="78"
                rx="64"
                ry="22"
                fill="none"
                stroke="#334155"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <polygon
                points="90,18 134,44 134,102 90,128 46,102 46,44"
                fill={bossShake ? '#4C1D24' : '#18223D'}
                stroke={bossShake ? '#FB7185' : accentHex}
                strokeWidth="2.5"
              />
              <rect
                x="64"
                y="54"
                width="52"
                height="24"
                rx="6"
                fill="#0B1020"
                stroke={accentTextHex}
                strokeWidth="1.5"
              />
              <text
                x="90"
                y="70"
                textAnchor="middle"
                fill={bossShake ? '#FB7185' : accentTextHex}
                fontFamily="JetBrains Mono, monospace"
                fontSize="11"
                fontWeight="700"
              >
                {bossCodeTag}
              </text>
              <polygon
                points="90,86 102,98 90,110 78,98"
                fill={bossHp <= 1 ? '#F43F5E' : accentHex}
              />
            </svg>
          </div>

          {/* Battle HUD */}
          <div className="space-y-4 md:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-amber-300">
                  {question.roundLabel} of {BOSS_MAX_HP} · {question.challengeTitle}
                </p>
                <h2 className="font-display text-2xl font-bold text-white">
                  {bossName}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-amber-300">
                  {earnedXp}/{TOTAL_BOSS_XP} XP
                </span>
                <div className="flex items-center gap-1" aria-label={`Player hearts: ${playerHearts} of ${MAX_HEARTS}`}>
                  <Shield className="mr-0.5 h-4 w-4 text-sky-300" aria-hidden="true" />
                  {Array.from({ length: MAX_HEARTS }, (_, i) => (
                    <Heart
                      key={i}
                      className={`h-5 w-5 ${
                        i < playerHearts
                          ? 'fill-rose-500 text-rose-500'
                          : 'fill-transparent text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                {playerHearts < MAX_HEARTS && (
                  <button
                    type="button"
                    disabled={!canAffordHeart}
                    onClick={() => handleBuyExtraHeart(false)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      canAffordHeart
                        ? 'border-rose-400/45 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                        : 'cursor-not-allowed border-slate-500/25 bg-slate-900/60 text-slate-500'
                    }`}
                  >
                    <Coins className="h-3 w-3 text-amber-400" aria-hidden="true" />
                    <span>+1 Heart ({EXTRA_HEART_COST_COINS})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Segmented Boss HP Bar */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                  <Swords className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                  Boss Shield HP
                </span>
                <span className="font-mono font-semibold tabular-nums text-amber-300">
                  {bossHp}/{BOSS_MAX_HP}
                </span>
              </div>
              <div
                className={`grid gap-2 ${
                  questions.length === 4 ? 'grid-cols-4' : 'grid-cols-3'
                }`}
              >
                {Array.from({ length: BOSS_MAX_HP }, (_, i) => (
                  <div
                    key={i}
                    className={`h-3 rounded-sm transition-colors duration-200 ${
                      i < bossHp ? accentHpClass : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>
            </div>

            <p className="rounded-lg border border-slate-400/15 bg-[#0D1426] px-4 py-2.5 text-xs leading-relaxed text-slate-200">
              {battleLog}
            </p>
          </div>
        </div>
      </div>

      {/* Round Challenge Panel */}
      <div className="rounded-xl border border-slate-400/15 bg-[#121A30] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-300">
              <RoundIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {question.roundLabel}: {question.challengeTitle}
              </span>
            </span>
            {question.difficulty && (
              <span
                className={`rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                  question.difficulty === 'Hard'
                    ? 'border-rose-400/45 bg-rose-500/15 text-rose-200'
                    : question.difficulty === 'Medium'
                      ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                      : 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                }`}
              >
                {question.difficulty}
              </span>
            )}
          </div>
          <span className="font-mono text-xs font-bold tabular-nums text-amber-300">
            Reward: +{question.xp} XP
          </span>
        </div>

        <h3 className="font-display mt-2.5 text-lg font-bold leading-snug text-white sm:text-xl">
          {question.prompt}
        </h3>

        {question.clue && (
          <div className="mt-3">
            {roundHintUnlocked ? (
              <p className="inline-flex items-center gap-2 rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-100">
                <Lightbulb className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                <span>Hint: {question.clue}</span>
              </p>
            ) : (
              <button
                type="button"
                disabled={!canAffordHint}
                onClick={handleUnlockRoundHint}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  canAffordHint
                    ? 'border-amber-400/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20'
                    : 'cursor-not-allowed border-slate-500/25 bg-slate-900/60 text-slate-500'
                }`}
              >
                <Coins className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>
                  {canAffordHint
                    ? `Unlock Hint (${HINT_COST_COINS} coins)`
                    : `Hint needs ${HINT_COST_COINS} coins`}
                </span>
              </button>
            )}
          </div>
        )}

        {question.codeLines ? (
          <div className="mt-4 overflow-x-auto rounded-lg border border-slate-400/15 bg-[#090D1B] p-3 font-mono text-sm">
            {question.codeLines.map((line, i) => {
              const lineNo = i + 1;
              const isRevealedBug =
                solvedCurrent && question.buggyLineNumber === lineNo;
              return (
                <div
                  key={lineNo}
                  className={`flex gap-4 rounded px-2 py-0.5 ${
                    isRevealedBug
                      ? 'bg-rose-500/15 text-rose-200'
                      : 'text-sky-200'
                  }`}
                >
                  <span className="w-5 shrink-0 select-none text-right text-slate-500">
                    {lineNo}
                  </span>
                  <span className="whitespace-pre">{line || ' '}</span>
                </div>
              );
            })}
          </div>
        ) : (
          question.codeSnippet && (
            <pre className="mt-4 overflow-x-auto rounded-lg border border-slate-400/15 bg-[#090D1B] p-4 font-mono text-sm text-sky-200">
              {question.codeSnippet}
            </pre>
          )
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {question.options.map((option, idx) => {
            const isWrongTried = wrongIndices.includes(idx);
            const isRight = idx === question.correctIndex;
            let cls =
              'border-slate-400/20 bg-[#0D1426] text-slate-100 hover:border-amber-400/60 hover:bg-[#16213D]';
            if (solvedCurrent) {
              if (isRight) cls = 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100';
              else cls = 'border-slate-400/10 bg-[#0D1426] text-slate-500';
            } else if (isWrongTried) {
              cls = 'cursor-not-allowed border-rose-400/50 bg-rose-500/12 text-rose-200/80';
            }

            return (
              <button
                key={option}
                type="button"
                disabled={solvedCurrent || isWrongTried}
                onClick={() => handleStrike(idx)}
                className={`rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${cls}`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {solvedCurrent && bossHp > 0 && playerHearts > 0 && (
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={handleNextRound}
              className="rounded-lg bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              Next Round: {questions[phaseIdx + 1]?.challengeTitle}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
