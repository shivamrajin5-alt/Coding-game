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

export const LEVEL2_VIDEO_SRC = '/assets/aistudio/L2_Variables_Video_3bab2128.mp4';
export const LEVEL2_VIDEO_DURATION_SEC = 262;

export const LEVEL2_CHAPTERS: VideoChapter[] = [
  {
    id: 'l2-intro',
    timeSeconds: 0,
    label: 'Intro: The Piggy Bank Problem',
    eraTag: 'Story',
    summary: 'How can a computer remember changing amounts like money in a piggy bank?',
  },
  {
    id: 'l2-what-var',
    timeSeconds: 15,
    label: 'What Is a Variable?',
    eraTag: 'Core Idea',
    summary: 'A variable is a named box in memory holding a value that can vary over time.',
  },
  {
    id: 'l2-declare',
    timeSeconds: 28,
    label: 'Declaration, Assignment & Init',
    eraTag: 'Syntax',
    summary: 'Create a box (int x;), store a value (x = 50;), or do both at once (int y = 5;).',
  },
  {
    id: 'l2-update',
    timeSeconds: 47,
    label: 'Updating & Overwriting Values',
    eraTag: 'Memory',
    summary: 'Assigning a new value replaces the old one. Multiple declarations only initialize specified variables.',
  },
  {
    id: 'l2-garbage',
    timeSeconds: 69,
    label: 'Garbage Values',
    eraTag: 'Watch Out',
    summary: 'Uninitialized local variables hold unpredictable leftover bytes — never trust an empty local box.',
  },
  {
    id: 'l2-rules',
    timeSeconds: 88,
    label: 'Variable Naming Rules',
    eraTag: 'Rules',
    summary: 'Use letters, digits, and underscores. Never start with a digit, skip spaces, avoid keywords, and respect case sensitivity.',
  },
  {
    id: 'l2-int',
    timeSeconds: 102,
    label: 'Integer Type (int & %d)',
    eraTag: '4 Bytes',
    summary: 'int stores whole numbers (typically 4 bytes, about -2.1B to +2.1B) and prints with %d.',
  },
  {
    id: 'l2-float-double',
    timeSeconds: 113,
    label: 'Decimals: float & double',
    eraTag: 'Precision',
    summary: 'float gives ~6-7 digits (4 bytes, %.2f) while double offers ~15 digits (8 bytes, %lf).',
  },
  {
    id: 'l2-char',
    timeSeconds: 126,
    label: 'Characters & ASCII (char)',
    eraTag: '1 Byte',
    summary: 'char stores one character in single quotes and holds its ASCII code underneath (e.g. A is 65).',
  },
  {
    id: 'l2-string-bool',
    timeSeconds: 138,
    label: 'Strings & Booleans',
    eraTag: 'Text & Logic',
    summary: 'Use char arrays with %s for words, and stdbool.h for bool (true prints as 1).',
  },
  {
    id: 'l2-modifiers',
    timeSeconds: 157,
    label: 'short, long & unsigned',
    eraTag: 'Modifiers',
    summary: 'Resize integer boxes with short/long long, and drop negatives with unsigned (%u) to double the positive ceiling.',
  },
  {
    id: 'l2-overflow',
    timeSeconds: 166,
    label: 'Integer Overflow Wrap-Around',
    eraTag: 'Edge Case',
    summary: 'unsigned char wraps from 255 + 1 back to 0. Signed integer overflow is undefined behavior — avoid it.',
  },
  {
    id: 'l2-sizeof',
    timeSeconds: 176,
    label: 'Measuring Memory with sizeof',
    eraTag: 'Operator',
    summary: 'sizeof(type) reports byte size with %zu and may vary across compilers and hardware.',
  },
  {
    id: 'l2-const',
    timeSeconds: 183,
    label: 'Constants: const & #define',
    eraTag: 'Immutable',
    summary: 'Lock values permanently with const (triggers compile error on change) or #define (no semicolon).',
  },
  {
    id: 'l2-casting',
    timeSeconds: 199,
    label: 'Type Conversion & Casting',
    eraTag: 'Casting',
    summary: 'int drops decimals like 3.9 to 3, and 7 / 2 gives 3 unless you cast one number like (float)7 / 2.',
  },
  {
    id: 'l2-scope',
    timeSeconds: 216,
    label: 'Local vs Global Scope',
    eraTag: 'Scope',
    summary: 'Local variables live inside their function. Global variables are visible everywhere and default to 0.',
  },
  {
    id: 'l2-swap',
    timeSeconds: 229,
    label: 'The Two-Glass Swap Challenge',
    eraTag: 'Logic',
    summary: 'Swapping two variables requires a temporary third variable so neither value gets overwritten.',
  },
  {
    id: 'l2-recap',
    timeSeconds: 245,
    label: 'Format Specifier Recap',
    eraTag: 'Summary',
    summary: 'Quick review: int (%d), float (%f), char (%c), and string (%s).',
  },
];

