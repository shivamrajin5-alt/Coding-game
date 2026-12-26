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

export const LEVEL7_VIDEO_SRC = '/assets/aistudio/L7_Loops_84b0a607.mp4';
export const LEVEL7_VIDEO_DURATION_SEC = 175;

export const LEVEL7_CHAPTERS: VideoChapter[] = [
  {
    id: 'l7-hook',
    timeSeconds: 0,
    label: "Hook: 100 Chakkar Around Priya's House",
    eraTag: 'Story',
    summary: 'Priya sets a challenge: take 100 rounds around her house before she agrees to talk!',
  },
  {
    id: 'l7-intro',
    timeSeconds: 9,
    label: 'What Is a Loop in C?',
    eraTag: 'Core Idea',
    summary: 'Repeating the same action over and over without copy-pasting 100 printf() lines is called a Loop.',
  },
  {
    id: 'l7-for',
    timeSeconds: 17,
    label: 'Part 1: The for Loop (Known Count)',
    eraTag: 'for',
    summary: 'Best when you know the exact count (1 to 100): start (c = 1), stop condition (c <= 100), and update (c++).',
  },
  {
    id: 'l7-while',
    timeSeconds: 37,
    label: 'Part 2: The while Loop (Unknown Count)',
    eraTag: 'while',
    summary: 'Checks condition first (sawal, fir kaam). Runs 0 times if initially false, and needs an update to avoid an infinite loop.',
  },
  {
    id: 'l7-do-while',
    timeSeconds: 69,
    label: 'Part 3: The do-while Loop (At Least Once)',
    eraTag: 'do-while',
    summary: "Papa's rule (kaam, fir sawal): executes at least 1 time before checking the condition, ending with a semicolon ;.",
  },
  {
    id: 'l7-exam-tip',
    timeSeconds: 83,
    label: 'Exam Tip: while vs do-while',
    eraTag: 'Tip',
    summary: 'Remember the golden rule: while = condition first, then work; do-while = work first, then condition.',
  },
  {
    id: 'l7-break',
    timeSeconds: 91,
    label: 'Part 4: break (Exit Loop Immediately)',
    eraTag: 'break',
    summary: 'When Papa brings the dog at round 50, break stops the entire loop immediately — no waiting for 100!',
  },
  {
    id: 'l7-continue',
    timeSeconds: 104,
    label: 'Part 5: continue (Skip Only This Turn)',
    eraTag: 'continue',
    summary: 'Skip unlucky round 13 cleanly while keeping the loop alive for rounds 14, 15, and beyond.',
  },
  {
    id: 'l7-break-continue-recap',
    timeSeconds: 116,
    label: 'Recap: break vs continue',
    eraTag: 'Compare',
    summary: 'break = shut down the entire loop; continue = skip just the current iteration.',
  },
  {
    id: 'l7-nested',
    timeSeconds: 122,
    label: 'Part 6: Nested Loops (Loop Inside Loop)',
    eraTag: 'Nested',
    summary: '7 days x 100 rounds per day = 700 total rounds! Outer loop tracks days, inner loop tracks rounds.',
  },
  {
    id: 'l7-recap',
    timeSeconds: 142,
    label: 'Complete Loop Cheat Sheet',
    eraTag: 'Summary',
    summary: 'Known count -> for; condition-first -> while; at least once -> do-while; stop -> break; skip -> continue.',
  },
  {
    id: 'l7-teaser',
    timeSeconds: 155,
    label: 'Next Level Teaser: Star Rangoli Patterns',
    eraTag: 'Preview',
    summary: 'Priya asks for a star-triangle rangoli — setting up Level 8: Pattern Programming with nested loops!',
  },
];

export const LEVEL7_KEY_NOTES: ConceptNote[] = [
  {
    id: 'l7-note-for',
    yearOrTag: 'for (init; cond; upd)',
    title: 'Use for When Count Is Known',
    detail: 'Three parts separated by semicolons: where to start (int c = 1), when to keep going (c <= 100), and how to step (c++).',
  },
  {
    id: 'l7-note-while-do',
    yearOrTag: 'while vs do-while',
    title: 'Check First vs Run At Least Once',
    detail: 'while checks the condition first (0 runs if false). do { ... } while (cond); runs once before checking and ends with a semicolon ;.',
  },
  {
    id: 'l7-note-break-cont',
    yearOrTag: 'break & continue',
    title: 'Emergency Exit vs Single-Turn Skip',
    detail: 'break stops and exits the entire loop right away. continue skips only the rest of the current round and jumps to the next iteration.',
  },
  {
    id: 'l7-note-nested',
    yearOrTag: 'Nested Loops',
    title: 'Outer x Inner Multiplication',
    detail: 'Putting one loop inside another multiplies total work: an outer 7-day loop and inner 100-round loop runs 7 x 100 = 700 times.',
  },
];

