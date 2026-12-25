import type {
  BossQuestion,
  CodeAssemblyLine,
  CodingChallenge,
  ConceptNote,
  LevelContent,
  McqQuestion,
  TimelineItem,
  VideoChapter,
} from '../types/quest';

export const LEVEL6_VIDEO_SRC = '/assets/aistudio/L6_Decision_Making_91792892.mp4';
export const LEVEL6_VIDEO_DURATION_SEC = 199;

export const LEVEL6_CHAPTERS: VideoChapter[] = [
  {
    id: 'l6-hook',
    timeSeconds: 0,
    label: "Hook: Priya's Big Decision",
    eraTag: 'Story',
    summary: "Ashish's fate depends on one answer: if Priya says yes it's party time, otherwise Devdas mode!",
  },
  {
    id: 'l6-intro',
    timeSeconds: 8,
    label: 'What Is Decision Making in C?',
    eraTag: 'Core Idea',
    summary: 'Just like real life, C programs choose different code paths based on whether a condition is true or false.',
  },
  {
    id: 'l6-if',
    timeSeconds: 17,
    label: 'Part 1: The if Statement',
    eraTag: 'if',
    summary: 'One condition, one action: if (marks >= 40) Priya talks. If false, the block is skipped silently.',
  },
  {
    id: 'l6-if-else',
    timeSeconds: 41,
    label: 'Part 2: if-else (Two-Way Choice)',
    eraTag: 'if-else',
    summary: 'Guaranteed branch! Either the if block runs (Party!) or the else block runs (Devdas) — never both.',
  },
  {
    id: 'l6-else-if',
    timeSeconds: 58,
    label: 'Part 3: The else-if Ladder',
    eraTag: 'else-if',
    summary: 'Handles multiple moods top-to-bottom (KHUSH, GUSSA, BUSY, else) and stops at the first true match.',
  },
  {
    id: 'l6-nested-if',
    timeSeconds: 87,
    label: 'Part 4: Nested if (if Inside if)',
    eraTag: 'Nested if',
    summary: 'Priya, Papa, and Mummy must all agree! If an outer if fails, inner checks never even run.',
  },
  {
    id: 'l6-switch',
    timeSeconds: 113,
    label: 'Part 5: switch-case & default',
    eraTag: 'switch',
    summary: 'Cleaner menu for one variable (1 Movie, 2 Park, 3 Golgappe). default runs when no case matches.',
  },
  {
    id: 'l6-break',
    timeSeconds: 135,
    label: 'Why break; Is Mandatory',
    eraTag: 'Fall-Through',
    summary: 'Skip break; and switch falls straight through — Movie, Park, and Golgappe all print together!',
  },
  {
    id: 'l6-ternary',
    timeSeconds: 143,
    label: 'Part 6: Ternary Operator (? :)',
    eraTag: '? :',
    summary: 'One-line shortcut for if-else: priya == 1 ? printf("Haan") : printf("Naa");.',
  },
  {
    id: 'l6-recap',
    timeSeconds: 157,
    label: 'Quick Recap Cheat Sheet',
    eraTag: 'Summary',
    summary: 'Single check = if, yes/no = if-else, many moods = else-if, chained = nested if, menu = switch, 1-line = ? :.',
  },
  {
    id: 'l6-teaser',
    timeSeconds: 174,
    label: 'Next Level Teaser: Loops',
    eraTag: 'Preview',
    summary: 'Priya asks for 100 rounds around her house — setting up Level 7: for and while Loops!',
  },
];

export const LEVEL6_KEY_NOTES: ConceptNote[] = [
  {
    id: 'l6-note-if',
    yearOrTag: 'if & if-else',
    title: 'Single vs Two-Way Branching',
    detail: 'Use if when you only act on true (false skips silently). Use if-else when exactly one of two branches must run.',
  },
  {
    id: 'l6-note-ladder',
    yearOrTag: 'else-if & Nested if',
    title: 'First Match Wins & Inner Checks',
    detail: 'else-if checks top-to-bottom and stops at the first true condition. Nested if runs inner checks only if the outer if is true.',
  },
  {
    id: 'l6-note-switch',
    yearOrTag: 'switch + break;',
    title: 'Menus & Fall-Through Trap',
    detail: 'switch matches one variable against case labels with default as backup. Always end each case with break; to prevent fall-through!',
  },
  {
    id: 'l6-note-ternary',
    yearOrTag: 'Ternary (? :)',
    title: 'Compact One-Line if-else',
    detail: 'Syntax: condition ? trueAction : falseAction; — "?" means if and ":" means else.',
  },
];