export const LEVEL2_KEY_NOTES: ConceptNote[] = [
  {
    id: 'l2-note-boxes',
    yearOrTag: 'Variables & Init',
    title: 'Named memory boxes',
    detail: 'Declare with a type, initialize before reading to avoid garbage values, and remember = copies right into left.',
  },
  {
    id: 'l2-note-types',
    yearOrTag: 'Sizes & Specifiers',
    title: 'Match type with specifier',
    detail: 'int uses %d (4B), float uses %f (4B), double uses %lf (8B), char uses %c (1B, ASCII A=65), and string uses %s.',
  },
  {
    id: 'l2-note-traps',
    yearOrTag: 'Overflow & Casting',
    title: 'Watch out for silent traps',
    detail: 'unsigned char 255 + 1 wraps to 0. Integer division 7 / 2 equals 3 until you cast one side like (float)7 / 2.',
  },
  {
    id: 'l2-note-scope',
    yearOrTag: 'Scope & Swapping',
    title: 'Protect values & scope',
    detail: 'Use const to lock values, global variables default to 0, and always use a third temp box when swapping two variables.',
  },
];

// Mixed Easy and Medium MCQs for beginners: Easy -> Medium -> Easy -> Medium -> Easy -> Easy -> Medium -> Easy -> Medium
export const LEVEL2_MCQS: McqQuestion[] = [
  {
    id: 'l2-mcq-1',
    difficulty: 'Easy',
    question: 'Which C data type stores whole numbers without a decimal point (like 25 or -10)?',
    options: ['float', 'int', 'char', 'double'],
    correctIndex: 1,
    explanation: 'int (integer) stores whole numbers such as 25, 0, or -10, and prints using %d.',
    xp: 20,
  },
  {
    id: 'l2-mcq-2',
    difficulty: 'Medium',
    question: 'What value will this short program print?\n\nint age = 15;\nage = 20;\nprintf("%d", age);',
    options: ['15', '20', '35', 'age'],
    correctIndex: 1,
    explanation: 'Assigning age = 20 overwrites the previous value 15, so printf("%d", age) displays 20.',
    xp: 30,
  },
  {
    id: 'l2-mcq-3',
    difficulty: 'Easy',
    question: 'Which C data type holds a single character like A enclosed in single quotes?',
    options: ['int', 'float', 'char', 'string'],
    correctIndex: 2,
    explanation: 'char stores a single 1-byte character using single quotes (for example, char grade = \'A\';).',
    xp: 20,
  },
  {
    id: 'l2-mcq-4',
    difficulty: 'Medium',
    question: 'In the line int a, b = 5; inside main(), which variable has a known starting value?',
    options: [
      'Both a and b hold 5',
      'Only b holds 5; a is not initialized yet',
      'a holds 0 and b holds 5',
      'Neither variable holds 5',
    ],
    correctIndex: 1,
    explanation: '= 5 only applies to b. In C, uninitialized local variables like a hold random leftover garbage values.',
    xp: 30,
  },
  {
    id: 'l2-mcq-5',
    difficulty: 'Easy',
    question: 'Which of these variable names is INVALID in C?',
    options: ['_roll', 'marks2', 'total_score', '2marks'],
    correctIndex: 3,
    explanation: 'Variable names in C can use letters, digits, and underscores, but they can never start with a digit.',
    xp: 20,
  },
  {
    id: 'l2-mcq-6',
    difficulty: 'Easy',
    question: 'Which format specifier prints a float variable with 2 digits after the decimal point?',
    options: ['%d', '%c', '%.2f', '%s'],
    correctIndex: 2,
    explanation: '%.2f formats a floating-point decimal to display two digits after the decimal point (e.g., 9.50).',
    xp: 20,
  },
  {
    id: 'l2-mcq-7',
    difficulty: 'Medium',
    question: 'Which keyword prevents a variable from being changed after you assign its value?',
    options: ['var', 'const', 'fixed', 'change'],
    correctIndex: 1,
    explanation: 'const marks a variable as read-only, so trying to modify it later causes a compiler error.',
    xp: 30,
  },
  {
    id: 'l2-mcq-8',
    difficulty: 'Easy',
    question: 'Which C type stores decimal numbers with higher precision (about 15 digits, 8 bytes)?',
    options: ['short', 'char', 'double', 'bool'],
    correctIndex: 2,
    explanation: 'double uses 8 bytes to give much higher decimal precision (~15 digits) than float.',
    xp: 20,
  },
  {
    id: 'l2-mcq-9',
    difficulty: 'Medium',
    question: 'To swap the values of two variables tea and milk without losing either value, what do you need?',
    options: [
      'A third temporary variable (like temp)',
      'Two printf statements',
      'The const keyword on both variables',
      'A char array',
    ],
    correctIndex: 0,
    explanation: 'Just like pouring tea and milk between two glasses, a third empty temp variable saves the first value safely.',
    xp: 30,
  },
];

