import type {
  LevelProgressState,
  PlayerProgress,
  SpecialMissionProgress,
  StageId,
} from '../types/quest';

export const STORAGE_KEY = 'c_quest_progress_v1';

export const DEFAULT_LEVEL_STATE: LevelProgressState = {
  completedStages: [],
  currentStage: 1,
  videoWatched: false,
  videoMaxWatchedSec: 0,
  quizBestScore: 0,
  solvedChallenges: [],
  timelinePuzzleSolved: false,
  codePuzzleSolved: false,
  bossDefeated: false,
  bossBestHeartsLeft: 0,
};

export const DEFAULT_PROGRESS: PlayerProgress = {
  xp: 0,
  streak: 0,
  bestBossHpLeft: null,
  level1CompletedStages: [],
  currentStage: 1,
  videoWatched: false,
  videoMaxWatchedSec: 0,
  quizBestScore: 0,
  solvedChallenges: [],
  timelinePuzzleSolved: false,
  codePuzzleSolved: false,
  bossDefeated: false,
  bossBestHeartsLeft: 0,
  unlockedBadges: [],
  muted: false,
  playerName: 'C Explorer',
  coinsSpent: 0,
  level2: { ...DEFAULT_LEVEL_STATE },
  level3: { ...DEFAULT_LEVEL_STATE },
  level4: { ...DEFAULT_LEVEL_STATE },
  level5: { ...DEFAULT_LEVEL_STATE },
  level6: { ...DEFAULT_LEVEL_STATE },
  level7: { ...DEFAULT_LEVEL_STATE },
  atmMission: {
    completedChallenges: [],
    missionCompleted: false,
    unlockedHints: [],
    draftCode: '',
  },
};

export const DEFAULT_ATM_MISSION_STATE: SpecialMissionProgress = {
  completedChallenges: [],
  missionCompleted: false,
  unlockedHints: [],
  draftCode: '',
};

export function getAtmMissionState(progress: PlayerProgress): SpecialMissionProgress {
  const raw = progress.atmMission;
  if (!raw) return { ...DEFAULT_ATM_MISSION_STATE };
  return {
    completedChallenges: Array.isArray(raw.completedChallenges) ? raw.completedChallenges : [],
    missionCompleted: Boolean(raw.missionCompleted),
    unlockedHints: Array.isArray(raw.unlockedHints) ? raw.unlockedHints : [],
    completedAt: typeof raw.completedAt === 'string' ? raw.completedAt : undefined,
    draftCode: typeof raw.draftCode === 'string' ? raw.draftCode : '',
  };
}

function sanitizeLevelState(raw: LevelProgressState | undefined): LevelProgressState {
  if (!raw) return { ...DEFAULT_LEVEL_STATE };
  return {
    ...DEFAULT_LEVEL_STATE,
    ...raw,
    completedStages: Array.isArray(raw.completedStages)
      ? raw.completedStages.filter((n): n is StageId => n >= 1 && n <= 5)
      : [],
    solvedChallenges: Array.isArray(raw.solvedChallenges) ? raw.solvedChallenges : [],
    videoMaxWatchedSec:
      Number.isFinite(raw.videoMaxWatchedSec) && raw.videoMaxWatchedSec > 0
        ? raw.videoMaxWatchedSec
        : 0,
  };
}

export function getLevel2State(progress: PlayerProgress): LevelProgressState {
  return sanitizeLevelState(progress.level2);
}

export function getLevel3State(progress: PlayerProgress): LevelProgressState {
  return sanitizeLevelState(progress.level3);
}

export function getLevel4State(progress: PlayerProgress): LevelProgressState {
  return sanitizeLevelState(progress.level4);
}

export function getLevel5State(progress: PlayerProgress): LevelProgressState {
  return sanitizeLevelState(progress.level5);
}

export function getLevel6State(progress: PlayerProgress): LevelProgressState {
  return sanitizeLevelState(progress.level6);
}

export function getLevel7State(progress: PlayerProgress): LevelProgressState {
  return sanitizeLevelState(progress.level7);
}

export function markLevel2StageCompleted(
  progress: PlayerProgress,
  stage: StageId,
  xpReward: number,
  badgeId?: string,
  patch?: Partial<LevelProgressState>
): PlayerProgress {
  const l2 = getLevel2State(progress);
  const alreadyDone = l2.completedStages.includes(stage);
  const completedStages = alreadyDone
    ? l2.completedStages
    : [...l2.completedStages, stage].sort((a, b) => a - b);

  const unlockedBadges =
    badgeId && !progress.unlockedBadges.includes(badgeId)
      ? [...progress.unlockedBadges, badgeId]
      : progress.unlockedBadges;

  return {
    ...progress,
    xp: alreadyDone ? progress.xp : progress.xp + xpReward,
    streak: alreadyDone ? progress.streak : progress.streak + 1,
    unlockedBadges,
    level2: {
      ...l2,
      ...patch,
      completedStages,
    },
  };
}