// Beginner-friendly Easy & Medium MCQs synced to Level 6: Priya Ka Faisla - Decision Making
export const LEVEL6_MCQS: McqQuestion[] = [
  {
    id: 'l6-mcq-1',
    difficulty: 'Easy',
    question: 'In a simple if statement (without else), what happens when the condition is false?',
    options: [
      'The program crashes with an error',
      'The if block is skipped and the program moves on',
      'The if block runs twice',
      'It prints 0 automatically',
    ],
    correctIndex: 1,
    explanation: 'Just like Priya staying silent if marks < 40, a plain if skips its block silently and continues after it.',
    xp: 20,
  },
  {
    id: 'l6-mcq-2',
    difficulty: 'Easy',
    question: 'How many branches execute in an if-else statement every time it runs?',
    options: ['Zero branches', 'Exactly one branch (either if or else)', 'Both branches', 'All branches twice'],
    correctIndex: 1,
    explanation: 'In if-else, either the if branch runs ("Party!") OR the else branch runs ("Devdas") — never both.',
    xp: 20,
  },
  {
    id: 'l6-mcq-3',
    difficulty: 'Easy',
    question: 'In an else-if ladder, what happens if the FIRST condition is true?',
    options: [
      'C still checks every other else-if below it',
      'C runs the first block and skips all remaining else-if and else blocks',
      'C only runs the final else block',
      'The compiler reports an error',
    ],
    correctIndex: 1,
    explanation: 'An else-if ladder checks top-to-bottom and stops at the very first true condition.',
    xp: 20,
  },
  {
    id: 'l6-mcq-4',
    difficulty: 'Easy',
    question: 'Which structure is best for Priya, Papa, and Mummy ALL agreeing one inside another?',
    options: ['switch-case', 'Nested if (if inside if)', 'Modulus %', 'printf() alone'],
    correctIndex: 1,
    explanation: 'Putting one if inside another is called nested if — inner checks only run when the outer if is true.',
    xp: 20,
  },
  {
    id: 'l6-mcq-5',
    difficulty: 'Medium',
    question: 'What happens in a switch-case block if you forget break; after case 1 when choice is 1?',
    options: [
      'Only case 1 prints and exits cleanly',
      'Nothing prints at all',
      'Fall-through occurs: case 1 runs and keeps running into case 2, case 3, etc.',
      'It jumps straight to default',
    ],
    correctIndex: 2,
    explanation: 'Without break;, execution falls through into the next cases — printing Movie, Park, AND Golgappe!',
    xp: 30,
  },
  {
    id: 'l6-mcq-6',
    difficulty: 'Easy',
    question: 'What is the purpose of default: inside a switch statement?',
    options: [
      'It runs before every case',
      'It acts as a backup plan when no case matches the value',
      'It declares a variable',
      'It replaces break;',
    ],
    correctIndex: 1,
    explanation: 'Just like "Ghar pe raho" when choice isn’t 1, 2, or 3, default runs when no case matches.',
    xp: 20,
  },
  {
    id: 'l6-mcq-7',
    difficulty: 'Medium',
    question: 'What does priya == 1 ? printf("Haan") : printf("Naa"); print when priya is 0?',
    options: ['Haan', 'Naa', 'HaanNaa', '0'],
    correctIndex: 1,
    explanation: 'In the ternary operator (? :), the condition priya == 1 is false (0), so the part after ":" runs and prints Naa.',
    xp: 30,
  },
  {
    id: 'l6-mcq-8',
    difficulty: 'Medium',
    question: 'When should you prefer switch over a long else-if ladder?',
    options: [
      'When checking one variable against many fixed constant options (like 1, 2, 3)',
      'When comparing decimal ranges like marks >= 40 && marks < 60',
      'When printing text only once',
      'Never — switch is slower to read',
    ],
    correctIndex: 0,
    explanation: 'switch is cleanest when matching a single integer or char variable against exact case values.',
    xp: 30,
  },
  {
    id: 'l6-mcq-9',
    difficulty: 'Easy',
    question: 'Which teaser topic comes right after Decision Making when Priya asks for 100 rounds around her house?',
    options: ['Pointers', 'Loops (for, while)', 'File Handling', 'Structures'],
    correctIndex: 1,
    explanation: 'Repeating the same action 100 times introduces Loops (for and while) in Level 7!',
    xp: 20,
  },
];