// Beginner-friendly Easy & Medium MCQs synced directly to L7_Loops_84b0a607.mp4
export const LEVEL7_MCQS: McqQuestion[] = [
  {
    id: 'l7-mcq-1',
    difficulty: 'Easy',
    question: 'Why did Ashish use a loop instead of writing printf("Chakkar"); 100 times?',
    options: [
      'C only allows 10 printf() calls in a file',
      'Loops repeat the same block of code automatically without copy-pasting',
      'Loops automatically double every variable',
      'printf() cannot run without a loop',
    ],
    correctIndex: 1,
    explanation: 'Repeating the same task many times cleanly with a few lines of code is the exact purpose of a loop.',
    xp: 20,
  },
  {
    id: 'l7-mcq-2',
    difficulty: 'Easy',
    question: 'In for (int c = 1; c <= 100; c++), what does the middle part (c <= 100) control?',
    options: [
      'Where the loop starts',
      'The condition that keeps the loop running up to 100',
      'How fast the CPU runs',
      'What gets printed on the screen',
    ],
    correctIndex: 1,
    explanation: 'Part 1 (c = 1) is the start, Part 2 (c <= 100) is the keep-going condition, and Part 3 (c++) adds 1 each round.',
    xp: 20,
  },
  {
    id: 'l7-mcq-3',
    difficulty: 'Easy',
    question: 'When the exact number of repetitions is unknown (e.g. walk until Priya looks out the window), which loop fits best?',
    options: ['while loop', 'switch-case', 'ternary (? :)', '#include directive'],
    correctIndex: 0,
    explanation: 'When you know the condition to continue rather than the exact count (10 rounds or 500), while is the natural choice.',
    xp: 20,
  },
  {
    id: 'l7-mcq-4',
    difficulty: 'Medium',
    question: 'Suppose priya_dikhi = 1 before while (priya_dikhi == 0) starts. How many rounds will Ashish walk?',
    options: ['1 round', '100 rounds', '0 rounds (body does not run at all)', 'Infinite rounds'],
    correctIndex: 2,
    explanation: 'while follows "condition first, work second" — since priya_dikhi == 0 is already false, the loop executes 0 times.',
    xp: 30,
  },
  {
    id: 'l7-mcq-5',
    difficulty: 'Medium',
    question: 'What happens if you forget to update the loop counter inside a while loop (e.g. missing c++ when c = 1 and c <= 5)?',
    options: [
      'The compiler automatically adds c++',
      'The loop stops after 1 round',
      'It causes an infinite loop that never ends on its own',
      'c resets to 0 automatically',
    ],
    correctIndex: 2,
    explanation: 'If the condition variable never changes, c <= 5 remains true forever, creating an infinite loop.',
    xp: 30,
  },
  {
    id: 'l7-mcq-6',
    difficulty: 'Easy',
    question: 'Under Papa’s do-while rule, how many times does the loop body run even if the condition is false from the start?',
    options: ['0 times', 'At least 1 time', '2 times', 'Until break is typed'],
    correctIndex: 1,
    explanation: 'do-while runs the body first and checks the condition afterward ("kaam, fir sawal"), guaranteeing at least 1 execution.',
    xp: 20,
  },
  {
    id: 'l7-mcq-7',
    difficulty: 'Easy',
    question: 'Which punctuation mark MUST come right after while (condition) at the end of a do-while loop?',
    options: ['Colon :', 'Semicolon ;', 'Comma ,', 'Question mark ?'],
    correctIndex: 1,
    explanation: 'Unlike for and while headers, do { ... } while (condition); always ends with a semicolon ;.',
    xp: 20,
  },
  {
    id: 'l7-mcq-8',
    difficulty: 'Medium',
    question: 'Inside a loop from 11 to 15, round 13 triggers continue;. What gets printed for rounds 11 through 15?',
    options: [
      '11 12 (loop stops completely)',
      '11 12 13 14 15',
      '11 12 14 15 (only 13 is skipped)',
      'Only 13',
    ],
    correctIndex: 2,
    explanation: 'continue skips only the current round (13) and moves on to 14 and 15, whereas break would exit the whole loop.',
    xp: 30,
  },
  {
    id: 'l7-mcq-9',
    difficulty: 'Medium',
    question: 'In a nested loop: outer loop runs 7 days (din = 1..7) and inner loop runs 100 rounds (c = 1..100). Total rounds?',
    options: ['107', '700', '100', '7'],
    correctIndex: 1,
    explanation: 'For each of the 7 outer days, the inner loop runs all 100 rounds: 7 x 100 = 700 total chakkar!',
    xp: 30,
  },
];