export function markLevel3StageCompleted(
  progress: PlayerProgress,
  stage: StageId,
  xpReward: number,
  badgeId?: string,
  patch?: Partial<LevelProgressState>
): PlayerProgress {
  const l3 = getLevel3State(progress);
  const alreadyDone = l3.completedStages.includes(stage);
  const completedStages = alreadyDone
    ? l3.completedStages
    : [...l3.completedStages, stage].sort((a, b) => a - b);

  const unlockedBadges =
    badgeId && !progress.unlockedBadges.includes(badgeId)
      ? [...progress.unlockedBadges, badgeId]
      : progress.unlockedBadges;

  return {
    ...progress,
    xp: alreadyDone ? progress.xp : progress.xp + xpReward,
    streak: alreadyDone ? progress.streak : progress.streak + 1,
    unlockedBadges,
    level3: {
      ...l3,
      ...patch,
      completedStages,
    },
  };
}

export function markLevel4StageCompleted(
  progress: PlayerProgress,
  stage: StageId,
  xpReward: number,
  badgeId?: string,
  patch?: Partial<LevelProgressState>
): PlayerProgress {
  const l4 = getLevel4State(progress);
  const alreadyDone = l4.completedStages.includes(stage);
  const completedStages = alreadyDone
    ? l4.completedStages
    : [...l4.completedStages, stage].sort((a, b) => a - b);

  const unlockedBadges =
    badgeId && !progress.unlockedBadges.includes(badgeId)
      ? [...progress.unlockedBadges, badgeId]
      : progress.unlockedBadges;

  return {
    ...progress,
    xp: alreadyDone ? progress.xp : progress.xp + xpReward,
    streak: alreadyDone ? progress.streak : progress.streak + 1,
    unlockedBadges,
    level4: {
      ...l4,
      ...patch,
      completedStages,
    },
  };
}

export function markLevel5StageCompleted(
  progress: PlayerProgress,
  stage: StageId,
  xpReward: number,
  badgeId?: string,
  patch?: Partial<LevelProgressState>
): PlayerProgress {
  const l5 = getLevel5State(progress);
  const alreadyDone = l5.completedStages.includes(stage);
  const completedStages = alreadyDone
    ? l5.completedStages
    : [...l5.completedStages, stage].sort((a, b) => a - b);

  const unlockedBadges =
    badgeId && !progress.unlockedBadges.includes(badgeId)
      ? [...progress.unlockedBadges, badgeId]
      : progress.unlockedBadges;

  return {
    ...progress,
    xp: alreadyDone ? progress.xp : progress.xp + xpReward,
    streak: alreadyDone ? progress.streak : progress.streak + 1,
    unlockedBadges,
    level5: {
      ...l5,
      ...patch,
      completedStages,
    },
  };
}

export function markLevel6StageCompleted(
  progress: PlayerProgress,
  stage: StageId,
  xpReward: number,
  badgeId?: string,
  patch?: Partial<LevelProgressState>
): PlayerProgress {
  const l6 = getLevel6State(progress);
  const alreadyDone = l6.completedStages.includes(stage);
  const completedStages = alreadyDone
    ? l6.completedStages
    : [...l6.completedStages, stage].sort((a, b) => a - b);

  const unlockedBadges =
    badgeId && !progress.unlockedBadges.includes(badgeId)
      ? [...progress.unlockedBadges, badgeId]
      : progress.unlockedBadges;

  return {
    ...progress,
    xp: alreadyDone ? progress.xp : progress.xp + xpReward,
    streak: alreadyDone ? progress.streak : progress.streak + 1,
    unlockedBadges,
    level6: {
      ...l6,
      ...patch,
      completedStages,
    },
  };
}

export function markLevel7StageCompleted(
  progress: PlayerProgress,
  stage: StageId,
  xpReward: number,
  badgeId?: string,
  patch?: Partial<LevelProgressState>
): PlayerProgress {
  const l7 = getLevel7State(progress);
  const alreadyDone = l7.completedStages.includes(stage);
  const completedStages = alreadyDone
    ? l7.completedStages
    : [...l7.completedStages, stage].sort((a, b) => a - b);

  const unlockedBadges =
    badgeId && !progress.unlockedBadges.includes(badgeId)
      ? [...progress.unlockedBadges, badgeId]
      : progress.unlockedBadges;

  return {
    ...progress,
    xp: alreadyDone ? progress.xp : progress.xp + xpReward,
    streak: alreadyDone ? progress.streak : progress.streak + 1,
    unlockedBadges,
    level7: {
      ...l7,
      ...patch,
      completedStages,
    },
  };
}