// Beginner-friendly Easy & Medium coding challenges powered by our upgraded control-flow cEvaluator
export const LEVEL6_CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'l6-c-if-else',
    difficulty: 'Easy',
    title: 'Challenge 1: Pass or Fail with if-else',
    prompt:
      'With int marks = 55;, write an if-else statement: if marks >= 40 print "Priya baat karegi", else print "Keep studying".',
    hint: 'Use if (marks >= 40) { printf("Priya baat karegi"); } else { printf("Keep studying"); }',
    starterCode: `#include <stdio.h>

int main() {
    int marks = 55;
    // Write your if-else condition below:
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int marks = 55;
    if (marks >= 40) {
        printf("Priya baat karegi");
    } else {
        printf("Keep studying");
    }
    return 0;
}`,
    expectedOutput: 'Priya baat karegi',
    requiredChecks: {
      mustInclude: ['if', 'else', 'marks >= 40'],
    },
    xp: 80,
  },
  {
    id: 'l6-c-switch-date',
    difficulty: 'Easy',
    title: 'Challenge 2: Date Menu with switch-case',
    prompt:
      'Given int choice = 2;, complete the switch block with case 1 ("Movie"), case 2 ("Park"), case 3 ("Golgappe"), and default ("Home") — remember break; on every case so only "Park" prints!',
    hint: 'Add break; at the end of case 1, case 2, and case 3 inside switch (choice) { ... }.',
    starterCode: `#include <stdio.h>

int main() {
    int choice = 2;
    switch (choice) {
        case 1: printf("Movie"); break;
        case 2: printf("Park");
        case 3: printf("Golgappe"); break;
        default: printf("Home");
    }
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int choice = 2;
    switch (choice) {
        case 1: printf("Movie"); break;
        case 2: printf("Park"); break;
        case 3: printf("Golgappe"); break;
        default: printf("Home");
    }
    return 0;
}`,
    expectedOutput: 'Park',
    requiredChecks: {
      mustInclude: ['switch', 'case 2', 'break;', 'default:'],
    },
    xp: 100,
  },
  {
    id: 'l6-c-ternary',
    difficulty: 'Medium',
    title: 'Challenge 3: One-Line Ternary Verdict',
    prompt:
      'With int priya = 1;, replace the comment with a single-line ternary statement (? :) that prints "Haan" if priya == 1, otherwise "Naa".',
    hint: 'Write: priya == 1 ? printf("Haan") : printf("Naa");',
    starterCode: `#include <stdio.h>

int main() {
    int priya = 1;
    // Write a single-line ternary statement using ? and :
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int priya = 1;
    priya == 1 ? printf("Haan") : printf("Naa");
    return 0;
}`,
    expectedOutput: 'Haan',
    requiredChecks: {
      mustInclude: ['?', ':'],
    },
    xp: 120,
  },
];

// Part A Puzzle: Match the Decision Making Progression from Simplest to Most Compact
export const LEVEL6_FLOW_ITEMS: TimelineItem[] = [
  {
    id: 'dm-if',
    label: 'if — Single Condition',
    eraHint: 'Step 1 (1 check)',
    description: 'Run code only when one condition is true; skip silently otherwise.',
    correctOrder: 0,
  },
  {
    id: 'dm-if-else',
    label: 'if-else — Yes / No Branch',
    eraHint: 'Step 2 (2 paths)',
    description: 'Choose cleanly between exactly two outcomes (Party vs Devdas).',
    correctOrder: 1,
  },
  {
    id: 'dm-else-if',
    label: 'else-if Ladder — Multiple Moods',
    eraHint: 'Step 3 (Many checks)',
    description: 'Check conditions top-to-bottom and stop at the first match.',
    correctOrder: 2,
  },
  {
    id: 'dm-nested',
    label: 'Nested if — Layered Approval',
    eraHint: 'Step 4 (if inside if)',
    description: 'Priya -> Papa -> Mummy: inner checks only run if outer checks pass.',
    correctOrder: 3,
  },
  {
    id: 'dm-switch',
    label: 'switch-case — Numbered Menu',
    eraHint: 'Step 5 (Options + break)',
    description: 'Match one variable against fixed choices with break; and default.',
    correctOrder: 4,
  },
  {
    id: 'dm-ternary',
    label: 'Ternary (? :) — One-Line Shortcut',
    eraHint: 'Step 6 (Pro 1-liner)',
    description: 'Compact if-else expression: condition ? truePart : falsePart.',
    correctOrder: 5,
  },
];