// Gentle Easy and Medium coding challenges (Easy -> Easy -> Medium)
export const LEVEL2_CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'l2-c-int',
    difficulty: 'Easy',
    title: 'Challenge 1: Your Score Variable',
    prompt:
      'Set the integer variable score to 95 so the program prints exactly "Score: 95" using %d.',
    hint: 'Change 0 to 95 in int score = 95; inside main().',
    starterCode: `#include <stdio.h>

int main() {
    int score = 0;
    printf("Score: %d", score);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int score = 95;
    printf("Score: %d", score);
    return 0;
}`,
    expectedOutput: 'Score: 95',
    requiredChecks: {
      requireVariable: { name: 'score', value: 95 },
      mustInclude: ['int', '%d'],
    },
    xp: 75,
  },
  {
    id: 'l2-c-float',
    difficulty: 'Easy',
    title: 'Challenge 2: Formatted Float Price',
    prompt:
      'Declare a decimal variable float price = 9.5; and print "Price: 9.50" using the %.2f format specifier.',
    hint: 'Write float price = 9.5; then printf("Price: %.2f", price);.',
    starterCode: `#include <stdio.h>

int main() {
    // Declare float price = 9.5;
    
    printf("Price: %.2f", price);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    float price = 9.5;
    printf("Price: %.2f", price);
    return 0;
}`,
    expectedOutput: 'Price: 9.50',
    requiredChecks: {
      mustInclude: ['float', 'price', '%.2f'],
    },
    xp: 100,
  },
  {
    id: 'l2-c-swap',
    difficulty: 'Medium',
    title: 'Challenge 3: Guided Two-Glass Swap',
    prompt:
      'Swap tea (1) and milk (2) using a temporary variable temp by following the 3 steps in the editor so it prints "tea=2 milk=1".',
    hint: 'Uncomment or type: int temp = tea; tea = milk; milk = temp;',
    starterCode: `#include <stdio.h>

int main() {
    int tea = 1;
    int milk = 2;
    // Step 1: int temp = tea;
    // Step 2: tea = milk;
    // Step 3: milk = temp;
    
    printf("tea=%d milk=%d", tea, milk);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int tea = 1;
    int milk = 2;
    int temp = tea;
    tea = milk;
    milk = temp;
    printf("tea=%d milk=%d", tea, milk);
    return 0;
}`,
    expectedOutput: 'tea=2 milk=1',
    requiredChecks: {
      requireTempSwap: true,
      mustInclude: ['%d'],
    },
    xp: 125,
  },
];