export const HINT_COST_COINS = 150;
export const EXTRA_HEART_COST_COINS = 100;

export interface RankTier {
  title: string;
  minXp: number;
  maxXp: number | null;
  rangeLabel: string;
}

export const RANK_TIERS: RankTier[] = [
  { title: 'Beginner', minXp: 0, maxXp: 2000, rangeLabel: '0–2000 XP' },
  { title: 'Code Explorer', minXp: 2000, maxXp: 3000, rangeLabel: '2000–3000 XP' },
  { title: 'Logic Warrior', minXp: 3000, maxXp: 4500, rangeLabel: '3000–4500 XP' },
  { title: 'C Champion', minXp: 4500, maxXp: 5500, rangeLabel: '4500–5500 XP' },
  { title: 'Code Master', minXp: 5500, maxXp: 6500, rangeLabel: '5500–6500 XP' },
  { title: 'C Legend', minXp: 8000, maxXp: null, rangeLabel: '8000+ XP' },
];

export function getEarnedCoins(progress: PlayerProgress): number {
  return Math.floor(progress.xp / 2) + progress.unlockedBadges.length * 25;
}

export function getPlayerCoins(progress: PlayerProgress): number {
  const spent =
    typeof progress.coinsSpent === 'number' && Number.isFinite(progress.coinsSpent)
      ? Math.max(0, Math.floor(progress.coinsSpent))
      : 0;
  return Math.max(0, getEarnedCoins(progress) - spent);
}

export function canAffordCoins(progress: PlayerProgress, cost: number): boolean {
  return getPlayerCoins(progress) >= cost;
}

export function spendCoins(progress: PlayerProgress, cost: number): PlayerProgress {
  if (!Number.isFinite(cost) || cost <= 0 || !canAffordCoins(progress, cost)) {
    return progress;
  }
  const currentSpent =
    typeof progress.coinsSpent === 'number' && Number.isFinite(progress.coinsSpent)
      ? Math.max(0, Math.floor(progress.coinsSpent))
      : 0;
  return {
    ...progress,
    coinsSpent: currentSpent + Math.floor(cost),
  };
}

export function isStageUnlocked(stage: StageId, completedStages: StageId[]): boolean {
  if (stage === 1) return true;
  return completedStages.includes((stage - 1) as StageId);
}

export function isLevel1Completed(progress: PlayerProgress): boolean {
  return Boolean(progress.bossDefeated || progress.level1CompletedStages.includes(5));
}

export function isLevel2Unlocked(progress: PlayerProgress): boolean {
  return isLevel1Completed(progress);
}

export function isLevel2Completed(progress: PlayerProgress): boolean {
  const l2 = getLevel2State(progress);
  return Boolean(l2.bossDefeated || l2.completedStages.includes(5));
}

export function isLevel3Unlocked(progress: PlayerProgress): boolean {
  return isLevel1Completed(progress) && isLevel2Completed(progress);
}

export function isLevel3Completed(progress: PlayerProgress): boolean {
  const l3 = getLevel3State(progress);
  return Boolean(l3.bossDefeated || l3.completedStages.includes(5));
}

export function isLevel4Unlocked(progress: PlayerProgress): boolean {
  return isLevel1Completed(progress) && isLevel2Completed(progress) && isLevel3Completed(progress);
}

export function isLevel4Completed(progress: PlayerProgress): boolean {
  const l4 = getLevel4State(progress);
  return Boolean(l4.bossDefeated || l4.completedStages.includes(5));
}

export function isLevel5Unlocked(progress: PlayerProgress): boolean {
  return (
    isLevel1Completed(progress) &&
    isLevel2Completed(progress) &&
    isLevel3Completed(progress) &&
    isLevel4Completed(progress)
  );
}

export function isLevel5Completed(progress: PlayerProgress): boolean {
  const l5 = getLevel5State(progress);
  return Boolean(l5.bossDefeated || l5.completedStages.includes(5));
}

export function isLevel6Unlocked(progress: PlayerProgress): boolean {
  return (
    isLevel1Completed(progress) &&
    isLevel2Completed(progress) &&
    isLevel3Completed(progress) &&
    isLevel4Completed(progress) &&
    isLevel5Completed(progress)
  );
}