// Part B Puzzle: Assemble a clean switch-case date planner with break; and default
export const LEVEL6_SWITCH_ASSEMBLY_LINES: CodeAssemblyLine[] = [
  {
    id: 'l6-asm-var',
    code: 'int choice = 2;',
    roleHint: 'Store the selected menu number',
    correctOrder: 0,
  },
  {
    id: 'l6-asm-switch',
    code: 'switch (choice) {',
    roleHint: 'Start switching on the choice variable',
    correctOrder: 1,
  },
  {
    id: 'l6-asm-c1',
    code: '    case 1: printf("Movie"); break;',
    roleHint: 'Option 1 with break; to stop fall-through',
    correctOrder: 2,
  },
  {
    id: 'l6-asm-c2',
    code: '    case 2: printf("Park"); break;',
    roleHint: 'Option 2 (matches choice = 2)',
    correctOrder: 3,
  },
  {
    id: 'l6-asm-def',
    code: '    default: printf("Ghar pe raho");',
    roleHint: 'Backup branch if no case matches',
    correctOrder: 4,
  },
  {
    id: 'l6-asm-close',
    code: '}',
    roleHint: 'Close the switch block',
    correctOrder: 5,
  },
];

// Beginner-friendly 3-Round Boss Battle (Easy / Medium / Medium = 80 XP)
export const LEVEL6_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'l6-boss-r1',
    phase: 1,
    difficulty: 'Easy',
    roundLabel: 'Round 1',
    challengeTitle: 'Predict the Output',
    xp: 20,
    prompt: 'Trace the else-if ladder with mood = 1. What exact text gets printed?',
    clue: 'An else-if ladder stops at the very first true condition — even if later ones could be true!',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    int mood = 1;\n    if (mood == 1) printf("Happy");\n    else if (mood >= 1) printf("Busy");\n    else printf("Seen");\n    return 0;\n}`,
    options: ['Happy', 'HappyBusy', 'Busy', 'Seen'],
    correctIndex: 0,
    hitLine: 'Direct hit! +20 XP — the ladder stops at the very first true check and prints Happy!',
    missLine: 'Remember: else-if checks top-to-bottom and exits as soon as mood == 1 matches!',
  },
  {
    id: 'l6-boss-r2',
    phase: 2,
    difficulty: 'Medium',
    roundLabel: 'Round 2',
    challengeTitle: 'Find the Bug',
    xp: 30,
    prompt: 'When choice is 1, this program prints "MoviePark" instead of just "Movie"! What caused the fall-through on Line 6?',
    clue: 'Compare Line 6 with Line 7 — which keyword tells switch to stop after printing Movie?',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int choice = 1;',
      '    switch (choice) {',
      '        case 1: printf("Movie");',
      '        case 2: printf("Park"); break;',
      '    }',
      '    return 0;',
      '}',
    ],
    buggyLineNumber: 6,
    options: [
      'Add break; at the end of Line 6',
      'Change switch (choice) to if (choice)',
      'Remove case 2 entirely',
      'Change choice = 1 to choice = 2',
    ],
    correctIndex: 0,
    hitLine: 'Bug smashed! +30 XP — adding break; prevents fall-through into case 2!',
    missLine: 'Line 6 is missing break; so execution falls right through into case 2 ("Park").',
  },
  {
    id: 'l6-boss-r3',
    phase: 3,
    difficulty: 'Medium',
    roundLabel: 'Round 3',
    challengeTitle: 'Code Detective',
    xp: 30,
    prompt: 'Look at this nested if approval check. With priya = 1, papa = 0, mummy = 1, what prints?',
    clue: 'Trace from the outside in! If Papa says 0 (false), does C ever check Mummy?',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    int priya = 1, papa = 0, mummy = 1;\n    if (priya == 1) {\n        if (papa == 1) {\n            if (mummy == 1) printf("Shaadi!");\n        } else {\n            printf("Convince Papa");\n        }\n    }\n    return 0;\n}`,
    options: ['Shaadi!', 'Convince Papa', 'Nothing prints', 'Compiler Error'],
    correctIndex: 1,
    hitLine: 'Judge defeated! +30 XP — priya is 1 so we enter, papa is 0 so its else prints "Convince Papa"!',
    missLine: 'Trace step by step: priya == 1 is true, then papa == 1 is false, triggering the inner else ("Convince Papa").',
  },
];

