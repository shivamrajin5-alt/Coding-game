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

export const LEVEL5_VIDEO_SRC = '/assets/aistudio/L5_Operators_7d8496af.mp4';
export const LEVEL5_VIDEO_DURATION_SEC = 217;

export const LEVEL5_CHAPTERS: VideoChapter[] = [
  {
    id: 'l5-hook',
    timeSeconds: 0,
    label: 'Intro: Total Love Calculation',
    eraTag: 'Story',
    summary: 'Ashish wants to add Priya’s 100 marks and his 50 marks together to find the total (150).',
  },
  {
    id: 'l5-operators-intro',
    timeSeconds: 15,
    label: 'Matchmaker Chacha: What Are Operators?',
    eraTag: 'Core Idea',
    summary: 'Operators (+, -, *, /, %) are special symbols that perform calculations on variables and values.',
  },
  {
    id: 'l5-expression',
    timeSeconds: 33,
    label: 'Expressions: a + b',
    eraTag: 'Expression',
    summary: 'With int a = 10; and int b = 5;, combining them with + forms the expression a + b = 15.',
  },
  {
    id: 'l5-arithmetic',
    timeSeconds: 44,
    label: 'Arithmetic Operators (+ - * /)',
    eraTag: 'Arithmetic',
    summary: 'Use + to add, - to subtract, * to multiply, and / to divide numbers cleanly.',
  },
  {
    id: 'l5-modulus',
    timeSeconds: 56,
    label: 'Modulus % (Samosa Remainder)',
    eraTag: 'Remainder %',
    summary: '10 % 3 gives remainder 1 — like sharing 10 samosas among 3 friends with 1 left for Chacha!',
  },
  {
    id: 'l5-int-div',
    timeSeconds: 66,
    label: 'Integer Division (10 / 3 = 3)',
    eraTag: 'Watch Out',
    summary: 'Dividing two ints drops the decimal part — so 10 / 3 outputs 3, not 3.33.',
  },
  {
    id: 'l5-relational',
    timeSeconds: 75,
    label: 'Relational Operators (> < == != >= <=)',
    eraTag: 'Compare',
    summary: 'Compare two values! In C, true returns 1 and false returns 0 (e.g. 100 > 50 is 1).',
  },
  {
    id: 'l5-eq-vs-assign',
    timeSeconds: 101,
    label: '= vs == (Assign vs Compare)',
    eraTag: 'Key Rule',
    summary: 'Single = puts a value inside a variable (love = 100;). Double == asks if two values are equal.',
  },
  {
    id: 'l5-logical',
    timeSeconds: 111,
    label: 'Logical Operators (&&, ||, !)',
    eraTag: 'Logic',
    summary: '&& needs BOTH true, || needs at least ONE true, and ! flips 1 to 0 or 0 to 1.',
  },
  {
    id: 'l5-compound',
    timeSeconds: 147,
    label: 'Compound Assignment (+=, -=, *=, /=, %=)',
    eraTag: 'Shortcuts',
    summary: 'Write love += 50; as a clean shortcut for love = love + 50; (100 becomes 150).',
  },
  {
    id: 'l5-inc-dec',
    timeSeconds: 161,
    label: 'Increment ++ & Decrement --',
    eraTag: '++ / --',
    summary: 'love++ adds 1 (100 -> 101) and love-- subtracts 1 (101 -> 100).',
  },
  {
    id: 'l5-precedence',
    timeSeconds: 172,
    label: 'Precedence & VIP Parentheses ()',
    eraTag: 'Priority',
    summary: '10 + 5 * 2 equals 20 because * runs first. Use (10 + 5) * 2 to get 30!',
  },
  {
    id: 'l5-outro',
    timeSeconds: 201,
    label: 'Recap & Level 5 Challenge',
    eraTag: 'Summary',
    summary: 'You unlocked Arithmetic, Relational, Logical, Assignment, and Precedence — ready to code!',
  },
];