// Hands-on Easy & Medium coding challenges powered by our loop-enabled cEvaluator
export const LEVEL7_CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'l7-c-for-rounds',
    difficulty: 'Easy',
    title: 'Challenge 1: 5 Warm-Up Rounds with for',
    prompt:
      'Write a for loop with int c starting at 1 up to 5 (c <= 5) and print "%d " on each round so the output is: 1 2 3 4 5',
    hint: 'Write: for (int c = 1; c <= 5; c++) { printf("%d ", c); }',
    starterCode: `#include <stdio.h>

int main() {
    // Write a for loop to print 1 2 3 4 5
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    for (int c = 1; c <= 5; c++) {
        printf("%d ", c);
    }
    return 0;
}`,
    expectedOutput: '1 2 3 4 5',
    requiredChecks: {
      mustInclude: ['for'],
    },
    xp: 80,
  },
  {
    id: 'l7-c-while-count',
    difficulty: 'Easy',
    title: 'Challenge 2: Safe while Loop Counter',
    prompt:
      'Using int c = 1;, complete the while loop to print 1 2 3 4. Remember to update c++ inside the loop so it does not loop forever!',
    hint: 'Inside while (c <= 4), print "%d " with c and add c++; on the next line.',
    starterCode: `#include <stdio.h>

int main() {
    int c = 1;
    while (c <= 4) {
        printf("%d ", c);
        // Update c so this does not become an infinite loop
    }
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int c = 1;
    while (c <= 4) {
        printf("%d ", c);
        c++;
    }
    return 0;
}`,
    expectedOutput: '1 2 3 4',
    requiredChecks: {
      mustInclude: ['while'],
    },
    xp: 100,
  },
  {
    id: 'l7-c-nested-days',
    difficulty: 'Medium',
    title: "Challenge 3: Priya's 2-Day Nested Loop",
    prompt:
      'Use an outer for loop (int din = 1; din <= 2; din++) and an inner for loop (int c = 1; c <= 3; c++) to print "Day %d Round %d\\n" for all 6 rounds.',
    hint: 'Put for (int c = 1; c <= 3; c++) { printf("Day %d Round %d\\n", din, c); } inside the din loop.',
    starterCode: `#include <stdio.h>

int main() {
    for (int din = 1; din <= 2; din++) {
        // Write inner for loop for c = 1 to 3 printing "Day %d Round %d\\n"
        
    }
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    for (int din = 1; din <= 2; din++) {
        for (int c = 1; c <= 3; c++) {
            printf("Day %d Round %d\\n", din, c);
        }
    }
    return 0;
}`,
    expectedOutput: 'Day 1 Round 1\nDay 1 Round 2\nDay 1 Round 3\nDay 2 Round 1\nDay 2 Round 2\nDay 2 Round 3',
    requiredChecks: {
      mustInclude: ['for', 'din', 'c'],
      requireNewline: true,
    },
    xp: 120,
  },
];