export const LEVEL2_TYPE_ORDER_ITEMS: TimelineItem[] = [
  {
    id: 'dt-char',
    label: 'char (1 byte)',
    eraHint: 'Smallest',
    description: 'Stores one ASCII character like \'A\' (65).',
    correctOrder: 0,
  },
  {
    id: 'dt-bool',
    label: 'bool (1 byte, stdbool.h)',
    eraHint: 'True / False',
    description: 'Holds true (1) or false (0) for logical flags.',
    correctOrder: 1,
  },
  {
    id: 'dt-short',
    label: 'short int (2 bytes)',
    eraHint: 'Small Int',
    description: 'Compact integer box for smaller whole numbers.',
    correctOrder: 2,
  },
  {
    id: 'dt-int',
    label: 'int (4 bytes)',
    eraHint: 'Standard Int',
    description: 'Default whole-number box (~-2.1B to +2.1B).',
    correctOrder: 3,
  },
  {
    id: 'dt-float',
    label: 'float (4 bytes decimal)',
    eraHint: '6–7 Digits',
    description: 'Single-precision decimal box printed with %f.',
    correctOrder: 4,
  },
  {
    id: 'dt-double',
    label: 'double (8 bytes decimal)',
    eraHint: '~15 Digits',
    description: 'Double-precision decimal box printed with %lf.',
    correctOrder: 5,
  },
  {
    id: 'dt-longlong',
    label: 'long long int (8 bytes)',
    eraHint: 'Huge Int',
    description: 'Massive whole-number box printed with %lld.',
    correctOrder: 6,
  },
];

export const LEVEL2_SWAP_ASSEMBLY_LINES: CodeAssemblyLine[] = [
  {
    id: 'l2-asm-init',
    code: 'int tea = 1, milk = 2, temp;',
    roleHint: 'Create both glasses and an empty temp glass',
    correctOrder: 0,
  },
  {
    id: 'l2-asm-save',
    code: 'temp = tea;',
    roleHint: 'Save tea safely before overwriting it',
    correctOrder: 1,
  },
  {
    id: 'l2-asm-move1',
    code: 'tea = milk;',
    roleHint: 'Pour milk into the tea variable',
    correctOrder: 2,
  },
  {
    id: 'l2-asm-move2',
    code: 'milk = temp;',
    roleHint: 'Pour the saved tea into the milk variable',
    correctOrder: 3,
  },
  {
    id: 'l2-asm-print',
    code: 'printf("tea=%d milk=%d", tea, milk);',
    roleHint: 'Display the swapped result',
    correctOrder: 4,
  },
  {
    id: 'l2-asm-return',
    code: 'return 0;',
    roleHint: 'Signal clean completion',
    correctOrder: 5,
  },
];