export const LEVEL5_KEY_NOTES: ConceptNote[] = [
  {
    id: 'l5-note-arith',
    yearOrTag: 'Arithmetic & %',
    title: 'Math, Remainder & Integer Division',
    detail: '+, -, *, / do standard math. % returns the remainder (10 % 3 = 1). Integer division drops decimals (10 / 3 = 3).',
  },
  {
    id: 'l5-note-rel',
    yearOrTag: 'Relational (= vs ==)',
    title: 'True is 1, False is 0',
    detail: 'Use >, <, >=, <=, ==, != to compare. Never mix up single = (assign) with double == (compare equal).',
  },
  {
    id: 'l5-note-logic',
    yearOrTag: 'Logical (&& || !)',
    title: 'Combine Conditions Easily',
    detail: '&& (AND) is true only when both sides are true. || (OR) is true if either side is true. ! (NOT) flips the result.',
  },
  {
    id: 'l5-note-prec',
    yearOrTag: '+=, ++ & Priority',
    title: 'Shortcuts & VIP Parentheses ()',
    detail: 'love += 50 adds 50, love++ adds 1. Multiplication (*) runs before +, unless you wrap (10 + 5) * 2 in brackets!',
  },
];

// Easy to Medium MCQs directly tied to the Pyaar Ka Calculation — Operators video
export const LEVEL5_MCQS: McqQuestion[] = [
  {
    id: 'l5-mcq-1',
    difficulty: 'Easy',
    question: 'What does the modulus operator % give when you calculate 10 % 3?',
    options: ['3', '1', '3.33', '0'],
    correctIndex: 1,
    explanation: 'Just like sharing 10 samosas among 3 friends leaves 1 for Chacha, 10 % 3 returns the remainder 1.',
    xp: 20,
  },
  {
    id: 'l5-mcq-2',
    difficulty: 'Easy',
    question: 'What will printf("%d", 10 / 3); print in C integer division?',
    options: ['3.33', '3.5', '3', '1'],
    correctIndex: 2,
    explanation: 'When dividing two integers in C, the decimal part is dropped — so 10 / 3 prints 3.',
    xp: 20,
  },
  {
    id: 'l5-mcq-3',
    difficulty: 'Easy',
    question: 'In C relational operators (like 100 > 50), what values represent true and false?',
    options: ['true and false words', '1 (true) and 0 (false)', 'yes and no', '100 and 0'],
    correctIndex: 1,
    explanation: 'C uses 1 to represent true and 0 to represent false when comparing values.',
    xp: 20,
  },
  {
    id: 'l5-mcq-4',
    difficulty: 'Medium',
    question: 'What is the difference between love = 100 and love == 100?',
    options: [
      'Both do the exact same thing',
      'Single = assigns 100 to love; double == checks whether love is equal to 100',
      'Single = compares; double == assigns',
      'Double == adds 100 twice',
    ],
    correctIndex: 1,
    explanation: 'Single = stores a value ("put it inside"), while double == asks a question ("are they equal?").',
    xp: 30,
  },
  {
    id: 'l5-mcq-5',
    difficulty: 'Easy',
    question: 'If permission = 1 and time = 0, what is the result of permission && time?',
    options: ['1', '0', '2', '-1'],
    correctIndex: 1,
    explanation: 'AND (&&) requires BOTH conditions to be true (1). Since time is 0, the result is 0.',
    xp: 20,
  },
  {
    id: 'l5-mcq-6',
    difficulty: 'Medium',
    question: 'If permission = 1 and time = 0, what is the result of permission || time?',
    options: ['0', '1', '10', 'Compiler Error'],
    correctIndex: 1,
    explanation: 'OR (||) returns 1 (true) as long as at least ONE condition is true. Here permission is 1!',
    xp: 30,
  },
  {
    id: 'l5-mcq-7',
    difficulty: 'Easy',
    question: 'What is love += 50; a shorter way of writing?',
    options: ['love = 50;', 'love = love + 50;', 'love = love * 50;', 'love == 50;'],
    correctIndex: 1,
    explanation: '+= adds the right value to the variable and saves the updated total: love = love + 50;.',
    xp: 20,
  },
  {
    id: 'l5-mcq-8',
    difficulty: 'Easy',
    question: 'If int love = 100; and then you run love++;, what is the new value of love?',
    options: ['100', '99', '101', '200'],
    correctIndex: 2,
    explanation: 'The increment operator ++ increases a variable’s value by 1, turning 100 into 101.',
    xp: 20,
  },
  {
    id: 'l5-mcq-9',
    difficulty: 'Medium',
    question: 'What does the compiler print for printf("%d", 10 + 5 * 2);?',
    options: ['30', '20', '25', '17'],
    correctIndex: 1,
    explanation: 'Multiplication (*) has higher priority than addition (+), so 5 * 2 = 10 runs first, then 10 + 10 = 20!',
    xp: 30,
  },
];