// Part A Puzzle: Order the 6 Loop Concepts in exact lesson progression
export const LEVEL7_LOOP_FLOW_ITEMS: TimelineItem[] = [
  {
    id: 'lp-for',
    label: 'for Loop — Known Count (1..100)',
    eraHint: 'Step 1 (for)',
    description: 'Start, stop condition, and update all on one clean header line.',
    correctOrder: 0,
  },
  {
    id: 'lp-while',
    label: 'while Loop — Check Condition First',
    eraHint: 'Step 2 (while)',
    description: 'Sawal, fir kaam: checks condition before entering; runs 0 times if false.',
    correctOrder: 1,
  },
  {
    id: 'lp-do-while',
    label: 'do-while — Run At Least Once',
    eraHint: 'Step 3 (do-while)',
    description: 'Kaam, fir sawal: executes body first, checks condition after with trailing ;.',
    correctOrder: 2,
  },
  {
    id: 'lp-break',
    label: 'break — Stop Entire Loop Early',
    eraHint: 'Step 4 (break)',
    description: 'Papa brings the dog at round 50: exits the entire loop immediately.',
    correctOrder: 3,
  },
  {
    id: 'lp-continue',
    label: 'continue — Skip Current Iteration Only',
    eraHint: 'Step 5 (continue)',
    description: 'Skips unlucky round 13 cleanly and continues straight to round 14.',
    correctOrder: 4,
  },
  {
    id: 'lp-nested',
    label: 'Nested Loop — 7 Days x 100 Rounds',
    eraHint: 'Step 6 (Nested)',
    description: 'Outer loop inside inner loop creates 700 rounds and unlocks Star Patterns!',
    correctOrder: 5,
  },
];

// Part B Puzzle: Assemble the Unlucky-13 Skipper Loop with continue;
export const LEVEL7_LOOP_ASSEMBLY_LINES: CodeAssemblyLine[] = [
  {
    id: 'l7-asm-for',
    code: 'for (int c = 11; c <= 15; c++) {',
    roleHint: 'Count rounds from 11 through 15',
    correctOrder: 0,
  },
  {
    id: 'l7-asm-if',
    code: '    if (c == 13) {',
    roleHint: 'Detect unlucky round 13',
    correctOrder: 1,
  },
  {
    id: 'l7-asm-cont',
    code: '        continue;',
    roleHint: 'Skip only round 13 and move to c = 14',
    correctOrder: 2,
  },
  {
    id: 'l7-asm-if-end',
    code: '    }',
    roleHint: 'Close the if block',
    correctOrder: 3,
  },
  {
    id: 'l7-asm-print',
    code: '    printf("%d ", c);',
    roleHint: 'Print safe round numbers (11 12 14 15)',
    correctOrder: 4,
  },
  {
    id: 'l7-asm-for-end',
    code: '}',
    roleHint: 'Close the for loop',
    correctOrder: 5,
  },
];

// Beginner-friendly 3-Round Boss Battle (20 + 30 + 30 = 80 XP)
export const LEVEL7_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'l7-boss-r1',
    phase: 1,
    difficulty: 'Easy',
    roundLabel: 'Round 1',
    challengeTitle: 'Predict the Output',
    xp: 20,
    prompt: 'With papa_khush = 1 already true, what does this do-while loop print?',
    clue: 'Remember Papa’s rule: do-while does the work FIRST, then asks the condition afterward!',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    int papa_khush = 1;\n    do {\n        printf("Chakkar ");\n    } while (papa_khush == 0);\n    return 0;\n}`,
    options: ['Nothing prints', 'Chakkar (printed once)', 'Infinite Chakkar', 'Compiler Error'],
    correctIndex: 1,
    hitLine: 'Direct hit! +20 XP — do-while always runs at least once before checking while (papa_khush == 0);!',
    missLine: 'do-while runs the body first, prints "Chakkar " once, then sees papa_khush == 0 is false and stops.',
  },
  {
    id: 'l7-boss-r2',
    phase: 2,
    difficulty: 'Medium',
    roundLabel: 'Round 2',
    challengeTitle: 'Find the Bug',
    xp: 30,
    prompt: 'This while loop prints "1 1 1 1..." forever as an infinite loop! Why does it hang inside Line 5?',
    clue: 'Check whether variable c ever gets closer to stopping c <= 3.',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int c = 1;',
      '    while (c <= 3) {',
      '        printf("%d ", c);',
      '    }',
      '    return 0;',
      '}',
    ],
    buggyLineNumber: 5,
    options: [
      'Missing c++; inside the loop, so c stays 1 forever',
      'c = 1 should start at 0',
      'while cannot compare numbers with <=',
      'printf() is not allowed inside while',
    ],
    correctIndex: 0,
    hitLine: 'Bug smashed! +30 XP — adding c++; lets c reach 2, 3, and 4 to exit cleanly!',
    missLine: 'Without updating c (adding c++; inside the braces), c stays 1 forever and c <= 3 never turns false.',
  },
  {
    id: 'l7-boss-r3',
    phase: 3,
    difficulty: 'Medium',
    roundLabel: 'Round 3',
    challengeTitle: 'Code Detective',
    xp: 30,
    prompt: 'Trace both continue and break carefully in this loop from 1 to 5. What gets printed?',
    clue: 'At i = 2 it skips printing; at i = 4 it exits the whole loop BEFORE printing!',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i == 2) continue;\n        if (i == 4) break;\n        printf("%d ", i);\n    }\n    return 0;\n}`,
    options: ['1 2 3 4', '1 3', '1 3 5', '1 2 3'],
    correctIndex: 1,
    hitLine: 'Champion strike! +30 XP — 1 prints, 2 skips via continue, 3 prints, and 4 triggers break!',
    missLine: 'Trace i: 1 prints -> 2 hits continue (skipped) -> 3 prints -> 4 hits break (loop exits, 5 never runs). Output: 1 3.',
  },
];