export function isLevel6Completed(progress: PlayerProgress): boolean {
  const l6 = getLevel6State(progress);
  return Boolean(l6.bossDefeated || l6.completedStages.includes(5));
}

export function isLevel7Unlocked(progress: PlayerProgress): boolean {
  return (
    isLevel1Completed(progress) &&
    isLevel2Completed(progress) &&
    isLevel3Completed(progress) &&
    isLevel4Completed(progress) &&
    isLevel5Completed(progress) &&
    isLevel6Completed(progress)
  );
}

export function isLevel7Completed(progress: PlayerProgress): boolean {
  const l7 = getLevel7State(progress);
  return Boolean(l7.bossDefeated || l7.completedStages.includes(5));
}

export function isAtmMissionUnlocked(progress: PlayerProgress): boolean {
  return isLevel6Unlocked(progress) && isLevel6Completed(progress);
}

export function isAtmMissionCompleted(progress: PlayerProgress): boolean {
  return getAtmMissionState(progress).missionCompleted;
}

export function markAtmChallengeCompleted(
  progress: PlayerProgress,
  challengeId: string,
  xpReward: number,
  totalChallenges: number,
  badgeId = 'atm_master'
): { progress: PlayerProgress; newlyEarnedXp: number; missionJustCompleted: boolean } {
  const current = getAtmMissionState(progress);
  if (current.completedChallenges.includes(challengeId)) {
    return { progress, newlyEarnedXp: 0, missionJustCompleted: false };
  }
  const nextCompleted = [...current.completedChallenges, challengeId];
  const allDone = nextCompleted.length >= totalChallenges;
  const missionJustCompleted = allDone && !current.missionCompleted;
  const unlockedBadges =
    allDone && !progress.unlockedBadges.includes(badgeId)
      ? [...progress.unlockedBadges, badgeId]
      : progress.unlockedBadges;

  return {
    progress: {
      ...progress,
      xp: progress.xp + xpReward,
      streak: missionJustCompleted ? progress.streak + 1 : progress.streak,
      unlockedBadges,
      atmMission: {
        ...current,
        completedChallenges: nextCompleted,
        missionCompleted: allDone,
        completedAt: missionJustCompleted
          ? new Date().toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : current.completedAt,
      },
    },
    newlyEarnedXp: xpReward,
    missionJustCompleted,
  };
}

export function unlockAtmHint(progress: PlayerProgress, challengeId: string): PlayerProgress {
  const current = getAtmMissionState(progress);
  if (current.unlockedHints.includes(challengeId)) return progress;
  return {
    ...progress,
    atmMission: {
      ...current,
      unlockedHints: [...current.unlockedHints, challengeId],
    },
  };
}

export function saveAtmDraftCode(progress: PlayerProgress, draftCode: string): PlayerProgress {
  const current = getAtmMissionState(progress);
  if (current.draftCode === draftCode) return progress;
  return {
    ...progress,
    atmMission: {
      ...current,
      draftCode,
    },
  };
}

export function getNextStage(current: StageId): StageId {
  if (current >= 5) return 5;
  return (current + 1) as StageId;
}

export function markStageCompleted(
  progress: PlayerProgress,
  stage: StageId,
  xpReward: number,
  badgeId?: string
): PlayerProgress {
  const alreadyDone = progress.level1CompletedStages.includes(stage);
  const completedStages = alreadyDone
    ? progress.level1CompletedStages
    : [...progress.level1CompletedStages, stage].sort((a, b) => a - b);

  const unlockedBadges =
    badgeId && !progress.unlockedBadges.includes(badgeId)
      ? [...progress.unlockedBadges, badgeId]
      : progress.unlockedBadges;

  return {
    ...progress,
    xp: alreadyDone ? progress.xp : progress.xp + xpReward,
    streak: alreadyDone ? progress.streak : progress.streak + 1,
    level1CompletedStages: completedStages,
    unlockedBadges,
  };
}

export function computeBossRewardXp(rounds: { xp: number }[]): number {
  return rounds.reduce((sum, round) => sum + (Number.isFinite(round.xp) ? round.xp : 0), 0);
}

export function getPlayerRank(xp: number): {
  title: string;
  minXp: number;
  nextXp: number;
  progressPct: number;
  isMax: boolean;
} {
  const safeXp = Math.max(0, Number.isFinite(xp) ? Math.floor(xp) : 0);
  for (let i = 0; i < RANK_TIERS.length - 1; i += 1) {
    const tier = RANK_TIERS[i];
    const nextTier = RANK_TIERS[i + 1];
    if (safeXp < nextTier.minXp) {
      const span = nextTier.minXp - tier.minXp;
      const pct = Math.min(100, Math.max(0, Math.round(((safeXp - tier.minXp) / span) * 100)));
      return {
        title: tier.title,
        minXp: tier.minXp,
        nextXp: nextTier.minXp,
        progressPct: pct,
        isMax: false,
      };
    }
  }
  const maxTier = RANK_TIERS[RANK_TIERS.length - 1];
  return {
    title: maxTier.title,
    minXp: maxTier.minXp,
    nextXp: maxTier.minXp,
    progressPct: 100,
    isMax: true,
  };
}

