import { useState } from 'react';
import {
  ArrowRight,
  Code2,
  HelpCircle,
  Landmark,
  Lock,
  Puzzle,
  Sparkles,
  Swords,
} from 'lucide-react';
import { ATM_MISSION_META } from '../data/atmMission';
import { LEVEL1_CODING_CHALLENGES } from '../data/level1';
import { LEVEL2_CODING_CHALLENGES, LEVEL2_MCQS } from '../data/level2';
import { LEVEL3_CODING_CHALLENGES, LEVEL3_MCQS } from '../data/level3';
import { LEVEL4_CODING_CHALLENGES, LEVEL4_MCQS } from '../data/level4';
import { LEVEL5_CODING_CHALLENGES, LEVEL5_MCQS } from '../data/level5';
import { LEVEL6_CODING_CHALLENGES, LEVEL6_MCQS } from '../data/level6';
import { LEVEL7_CODING_CHALLENGES, LEVEL7_MCQS } from '../data/level7';
import {
  getLevel2State,
  getLevel3State,
  getLevel4State,
  getLevel5State,
  getLevel6State,
  getLevel7State,
  getAtmMissionState,
  isAtmMissionUnlocked,
  isLevel2Unlocked,
  isLevel3Unlocked,
  isLevel4Unlocked,
  isLevel5Unlocked,
  isLevel6Unlocked,
  isLevel7Unlocked,
  isStageUnlocked,
} from '../game/questLogic';
import type { LevelId, PlayerProgress, StageId } from '../types/quest';

interface PracticeArenaProps {
  progress: PlayerProgress;
  onLaunchStage: (level: LevelId, stage: StageId) => void;
  onLaunchAtmMission: () => void;
}

