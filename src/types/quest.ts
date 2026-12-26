export type StageId = 1 | 2 | 3 | 4 | 5;

export type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type QuestionDifficulty = 'Easy' | 'Medium' | 'Hard';

export type AppView =
  | 'hub'
  | 'map'
  | 'practice'
  | 'achievements'
  | 'profile'
  | 'settings'
  | 'level1'
  | 'level2'
  | 'level3'
  | 'level4'
  | 'level5'
  | 'level6'
  | 'level7'
  | 'special-atm';

export interface VideoChapter {
  id: string;
  timeSeconds: number;
  label: string;
  eraTag: string;
  summary: string;
}

export interface ConceptNote {
  id: string;
  yearOrTag: string;
  title: string;
  detail: string;
}

export interface McqQuestion {
  id: string;
  difficulty?: QuestionDifficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xp: number;
}

export interface CodingChallenge {
  id: string;
  difficulty?: QuestionDifficulty;
  title: string;
  prompt: string;
  hint: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  sampleInputs?: (string | number)[];
  requiredChecks: {
    mustInclude?: string[];
    requireVariable?: { name: string; value: number };
    requireNewline?: boolean;
    requireTempSwap?: boolean;
    requireTypeCast?: boolean;
    requireScanf?: boolean;
  };
  xp: number;
}

export interface TimelineItem {
  id: string;
  label: string;
  eraHint: string;
  description: string;
  correctOrder: number;
}

export interface CodeAssemblyLine {
  id: string;
  code: string;
  roleHint: string;
  correctOrder: number;
}

export interface BossQuestion {
  id: string;
  phase: number;
  difficulty?: QuestionDifficulty;
  roundLabel: string;
  challengeTitle: string;
  xp: number;
  prompt: string;
  clue?: string;
  codeSnippet?: string;
  codeLines?: string[];
  buggyLineNumber?: number;
  options: string[];
  correctIndex: number;
  hitLine: string;
  missLine: string;
}

export interface StageMetaItem {
  id: StageId;
  title: string;
  shortTitle: string;
  hinglishSub: string;
  xp: number;
}

export interface LevelContent {
  id: LevelId;
  title: string;
  shortTitle: string;
  lessonTitle: string;
  videoSrc: string;
  videoDurationSec: number;
  chapters: VideoChapter[];
  keyNotes: ConceptNote[];
  mcqs: McqQuestion[];
  quizPassThreshold: number;
  quizBadgeThreshold: number;
  quizBadgeName: string;
  quizBadgeId: string;
  videoBadgeId: string;
  videoBadgeName: string;
  codingBadgeId: string;
  codingBadgeName: string;
  puzzleBadgeId: string;
  puzzleBadgeName: string;
  bossBadgeId: string;
  bossBadgeName: string;
  bossName: string;
  bossCodeTag: string;
  bossIntro: string;
  codingChallenges: CodingChallenge[];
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
  bossQuestions: BossQuestion[];
  stages: StageMetaItem[];
}

export interface RoadmapLevel {
  number: number;
  title: string;
  subtitle: string;
  difficulty: 'Beginner' | 'Easy' | 'Intermediate' | 'Advanced' | 'Expert';
  estimatedMinutes: number;
  xpReward: number;
  status: 'active' | 'locked';
  topics: string[];
  specialChallenge?: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  xpBonus: number;
  unlockedWhen: string;
  level?: LevelId | 'special';
}

export interface EvalResult {
  success: boolean;
  stdout: string;
  errors: string[];
  checklist: {
    label: string;
    passed: boolean;
  }[];
  feedback: string;
}

export interface LevelProgressState {
  completedStages: StageId[];
  currentStage: StageId;
  videoWatched: boolean;
  videoMaxWatchedSec: number;
  quizBestScore: number;
  solvedChallenges: string[];
  timelinePuzzleSolved: boolean;
  codePuzzleSolved: boolean;
  bossDefeated: boolean;
  bossBestHeartsLeft: number;
}

export interface PlayerProgress {
  xp: number;
  streak: number;
  bestBossHpLeft: number | null;
  level1CompletedStages: StageId[];
  currentStage: StageId;
  videoWatched: boolean;
  videoMaxWatchedSec: number;
  quizBestScore: number;
  solvedChallenges: string[];
  timelinePuzzleSolved: boolean;
  codePuzzleSolved: boolean;
  bossDefeated: boolean;
  bossBestHeartsLeft: number;
  unlockedBadges: string[];
  muted: boolean;
  playerName?: string;
  coinsSpent?: number;
  level2?: LevelProgressState;
  level3?: LevelProgressState;
  level4?: LevelProgressState;
  level5?: LevelProgressState;
  level6?: LevelProgressState;
  level7?: LevelProgressState;
  atmMission?: SpecialMissionProgress;
}

export interface SpecialMissionProgress {
  completedChallenges: string[];
  missionCompleted: boolean;
  unlockedHints: string[];
  completedAt?: string;
  draftCode?: string;
}

export interface AtmTestCase {
  id: string;
  label: string;
  inputs: (string | number)[];
  expectedDescription: string;
  /** Every group in this array must have at least one case-insensitive substring match in stdout */
  expectedAnyGroups: string[][];
  /** Optional substrings that must NOT appear in stdout (case-insensitive) */
  forbiddenSubstrings?: string[];
}

export interface AtmChallenge {
  id: string;
  number: 1 | 2 | 3;
  difficulty: QuestionDifficulty;
  title: string;
  shortTitle: string;
  xp: number;
  summary: string;
  prompt: string;
  requirements: string[];
  concepts: string[];
  starterTip: string;
  hint: string;
  hintCodeLines?: string[];
  starterCode: string;
  solutionCode: string;
  requiredSyntax?: {
    requireScanf?: boolean;
    requireBranch?: boolean;
    requireArithmetic?: boolean;
    requireBalanceInit?: number;
  };
  testCases: AtmTestCase[];
}

export interface AtmTestCaseResult {
  id: string;
  label: string;
  inputs: (string | number)[];
  expectedDescription: string;
  stdout: string;
  passed: boolean;
  reason?: string;
}

export interface AtmEvalResult {
  success: boolean;
  errors: string[];
  checklist: {
    label: string;
    passed: boolean;
  }[];
  testResults: AtmTestCaseResult[];
  passedCount: number;
  totalCount: number;
  feedback: string;
}