// Beginner-friendly Easy & Medium coding challenges powered by our upgraded expression evaluator
export const LEVEL5_CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'l5-c-sum-mod',
    difficulty: 'Easy',
    title: 'Challenge 1: Sum & Samosa Remainder',
    prompt:
      'Given int a = 10; and int b = 3;, use the + operator and the % modulus operator inside printf() to print "Sum=13, Rem=1".',
    hint: 'Pass a + b and a % b into printf("Sum=%d, Rem=%d", a + b, a % b);.',
    starterCode: `#include <stdio.h>

int main() {
    int a = 10;
    int b = 3;
    // Print "Sum=13, Rem=1" using a + b and a % b:
    printf("Sum=%d, Rem=%d", 0, 0);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int a = 10;
    int b = 3;
    printf("Sum=%d, Rem=%d", a + b, a % b);
    return 0;
}`,
    expectedOutput: 'Sum=13, Rem=1',
    requiredChecks: {
      mustInclude: ['+', '%'],
    },
    xp: 80,
  },
  {
    id: 'l5-c-compound-inc',
    difficulty: 'Easy',
    title: 'Challenge 2: Boost Love with += and ++',
    prompt:
      'Start with int love = 100;. Add 50 using love += 50; and then add 1 more using love++; so the program prints "Love: 151".',
    hint: 'Write love += 50; on one line and love++; on the next line right above printf().',
    starterCode: `#include <stdio.h>

int main() {
    int love = 100;
    // 1) Add 50 using +=
    // 2) Add 1 using ++
    
    printf("Love: %d", love);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int love = 100;
    love += 50;
    love++;
    printf("Love: %d", love);
    return 0;
}`,
    expectedOutput: 'Love: 151',
    requiredChecks: {
      mustInclude: ['+=', '++'],
    },
    xp: 100,
  },
  {
    id: 'l5-c-precedence',
    difficulty: 'Medium',
    title: 'Challenge 3: VIP Brackets Precedence',
    prompt:
      'Currently 10 + 5 * 2 prints 20 because * runs first. Add parentheses ( ) around 10 + 5 so addition runs first and the program prints "Result: 30".',
    hint: 'Change int result = 10 + 5 * 2; to int result = (10 + 5) * 2;.',
    starterCode: `#include <stdio.h>

int main() {
    // Wrap 10 + 5 in parentheses ( ) so it equals 30:
    int result = 10 + 5 * 2;
    printf("Result: %d", result);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int result = (10 + 5) * 2;
    printf("Result: %d", result);
    return 0;
}`,
    expectedOutput: 'Result: 30',
    requiredChecks: {
      mustInclude: ['(10 + 5)'],
    },
    xp: 120,
  },
];

// Part A Puzzle: Rank operator priority from HIGHEST (first) to LOWEST (last)
export const LEVEL5_PRECEDENCE_ITEMS: TimelineItem[] = [
  {
    id: 'prec-parens',
    label: '( ) Parentheses — VIP Pass',
    eraHint: 'Priority 1 (Highest)',
    description: 'Always evaluated first — e.g. (10 + 5) * 2 runs 10 + 5 first.',
    correctOrder: 0,
  },
  {
    id: 'prec-inc',
    label: '++ / -- Increment & Decrement',
    eraHint: 'Priority 2',
    description: 'Updates a variable by +1 or -1 before arithmetic math.',
    correctOrder: 1,
  },
  {
    id: 'prec-mul',
    label: '*  /  % Multiply, Divide, Modulus',
    eraHint: 'Priority 3',
    description: 'Runs before addition and subtraction (so 5 * 2 happens before 10 +).',
    correctOrder: 2,
  },
  {
    id: 'prec-add',
    label: '+  - Add & Subtract',
    eraHint: 'Priority 4',
    description: 'Runs after *, /, and % unless wrapped inside parentheses.',
    correctOrder: 3,
  },
  {
    id: 'prec-assign',
    label: '=  +=  -= Assignment',
    eraHint: 'Priority 5 (Lowest)',
    description: 'Saves the final calculated result into the variable box last.',
    correctOrder: 4,
  },
];