export const LEVEL7_STAGE_META = [
  {
    id: 1 as const,
    title: 'Watch & Learn',
    shortTitle: 'Watch',
    hinglishSub: 'Watch Ashish Ke 100 Chakkar — Loops in C',
    xp: 150,
  },
  {
    id: 2 as const,
    title: 'Loops Quiz',
    shortTitle: 'Quiz',
    hinglishSub: '9 Easy & Medium MCQs on for, while, do-while, break & continue',
    xp: 200,
  },
  {
    id: 3 as const,
    title: 'Coding Challenge',
    shortTitle: 'Code',
    hinglishSub: 'Write for, while & nested loop C programs',
    xp: 300,
  },
  {
    id: 4 as const,
    title: 'Loop Puzzles',
    shortTitle: 'Puzzles',
    hinglishSub: 'Order loop flow tools and assemble the round-13 skipper',
    xp: 200,
  },
  {
    id: 5 as const,
    title: 'Infinite Looper Boss',
    shortTitle: 'Boss',
    hinglishSub: '3 rounds: do-while, infinite loop bug & break/continue trace',
    xp: 80,
  },
];

export const LEVEL7_CONTENT: LevelContent = {
  id: 7,
  title: 'Loops & Iterations',
  shortTitle: 'Loops',
  lessonTitle: 'Ashish Ke 100 Chakkar — Loops in C',
  videoSrc: LEVEL7_VIDEO_SRC,
  videoDurationSec: LEVEL7_VIDEO_DURATION_SEC,
  chapters: LEVEL7_CHAPTERS,
  keyNotes: LEVEL7_KEY_NOTES,
  mcqs: LEVEL7_MCQS,
  quizPassThreshold: 5,
  quizBadgeThreshold: 6,
  quizBadgeId: 'l7_loop_scholar',
  quizBadgeName: 'Iteration Scholar',
  videoBadgeId: 'l7_video_explorer',
  videoBadgeName: 'Loop Story Watcher',
  codingBadgeId: 'l7_iteration_smith',
  codingBadgeName: 'Loop Builder',
  puzzleBadgeId: 'l7_loop_architect',
  puzzleBadgeName: 'Loop Flow Architect',
  bossBadgeId: 'l7_loop_champion',
  bossBadgeName: 'Level 7 Champion',
  bossName: 'The Infinite Looper',
  bossCodeTag: 'for{}',
  bossIntro:
    'The Infinite Looper tests your iteration mastery across 3 beginner-friendly rounds: do-while 1-run rule (20 XP), infinite while loop bug (30 XP), and break vs continue trace (30 XP).',
  codingChallenges: LEVEL7_CODING_CHALLENGES,
  puzzleATabLabel: 'Part A: Loop Progression',
  puzzleAHeading: 'Order Loop Tools from Counting to Nested',
  puzzleASubtitle: 'Start with for (known count) and finish with Nested Loops (7 x 100 = 700)',
  puzzleAItems: LEVEL7_LOOP_FLOW_ITEMS,
  puzzleASeed: 7070,
  puzzleBTabLabel: 'Part B: Round 13 Skipper',
  puzzleBHeading: 'Assemble the Unlucky-13 continue Loop',
  puzzleBSubtitle: 'Put all 6 lines in exact order so 13 skips while 11, 12, 14, and 15 print',
  puzzleBItems: LEVEL7_LOOP_ASSEMBLY_LINES,
  puzzleBSeed: 7171,
  bossQuestions: LEVEL7_BOSS_QUESTIONS,
  stages: LEVEL7_STAGE_META,
};