export function didRankUp(prevXp: number, nextXp: number): string | null {
  if (!Number.isFinite(prevXp) || !Number.isFinite(nextXp) || nextXp <= prevXp) {
    return null;
  }
  const prevRank = getPlayerRank(prevXp);
  const nextRank = getPlayerRank(nextXp);
  if (nextRank.minXp > prevRank.minXp) {
    return nextRank.title;
  }
  return null;
}

export function checkOrderMatch(
  orderedIds: string[],
  items: { id: string; correctOrder: number }[]
): { allCorrect: boolean; correctPositions: number; perIndexCorrect: boolean[] } {
  const orderMap = new Map(items.map((item) => [item.id, item.correctOrder]));
  const perIndexCorrect = orderedIds.map((id, idx) => orderMap.get(id) === idx);
  const correctPositions = perIndexCorrect.filter(Boolean).length;
  return {
    allCorrect: orderedIds.length === items.length && correctPositions === items.length,
    correctPositions,
    perIndexCorrect,
  };
}

export function moveArrayItem<T>(arr: T[], fromIndex: number, toIndex: number): T[] {
  if (fromIndex < 0 || toIndex < 0 || fromIndex >= arr.length || toIndex >= arr.length) {
    return arr;
  }
  if (fromIndex === toIndex) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return copy;
}

export function seededShuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  for (let i = copy.length - 1; i > 0; i -= 1) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  // Ensure result is not accidentally already solved
  if (copy.length > 1 && copy.every((item, idx) => item === items[idx])) {
    const tmp = copy[0];
    copy[0] = copy[1];
    copy[1] = tmp;
  }
  return copy;
}

export function clampSeekTime(
  requestedTime: number,
  maxWatchedSec: number,
  toleranceSec = 1.0
): { time: number; blocked: boolean } {
  const safeRequested = Math.max(0, Number.isFinite(requestedTime) ? requestedTime : 0);
  const safeMax = Math.max(0, Number.isFinite(maxWatchedSec) ? maxWatchedSec : 0);
  if (safeRequested > safeMax + toleranceSec) {
    return { time: safeMax, blocked: true };
  }
  return { time: safeRequested, blocked: false };
}

export function canCompleteVideo(maxWatchedSec: number, durationSec: number): boolean {
  if (!Number.isFinite(durationSec) || durationSec <= 0) return false;
  return maxWatchedSec >= Math.max(0, durationSec - 2);
}

export function computeWatchPercent(maxWatchedSec: number, durationSec: number): number {
  if (!Number.isFinite(durationSec) || durationSec <= 0) return 0;
  const pct = (Math.max(0, maxWatchedSec) / durationSec) * 100;
  return Math.min(100, Math.max(0, Math.round(pct)));
}

export function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const rawMax = Number(parsed.videoMaxWatchedSec);
    const rawSpent = Number(parsed.coinsSpent);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      videoMaxWatchedSec: Number.isFinite(rawMax) && rawMax > 0 ? rawMax : 0,
      coinsSpent: Number.isFinite(rawSpent) && rawSpent > 0 ? Math.floor(rawSpent) : 0,
      level1CompletedStages: Array.isArray(parsed.level1CompletedStages)
        ? parsed.level1CompletedStages.filter((n): n is StageId => n >= 1 && n <= 5)
        : [],
      solvedChallenges: Array.isArray(parsed.solvedChallenges) ? parsed.solvedChallenges : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      level2: getLevel2State({ ...DEFAULT_PROGRESS, ...parsed }),
      level3: getLevel3State({ ...DEFAULT_PROGRESS, ...parsed }),
      level4: getLevel4State({ ...DEFAULT_PROGRESS, ...parsed }),
      level5: getLevel5State({ ...DEFAULT_PROGRESS, ...parsed }),
      level6: getLevel6State({ ...DEFAULT_PROGRESS, ...parsed }),
      level7: getLevel7State({ ...DEFAULT_PROGRESS, ...parsed }),
      atmMission: getAtmMissionState({ ...DEFAULT_PROGRESS, ...parsed }),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function formatTimeMmSs(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