// Part B Puzzle: Assemble the Love Score calculation program
export const LEVEL5_CALC_ASSEMBLY_LINES: CodeAssemblyLine[] = [
  {
    id: 'l5-asm-include',
    code: '#include <stdio.h>',
    roleHint: 'Header required for printf()',
    correctOrder: 0,
  },
  {
    id: 'l5-asm-main',
    code: 'int main() {',
    roleHint: 'Entry point of the C program',
    correctOrder: 1,
  },
  {
    id: 'l5-asm-init',
    code: '    int love = 100;',
    roleHint: 'Start Ashish’s love score at 100',
    correctOrder: 2,
  },
  {
    id: 'l5-asm-add',
    code: '    love += 50;',
    roleHint: 'Add Priya’s 50 marks with shortcut +=',
    correctOrder: 3,
  },
  {
    id: 'l5-asm-inc',
    code: '    love++;',
    roleHint: 'Bonus rose! Increase score by 1 to 151',
    correctOrder: 4,
  },
  {
    id: 'l5-asm-print',
    code: '    printf("%d", love);',
    roleHint: 'Print the final calculated score (151)',
    correctOrder: 5,
  },
];

// Beginner-friendly 3-Round Boss Battle (Easy / Easy / Medium, 20 + 30 + 30 = 80 XP)
export const LEVEL5_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'l5-boss-r1',
    phase: 1,
    difficulty: 'Easy',
    roundLabel: 'Round 1',
    challengeTitle: 'Predict the Output',
    xp: 20,
    prompt: 'What exact output does this integer division and modulus code print?',
    clue: '10 / 3 drops the decimal (gives 3), and 10 % 3 gives the leftover remainder (gives 1).',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    int a = 10, b = 3;\n    printf("%d %d", a / b, a % b);\n    return 0;\n}`,
    options: [
      '3.33 1',
      '3 1',
      '1 3',
      '3 0',
    ],
    correctIndex: 1,
    hitLine: 'Direct hit! +20 XP — integer division gives 3 and modulus gives remainder 1!',
    missLine: 'Remember: 10 / 3 drops decimals (3), and 10 % 3 leaves remainder 1.',
  },
  {
    id: 'l5-boss-r2',
    phase: 2,
    difficulty: 'Easy',
    roundLabel: 'Round 2',
    challengeTitle: 'Find the Bug',
    xp: 30,
    prompt: 'Ashish wants to CHECK if love is equal to 100 (printing 1 for true or 0 for false), but Line 5 accidentally uses the wrong operator! How do you fix Line 5?',
    clue: 'Single = assigns a value into love. Which operator compares two values for equality?',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int love = 100;',
      '    printf("%d", love = 100);',
      '    return 0;',
      '}',
    ],
    buggyLineNumber: 5,
    options: [
      'Change love = 100 to love == 100',
      'Change love = 100 to love += 100',
      'Change %d to %f',
      'Remove int from Line 4',
    ],
    correctIndex: 0,
    hitLine: 'Bug smashed! +30 XP — == checks equality, while = assigns a new value!',
    missLine: 'Look at Line 5: single = assigns instead of comparing. Use == to check equality!',
  },
  {
    id: 'l5-boss-r3',
    phase: 3,
    difficulty: 'Medium',
    roundLabel: 'Round 3',
    challengeTitle: 'Code Detective',
    xp: 30,
    prompt: 'With permission p = 1 and time t = 0, trace the parentheses and logical operators carefully. What does printf() output?',
    clue: 'First check (p || t) -> (1 || 0) is 1. Next check !t -> !0 is 1. Finally 1 && 1 is...',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    int p = 1, t = 0;\n    printf("%d", (p || t) && !t);\n    return 0;\n}`,
    options: [
      '0',
      '1',
      '2',
      'Compiler Error',
    ],
    correctIndex: 1,
    hitLine: 'Oracle defeated! +30 XP — (1 || 0) is 1 and !0 is 1, so 1 && 1 outputs 1!',
    missLine: 'Break it into small steps: (p || t) is 1, !t flips 0 to 1, and 1 && 1 equals 1.',
  },
];