export function PracticeArena({ progress, onLaunchStage, onLaunchAtmMission }: PracticeArenaProps) {
  const level2Unlocked = isLevel2Unlocked(progress);
  const level3Unlocked = isLevel3Unlocked(progress);
  const level4Unlocked = isLevel4Unlocked(progress);
  const level5Unlocked = isLevel5Unlocked(progress);
  const level6Unlocked = isLevel6Unlocked(progress);
  const level7Unlocked = isLevel7Unlocked(progress);
  const atmUnlocked = isAtmMissionUnlocked(progress);
  const atmState = getAtmMissionState(progress);
  const [selectedLevel, setSelectedLevel] = useState<LevelId>(
    level7Unlocked
      ? 7
      : level6Unlocked
        ? 6
        : level5Unlocked
          ? 5
          : level4Unlocked
            ? 4
            : level3Unlocked
              ? 3
              : level2Unlocked
                ? 2
                : 1
  );

  const l2 = getLevel2State(progress);
  const l3 = getLevel3State(progress);
  const l4 = getLevel4State(progress);
  const l5 = getLevel5State(progress);
  const l6 = getLevel6State(progress);
  const l7 = getLevel7State(progress);
  const completedStages =
    selectedLevel === 7
      ? l7.completedStages
      : selectedLevel === 6
        ? l6.completedStages
        : selectedLevel === 5
          ? l5.completedStages
          : selectedLevel === 4
            ? l4.completedStages
            : selectedLevel === 3
              ? l3.completedStages
              : selectedLevel === 2
                ? l2.completedStages
                : progress.level1CompletedStages;

  const drills: {
    stage: StageId;
    title: string;
    description: string;
    stat: string;
    xp: number;
    icon: typeof HelpCircle;
    accent: string;
  }[] =
    selectedLevel === 1
      ? [
          {
            stage: 2,
            title: 'Knowledge Check Quiz',
            description:
              'Test your grasp of C history, Bell Labs, UNIX, ANSI C, and basic syntax across 8 MCQs.',
            stat: `Best: ${progress.quizBestScore}/8`,
            xp: 200,
            icon: HelpCircle,
            accent: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
          },
          {
            stage: 3,
            title: 'C Coding Lab',
            description:
              'Write, compile-check, and run 3 beginner C programs including Hello C, variables, and newlines.',
            stat: `${progress.solvedChallenges.length}/${LEVEL1_CODING_CHALLENGES.length} solved`,
            xp: 275,
            icon: Code2,
            accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
          },
          {
            stage: 4,
            title: 'Code & Timeline Puzzles',
            description:
              'Arrange the history of C from 1960s binary to ANSI C (1989) and assemble a working C program.',
            stat: `${(progress.timelinePuzzleSolved ? 1 : 0) + (progress.codePuzzleSolved ? 1 : 0)}/2 cleared`,
            xp: 200,
            icon: Puzzle,
            accent: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
          },
          {
            stage: 5,
            title: 'Boss Battle Arena',
            description:
              'Defeat The Binary Sentinel across 3 rounds: Predict the Output, Find the Bug, and Code Detective.',
            stat: progress.bossDefeated ? 'Defeated' : 'Not defeated',
            xp: 80,
            icon: Swords,
            accent: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
          },
        ]
      : selectedLevel === 2
        ? [
            {
              stage: 2,
              title: 'Mixed Easy & Medium Quiz',
              description:
                'Solve 9 beginner-friendly MCQs covering int, float, char, double, const, naming rules, and swap basics.',
              stat: `Best: ${l2.quizBestScore}/${LEVEL2_MCQS.length}`,
              xp: 270,
              icon: HelpCircle,
              accent: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
            },
            {
              stage: 3,
              title: 'Variables Coding Lab',
              description:
                'Practice integer variables (Easy), float formatting (Easy), and a guided two-glass swap (Medium).',
              stat: `${l2.solvedChallenges.length}/${LEVEL2_CODING_CHALLENGES.length} solved`,
              xp: 300,
              icon: Code2,
              accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
            },
            {
              stage: 4,
              title: 'Data Sizes & Swap Puzzles',
              description:
                'Sort C data types from 1 byte to 8 bytes and assemble the 6-line swap algorithm in exact order.',
              stat: `${(l2.timelinePuzzleSolved ? 1 : 0) + (l2.codePuzzleSolved ? 1 : 0)}/2 cleared`,
              xp: 200,
              icon: Puzzle,
              accent: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
            },
            {
              stage: 5,
              title: 'Memory Vault Boss Arena',
              description:
                'Defeat The Memory Vault Warden across 3 beginner-friendly rounds: Output, Bug & Detective.',
              stat: l2.bossDefeated ? 'Defeated' : 'Not defeated',
              xp: 80,
              icon: Swords,
              accent: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
            },
          ]
        : selectedLevel === 3
          ? [
              {
                stage: 2,
                title: 'C Tokens Quiz',
                description:
                  'Master the 5 C tokens, 32 reserved keywords, identifier naming rules, = assignment, constants, and semicolons.',
                stat: `Best: ${l3.quizBestScore}/${LEVEL3_MCQS.length}`,
                xp: 200,
                icon: HelpCircle,
                accent: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
              },
              {
                stage: 3,
                title: 'Tokens Coding Lab',
                description:
                  'Fix a missing semicolon ;, repair an identifier with a space, and build all 5 C tokens cleanly.',
                stat: `${l3.solvedChallenges.length}/${LEVEL3_CODING_CHALLENGES.length} solved`,
                xp: 300,
                icon: Code2,
                accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
              },
              {
                stage: 4,
                title: 'Token Order & Syntax Puzzles',
                description:
                  'Order the 5 tokens of int pyaar = 100; left to right and assemble a compiler-approved program.',
                stat: `${(l3.timelinePuzzleSolved ? 1 : 0) + (l3.codePuzzleSolved ? 1 : 0)}/2 cleared`,
                xp: 200,
                icon: Puzzle,
                accent: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
              },
              {
                stage: 5,
                title: 'Compiler Gatekeeper Boss Arena',
                description:
                  'Defeat The Compiler Gatekeeper across 3 beginner-friendly rounds: Output, Missing ; Bug & Identifier Rules.',
                stat: l3.bossDefeated ? 'Defeated' : 'Not defeated',
                xp: 80,
                icon: Swords,
                accent: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
              },
            ]
          : selectedLevel === 4
            ? [
                {
                  stage: 2,
                  title: 'Input & Output Quiz',
                  description:
                    'Test your grasp of printf(), scanf(), &age memory addresses, %d/%f/%c/%s, and the %lf double rule.',
                  stat: `Best: ${l4.quizBestScore}/${LEVEL4_MCQS.length}`,
                  xp: 200,
                  icon: HelpCircle,
                  accent: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
                },
                {
                  stage: 3,
                  title: 'I/O Coding Lab',
                  description:
                    'Practice printf() output, scanf("%d", &age) simulated input, and reading a double with %lf.',
                  stat: `${l4.solvedChallenges.length}/${LEVEL4_CODING_CHALLENGES.length} solved`,
                  xp: 310,
                  icon: Code2,
                  accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
                },
                {
                  stage: 4,
                  title: 'Specifier & I/O Puzzles',
                  description:
                    'Unlock %d, %f, %c, %s, and %lf in order and assemble an interactive age conversation program.',
                  stat: `${(l4.timelinePuzzleSolved ? 1 : 0) + (l4.codePuzzleSolved ? 1 : 0)}/2 cleared`,
                  xp: 200,
                  icon: Puzzle,
                  accent: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
                },
                {
                  stage: 5,
                  title: 'Tricky Conversation Boss Arena',
                  description:
                    'Face The Conversation Keeper across 4 tricky rounds: nested printf(), double trap, " %c" buffer, and %s spaces.',
                  stat: l4.bossDefeated ? 'Defeated' : 'Not defeated',
                  xp: 150,
                  icon: Swords,
                  accent: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30',
                },
              ]
            : selectedLevel === 5
              ? [
                  {
                    stage: 2,
                    title: 'Operators Quiz (Easy–Medium)',
                    description:
                      'Practice 9 beginner MCQs on + - * / %, integer division, = vs ==, && || !, +=, ++/--, and precedence.',
                    stat: `Best: ${l5.quizBestScore}/${LEVEL5_MCQS.length}`,
                    xp: 200,
                    icon: HelpCircle,
                    accent: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
                  },
                  {
                    stage: 3,
                    title: 'Operators Coding Lab',
                    description:
                      'Solve sum & % remainder, love += 50 with ++, and VIP parentheses (10 + 5) * 2.',
                    stat: `${l5.solvedChallenges.length}/${LEVEL5_CODING_CHALLENGES.length} solved`,
                    xp: 300,
                    icon: Code2,
                    accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
                  },
                  {
                    stage: 4,
                    title: 'Priority & Code Puzzles',
                    description:
                      'Rank C operators from ( ) to = and assemble the love score calculation program.',
                    stat: `${(l5.timelinePuzzleSolved ? 1 : 0) + (l5.codePuzzleSolved ? 1 : 0)}/2 cleared`,
                    xp: 200,
                    icon: Puzzle,
                    accent: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
                  },
                  {
                    stage: 5,
                    title: 'Operator Oracle Boss Arena',
                    description:
                      'Defeat The Operator Oracle in 3 beginner-friendly rounds: / %, == bug, and logic trace.',
                    stat: l5.bossDefeated ? 'Defeated' : 'Not defeated',
                    xp: 80,
                    icon: Swords,
                    accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
                  },
                ]
              : selectedLevel === 6
                ? [
                    {
                      stage: 2,
                      title: 'Decision Making Quiz',
                      description:
                        'Solve 9 Easy & Medium MCQs on if, if-else, else-if ladders, nested if, switch/break, and ternary ? :.',
                      stat: `Best: ${l6.quizBestScore}/${LEVEL6_MCQS.length}`,
                      xp: 200,
                      icon: HelpCircle,
                      accent: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
                    },
                    {
                      stage: 3,
                      title: 'Branching Coding Lab',
                      description:
                        'Write if-else marks check, fix missing break; in switch-case, and code a 1-line ternary verdict.',
                      stat: `${l6.solvedChallenges.length}/${LEVEL6_CODING_CHALLENGES.length} solved`,
                      xp: 300,
                      icon: Code2,
                      accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
                    },
                    {
                      stage: 4,
                      title: 'Flow & Switch Puzzles',
                      description:
                        'Order all 6 decision-making tools and assemble the switch-case date planner.',
                      stat: `${(l6.timelinePuzzleSolved ? 1 : 0) + (l6.codePuzzleSolved ? 1 : 0)}/2 cleared`,
                      xp: 200,
                      icon: Puzzle,
                      accent: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
                    },
                    {
                      stage: 5,
                      title: 'Decision Judge Boss Arena',
                      description:
                        'Face The Decision Judge across 3 rounds: else-if ladder, break; fall-through bug, and nested if.',
                      stat: l6.bossDefeated ? 'Defeated' : 'Not defeated',
                      xp: 80,
                      icon: Swords,
                      accent: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
                    },
                  ]
                : [
                    {
                      stage: 2,
                      title: 'Loops & Iterations Quiz',
                      description:
                        'Solve 9 Easy & Medium MCQs on for, while, do-while, break, continue, and nested 7 x 100 loops.',
                      stat: `Best: ${l7.quizBestScore}/${LEVEL7_MCQS.length}`,
                      xp: 200,
                      icon: HelpCircle,
                      accent: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
                    },
                    {
                      stage: 3,
                      title: 'Loops Coding Lab',
                      description:
                        'Write a 5-round for loop, a safe while loop counter, and a 2-day nested loop program.',
                      stat: `${l7.solvedChallenges.length}/${LEVEL7_CODING_CHALLENGES.length} solved`,
                      xp: 300,
                      icon: Code2,
                      accent: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
                    },
                    {
                      stage: 4,
                      title: 'Loop Progression & Skipper Puzzles',
                      description:
                        'Order all 6 loop concepts from for to nested and assemble the round-13 continue loop.',
                      stat: `${(l7.timelinePuzzleSolved ? 1 : 0) + (l7.codePuzzleSolved ? 1 : 0)}/2 cleared`,
                      xp: 200,
                      icon: Puzzle,
                      accent: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
                    },
                    {
                      stage: 5,
                      title: 'Infinite Looper Boss Arena',
                      description:
                        'Defeat The Infinite Looper across 3 rounds: do-while check, infinite while bug, and break/continue trace.',
                      stat: l7.bossDefeated ? 'Defeated' : 'Not defeated',
                      xp: 80,
                      icon: Swords,
                      accent: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
                    },
                  ];

  const levelAccessOk =
    selectedLevel === 7
      ? level7Unlocked
      : selectedLevel === 6
        ? level6Unlocked
        : selectedLevel === 5
          ? level5Unlocked
          : selectedLevel === 4
            ? level4Unlocked
            : selectedLevel === 3
              ? level3Unlocked
              : selectedLevel === 2
                ? level2Unlocked
                : true;

  return (
    <section aria-labelledby="practice-heading" className="animate-cq-fade-up space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-400/15 pb-5">
        <div>
          <p className="text-xs font-medium text-sky-300">
            Level {selectedLevel} · Hands-On Drills
          </p>
          <h1 id="practice-heading" className="font-display mt-1.5 text-3xl font-bold text-white">
            Practice Arena
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
            Sharpen your C programming skills by replaying unlocked quizzes, coding challenges, puzzles, and boss battles.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Choose level drills"
          className="flex flex-wrap gap-1 rounded-xl border border-slate-400/20 bg-[#0D1732] p-1"
        >
          <button
            role="tab"
            type="button"
            aria-selected={selectedLevel === 1}
            onClick={() => setSelectedLevel(1)}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedLevel === 1
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Level 1: History
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={selectedLevel === 2}
            onClick={() => setSelectedLevel(2)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedLevel === 2
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {!level2Unlocked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>Level 2: Variables</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={selectedLevel === 3}
            onClick={() => setSelectedLevel(3)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedLevel === 3
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {!level3Unlocked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>Level 3: Tokens</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={selectedLevel === 4}
            onClick={() => setSelectedLevel(4)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedLevel === 4
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {!level4Unlocked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>Level 4: I/O</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={selectedLevel === 5}
            onClick={() => setSelectedLevel(5)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedLevel === 5
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {!level5Unlocked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>Level 5: Operators</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={selectedLevel === 6}
            onClick={() => setSelectedLevel(6)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedLevel === 6
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {!level6Unlocked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>Level 6: Decisions</span>
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={selectedLevel === 7}
            onClick={() => setSelectedLevel(7)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              selectedLevel === 7
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {!level7Unlocked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>Level 7: Loops</span>
          </button>
        </div>
      </div>

      {selectedLevel === 2 && !level2Unlocked && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
        >
          <Lock className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            Level 2 is locked. Complete all stages of Level 1 (including the Boss Battle) to unlock Level 2 drills.
          </span>
        </div>
      )}

      {selectedLevel === 3 && !level3Unlocked && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
        >
          <Lock className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            Level 3 is locked. Complete all stages of Level 2 (including the Memory Vault Boss) to unlock Level 3 drills.
          </span>
        </div>
      )}

      {selectedLevel === 4 && !level4Unlocked && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
        >
          <Lock className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            Level 4 is locked. Complete all stages of Level 3 (including the Compiler Gatekeeper Boss) to unlock Level 4 drills.
          </span>
        </div>
      )}

      {selectedLevel === 5 && !level5Unlocked && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
        >
          <Lock className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            Level 5 is locked. Complete all stages of Level 4 (including The Conversation Keeper Boss) to unlock Level 5 drills.
          </span>
        </div>
      )}

      {selectedLevel === 6 && !level6Unlocked && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
        >
          <Lock className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            Level 6 is locked. Complete all stages of Level 5 (including The Operator Oracle Boss) to unlock Level 6 drills.
          </span>
        </div>
      )}

      {selectedLevel === 7 && !level7Unlocked && (
        <div
          role="status"
          className="flex items-center gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-100"
        >
          <Lock className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            Level 7 is locked. Complete all stages of Level 6 (including The Decision Judge Boss) to unlock Level 7 drills.
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {drills.map((drill) => {
          const Icon = drill.icon;
          const unlocked = levelAccessOk && isStageUnlocked(drill.stage, completedStages);
          const done = levelAccessOk && completedStages.includes(drill.stage);

          return (
            <article
              key={`${selectedLevel}-${drill.stage}`}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-all duration-150 ${
                unlocked
                  ? 'border-indigo-300/20 bg-gradient-to-b from-[#152447]/95 to-[#0E1832]/95 hover:border-amber-400/45'
                  : 'border-slate-400/12 bg-[#0C1324]/80 opacity-80'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl border ${drill.accent}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-amber-300">
                    +{drill.xp} XP
                  </span>
                </div>

                <h2 className="font-display mt-4 text-lg font-bold text-white">
                  {drill.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {drill.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-400/12 pt-3.5">
                <span className="font-mono text-xs tabular-nums text-slate-300">
                  {drill.stat}
                </span>

                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => onLaunchStage(selectedLevel, drill.stage)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
                  >
                    <span>{done ? 'Replay' : 'Start Drill'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {selectedLevel === 7 && !level7Unlocked
                        ? 'Complete Level 6 first'
                        : selectedLevel === 6 && !level6Unlocked
                          ? 'Complete Level 5 first'
                          : selectedLevel === 5 && !level5Unlocked
                            ? 'Complete Level 4 first'
                            : selectedLevel === 4 && !level4Unlocked
                              ? 'Complete Level 3 first'
                              : selectedLevel === 3 && !level3Unlocked
                                ? 'Complete Level 2 first'
                                : selectedLevel === 2 && !level2Unlocked
                                  ? 'Complete Level 1 first'
                                  : `Complete Stage ${drill.stage - 1} first`}
                    </span>
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Special Mission Bridge Banner */}
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-sky-400/35 bg-gradient-to-r from-[#132554] via-[#121D42] to-[#0D1732] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/40 bg-sky-500/15 text-sky-300">
            <Landmark className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-violet-300">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Special Mission · Bridge L6 → L7
            </p>
            <h2 className="font-display mt-0.5 text-lg font-bold text-white">
              {ATM_MISSION_META.title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {atmUnlocked
                ? `3 real-world C coding challenges (${atmState.completedChallenges.length}/3 completed · +${ATM_MISSION_META.totalXp} XP).`
                : 'Complete Level 6 and defeat The Decision Judge boss to unlock.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={!atmUnlocked}
          onClick={onLaunchAtmMission}
          className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
            atmUnlocked
              ? 'bg-gradient-to-r from-sky-500 to-violet-500 text-white hover:brightness-110'
              : 'cursor-not-allowed border border-slate-500/25 bg-slate-800/70 text-slate-400'
          }`}
        >
          {!atmUnlocked && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>
            {atmState.missionCompleted
              ? 'Replay Mission'
              : atmUnlocked
                ? 'Launch ATM Mission'
                : 'Locked (L6)'}
          </span>
          {atmUnlocked && <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}