export const LEVEL6_STAGE_META = [
  {
    id: 1 as const,
    title: 'Watch & Learn',
    shortTitle: 'Watch',
    hinglishSub: "Watch Priya Ka Faisla — C Decision Making",
    xp: 150,
  },
  {
    id: 2 as const,
    title: 'Decision Quiz',
    shortTitle: 'Quiz',
    hinglishSub: '9 Easy & Medium MCQs on if, else-if, switch & ? :',
    xp: 200,
  },
  {
    id: 3 as const,
    title: 'Coding Challenge',
    shortTitle: 'Code',
    hinglishSub: 'Build if-else, switch with break; & ternary code',
    xp: 300,
  },
  {
    id: 4 as const,
    title: 'Flow & Switch Puzzles',
    shortTitle: 'Puzzles',
    hinglishSub: 'Order decision tools and assemble a date menu',
    xp: 200,
  },
  {
    id: 5 as const,
    title: 'Decision Judge Boss',
    shortTitle: 'Boss',
    hinglishSub: '3 rounds: else-if, break trap & nested if',
    xp: 80,
  },
];

export const LEVEL6_CONTENT: LevelContent = {
  id: 6,
  title: 'Decision Making',
  shortTitle: 'Decisions',
  lessonTitle: 'Priya Ka Faisla — C Decision Making',
  videoSrc: LEVEL6_VIDEO_SRC,
  videoDurationSec: LEVEL6_VIDEO_DURATION_SEC,
  chapters: LEVEL6_CHAPTERS,
  keyNotes: LEVEL6_KEY_NOTES,
  mcqs: LEVEL6_MCQS,
  quizPassThreshold: 5,
  quizBadgeThreshold: 6,
  quizBadgeId: 'l6_decision_scholar',
  quizBadgeName: 'Branching Scholar',
  videoBadgeId: 'l6_video_explorer',
  videoBadgeName: 'Decision Story Watcher',
  codingBadgeId: 'l6_flow_smith',
  codingBadgeName: 'Control Flow Builder',
  puzzleBadgeId: 'l6_switch_architect',
  puzzleBadgeName: 'Switch Menu Architect',
  bossBadgeId: 'l6_decision_champion',
  bossBadgeName: 'Level 6 Champion',
  bossName: 'The Decision Judge',
  bossCodeTag: 'if?:',
  bossIntro:
    'The Decision Judge puts your branching logic on trial across 3 beginner-friendly rounds: else-if ladder (20 XP), missing break; bug (30 XP), and nested if trace (30 XP).',
  codingChallenges: LEVEL6_CODING_CHALLENGES,
  puzzleATabLabel: 'Part A: Decision Ladder',
  puzzleAHeading: 'Order Decision Tools from Simplest to Compact',
  puzzleASubtitle: 'Start with single if and finish with the one-line ternary (? :)',
  puzzleAItems: LEVEL6_FLOW_ITEMS,
  puzzleASeed: 6060,
  puzzleBTabLabel: 'Part B: Switch Date Menu',
  puzzleBHeading: 'Assemble the switch-case Date Planner',
  puzzleBSubtitle: 'Put all 6 lines in order with break; and default backup',
  puzzleBItems: LEVEL6_SWITCH_ASSEMBLY_LINES,
  puzzleBSeed: 6161,
  bossQuestions: LEVEL6_BOSS_QUESTIONS,
  stages: LEVEL6_STAGE_META,
};