export const LEVEL5_STAGE_META = [
  {
    id: 1 as const,
    title: 'Watch & Learn',
    shortTitle: 'Watch',
    hinglishSub: 'Watch Pyaar Ka Calculation — C Operators',
    xp: 150,
  },
  {
    id: 2 as const,
    title: 'Operators Quiz',
    shortTitle: 'Quiz',
    hinglishSub: '9 Easy & Medium MCQs on math, logic & priority',
    xp: 200,
  },
  {
    id: 3 as const,
    title: 'Coding Challenge',
    shortTitle: 'Code',
    hinglishSub: 'Practice + %, +=, ++ and ( ) parentheses',
    xp: 300,
  },
  {
    id: 4 as const,
    title: 'Priority & Code Puzzles',
    shortTitle: 'Puzzles',
    hinglishSub: 'Rank operator priority and build a score booster',
    xp: 200,
  },
  {
    id: 5 as const,
    title: 'Operator Oracle Boss',
    shortTitle: 'Boss',
    hinglishSub: '3 Easy & Medium rounds: / %, == bug & logic',
    xp: 80,
  },
];

export const LEVEL5_CONTENT: LevelContent = {
  id: 5,
  title: 'Operators & Expressions',
  shortTitle: 'Operators',
  lessonTitle: 'Pyaar Ka Calculation — Operators & Expressions',
  videoSrc: LEVEL5_VIDEO_SRC,
  videoDurationSec: LEVEL5_VIDEO_DURATION_SEC,
  chapters: LEVEL5_CHAPTERS,
  keyNotes: LEVEL5_KEY_NOTES,
  mcqs: LEVEL5_MCQS,
  quizPassThreshold: 5,
  quizBadgeThreshold: 6,
  quizBadgeId: 'l5_operator_scholar',
  quizBadgeName: 'Expression Scholar',
  videoBadgeId: 'l5_video_explorer',
  videoBadgeName: 'Operator Story Watcher',
  codingBadgeId: 'l5_calc_smith',
  codingBadgeName: 'Calculation Builder',
  puzzleBadgeId: 'l5_priority_architect',
  puzzleBadgeName: 'Precedence Architect',
  bossBadgeId: 'l5_operator_champion',
  bossBadgeName: 'Level 5 Champion',
  bossName: 'The Operator Oracle',
  bossCodeTag: '+=%',
  bossIntro:
    'The Operator Oracle tests your beginner calculation skills across 3 friendly rounds! Clear Predict the Output (20 XP), Find the Bug (30 XP), and Code Detective (30 XP).',
  codingChallenges: LEVEL5_CODING_CHALLENGES,
  puzzleATabLabel: 'Part A: Operator Priority',
  puzzleAHeading: 'Rank Operators from Highest to Lowest Priority',
  puzzleASubtitle: 'Place VIP parentheses ( ) at the top and assignment = at the bottom',
  puzzleAItems: LEVEL5_PRECEDENCE_ITEMS,
  puzzleASeed: 5050,
  puzzleBTabLabel: 'Part B: Score Calculator',
  puzzleBHeading: 'Assemble the Love Score Program',
  puzzleBSubtitle: 'Arrange all 6 lines using += 50 and ++ to print 151',
  puzzleBItems: LEVEL5_CALC_ASSEMBLY_LINES,
  puzzleBSeed: 9090,
  bossQuestions: LEVEL5_BOSS_QUESTIONS,
  stages: LEVEL5_STAGE_META,
};