// Beginner-friendly Boss Challenge — exact 3-round flow: 20 + 30 + 30 = 80 XP (Easy -> Easy -> Medium)
export const LEVEL2_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'l2-boss-r1',
    phase: 1,
    difficulty: 'Easy',
    roundLabel: 'Round 1',
    challengeTitle: 'Predict the Output',
    xp: 20,
    prompt: 'A variable holds one value at a time. What exact output will this program print?',
    clue: 'Follow coins line by line: it starts at 10, then gets updated to 25.',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    int coins = 10;\n    coins = 25;\n    printf("Coins: %d", coins);\n    return 0;\n}`,
    options: [
      'Coins: 10',
      'Coins: 35',
      'Coins: 25',
      'Coins: %d',
    ],
    correctIndex: 2,
    hitLine: 'Direct hit! +20 XP — setting coins = 25 replaces the old 10, so it prints Coins: 25.',
    missLine: 'Shield block! Hint: assigning a new value replaces the old value stored inside coins.',
  },
  {
    id: 'l2-boss-r2',
    phase: 2,
    difficulty: 'Easy',
    roundLabel: 'Round 2',
    challengeTitle: 'Find the Bug',
    xp: 30,
    prompt: 'This program fails to compile because of a locked variable. Which line causes the error?',
    clue: 'Look at Line 4 — MAX is declared as const, so it cannot be changed later.',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    const int MAX = 100;',
      '    MAX = 200;',
      '    printf("%d", MAX);',
      '    return 0;',
      '}',
    ],
    buggyLineNumber: 5,
    options: [
      'Line 4: const int MAX = 100; is not allowed',
      'Line 5: You cannot overwrite a const variable after declaring it',
      'Line 6: %d cannot print MAX',
      'Line 7: return 0; must be removed',
    ],
    correctIndex: 1,
    hitLine: 'Great catch! +30 XP — const locks MAX to 100, so trying to change it on Line 5 triggers a compile error.',
    missLine: 'Look at Line 5 — MAX was declared with const, which means read-only!',
  },
  {
    id: 'l2-boss-r3',
    phase: 3,
    difficulty: 'Medium',
    roundLabel: 'Round 3',
    challengeTitle: 'Code Detective',
    xp: 30,
    prompt: 'Case File: price is a float (9.5), but printf uses %d and prints the wrong result. Which fix prints 9.50 properly?',
    clue: 'Match the float variable with a floating-point specifier like %.2f on Line 5.',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    float price = 9.5;',
      '    printf("Price: %d", price);',
      '    return 0;',
      '}',
    ],
    options: [
      'Change %d on Line 5 to %.2f',
      'Change float on Line 4 to char',
      'Remove #include <stdio.h>',
      'Change 9.5 to "9.5"',
    ],
    correctIndex: 0,
    hitLine: 'Case cracked! +30 XP — %.2f matches float variables cleanly and defeats The Memory Vault Warden!',
    missLine: 'Remember: %d is only for whole int values — float decimals need %.2f.',
  },
];

export const LEVEL2_STAGE_META = [
  {
    id: 1 as const,
    title: 'Watch & Learn',
    shortTitle: 'Watch',
    hinglishSub: 'Watch the Variables & Data Types lesson',
    xp: 150,
  },
  {
    id: 2 as const,
    title: 'Mixed Quiz',
    shortTitle: 'Quiz',
    hinglishSub: '9 beginner Easy & Medium MCQs',
    xp: 270,
  },
  {
    id: 3 as const,
    title: 'Coding Challenge',
    shortTitle: 'Code',
    hinglishSub: 'Integer box, float formatting & variable swap',
    xp: 300,
  },
  {
    id: 4 as const,
    title: 'Data & Swap Puzzles',
    shortTitle: 'Puzzles',
    hinglishSub: 'Sort data sizes and assemble a swap',
    xp: 200,
  },
  {
    id: 5 as const,
    title: 'Boss Challenge',
    shortTitle: 'Boss',
    hinglishSub: '3 Rounds: Output, Bug & Detective',
    xp: 80,
  },
];

export const LEVEL2_CONTENT: LevelContent = {
  id: 2,
  title: 'Variables & Data Types',
  shortTitle: 'Variables',
  lessonTitle: 'Variables & Data Types (Animated Lesson)',
  videoSrc: LEVEL2_VIDEO_SRC,
  videoDurationSec: LEVEL2_VIDEO_DURATION_SEC,
  chapters: LEVEL2_CHAPTERS,
  keyNotes: LEVEL2_KEY_NOTES,
  mcqs: LEVEL2_MCQS,
  quizPassThreshold: 5,
  quizBadgeThreshold: 7,
  quizBadgeId: 'l2_type_scholar',
  quizBadgeName: 'Data Type Tactician',
  videoBadgeId: 'l2_video_explorer',
  videoBadgeName: 'Memory Box Master',
  codingBadgeId: 'l2_code_alchemist',
  codingBadgeName: 'Variable Specialist',
  puzzleBadgeId: 'l2_swap_architect',
  puzzleBadgeName: 'Vault Architect',
  bossBadgeId: 'l2_vault_breaker',
  bossBadgeName: 'Level 2 Champion',
  bossName: 'The Memory Vault Warden',
  bossCodeTag: '0xFF',
  bossIntro:
    'The Memory Vault Warden challenges your Level 2 skills! Clear Predict the Output (20 XP), Find the Bug (30 XP), and Code Detective (30 XP).',
  codingChallenges: LEVEL2_CODING_CHALLENGES,
  puzzleATabLabel: 'Part A: Data Type Sizes',
  puzzleAHeading: 'Sort Data Types by Size & Precision',
  puzzleASubtitle: 'Special Challenge · Arrange from smallest 1-byte types to largest 8-byte types',
  puzzleAItems: LEVEL2_TYPE_ORDER_ITEMS,
  puzzleASeed: 2048,
  puzzleBTabLabel: 'Part B: Swap Assembly',
  puzzleBHeading: 'Assemble the Two-Glass Swap Logic',
  puzzleBSubtitle: 'Code Assembly · Arrange all 6 lines so tea and milk swap without losing either value',
  puzzleBItems: LEVEL2_SWAP_ASSEMBLY_LINES,
  puzzleBSeed: 4096,
  bossQuestions: LEVEL2_BOSS_QUESTIONS,
  stages: LEVEL2_STAGE_META,
};
