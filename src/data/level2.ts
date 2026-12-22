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
    eraTag: 'Tricky',
    summary: 'int truncates 3.9 to 3 and 7 / 2 yields 3. Explicit casting like (float)7 / 2 preserves 3.5.',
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

// Intentionally interleaved difficulty: Medium -> Easy -> Hard -> Easy -> Medium -> Hard -> Easy -> Hard -> Medium
export const LEVEL2_MCQS: McqQuestion[] = [
  {
    id: 'l2-mcq-1',
    difficulty: 'Medium',
    question: 'In the statement int a, b = 2, c; inside main(), which variable(s) are guaranteed to hold a known value?',
    options: [
      'All three: a = 2, b = 2, c = 2',
      'Only b holds 2; a and c hold garbage values',
      'a = 0, b = 2, c = 0',
      'Only a and b hold 2',
    ],
    correctIndex: 1,
    explanation: 'In C, = 2 applies strictly to b. Uninitialized local variables a and c contain unpredictable garbage values.',
    xp: 30,
  },
  {
    id: 'l2-mcq-2',
    difficulty: 'Easy',
    question: 'Which C data type is designed to hold a single character like A enclosed in single quotes?',
    options: ['int', 'float', 'char', 'string'],
    correctIndex: 2,
    explanation: 'char stores a single 1-byte character using single quotes (for example, char grade = \'A\';).',
    xp: 20,
  },
  {
    id: 'l2-mcq-3',
    difficulty: 'Hard',
    question: 'What will this snippet print?\n\nunsigned char c = 255;\nc = c + 1;\nprintf("%d", c);',
    options: ['256', '0', '-1', 'Compile error'],
    correctIndex: 1,
    explanation: 'An 8-bit unsigned char holds 0 to 255. Adding 1 overflows and wraps cleanly back around to 0.',
    xp: 40,
  },
  {
    id: 'l2-mcq-4',
    difficulty: 'Easy',
    question: 'Which of these variable names is INVALID in C?',
    options: ['_roll', 'marks2', 'total_score', '2marks'],
    correctIndex: 3,
    explanation: 'Identifiers in C may contain letters, digits, and underscores, but they can never begin with a digit.',
    xp: 20,
  },
  {
    id: 'l2-mcq-5',
    difficulty: 'Medium',
    question: 'What is the output of printf("%d %.1f", 7 / 2, (float)7 / 2);?',
    options: ['3.5 3.5', '3 3.0', '3 3.5', '4 3.5'],
    correctIndex: 2,
    explanation: '7 / 2 divides two ints and truncates to 3. Casting 7 to float forces floating-point division, giving 3.5.',
    xp: 30,
  },
  {
    id: 'l2-mcq-6',
    difficulty: 'Hard',
    question: 'A variable globalCount is declared outside main() with no value, and localCount is declared inside main() with no value. Which statement is true?',
    options: [
      'Both default to 0',
      'globalCount defaults to 0; localCount holds a garbage value',
      'localCount defaults to 0; globalCount holds a garbage value',
      'Both cause a compile error',
    ],
    correctIndex: 1,
    explanation: 'C zero-initializes global variables automatically, whereas uninitialized local variables inside functions contain garbage.',
    xp: 40,
  },
  {
    id: 'l2-mcq-7',
    difficulty: 'Easy',
    question: 'Which format specifier prints a float variable with exactly 2 digits after the decimal point?',
    options: ['%d', '%2c', '%.2f', '%s'],
    correctIndex: 2,
    explanation: '%.2f formats a floating-point value to display exactly two digits after the decimal point (e.g., 9.50).',
    xp: 20,
  },
  {
    id: 'l2-mcq-8',
    difficulty: 'Hard',
    question: 'Given char grade = \'A\'; what does printf("%c %d", grade, grade); output?',
    options: ['A A', '65 65', 'A 65', '65 A'],
    correctIndex: 2,
    explanation: 'Characters are stored numerically via ASCII. %c displays the symbol A while %d prints its ASCII code 65.',
    xp: 40,
  },
  {
    id: 'l2-mcq-9',
    difficulty: 'Medium',
    question: 'What happens if you declare const int DAYS = 7; and then write DAYS = 8; on the next line?',
    options: [
      'DAYS silently changes to 8',
      'The program prints 7 and ignores the line',
      'The compiler stops with an error',
      'DAYS becomes 15',
    ],
    correctIndex: 2,
    explanation: 'The const qualifier locks the variable as read-only, so attempting to reassign it causes a compile-time error.',
    xp: 30,
  },
];

// Mixed Easy, Medium, Hard coding challenges (Medium -> Easy -> Hard)
export const LEVEL2_CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'l2-c-cast',
    difficulty: 'Medium',
    title: 'Challenge 1: Precision Type Casting',
    prompt:
      'Fix the integer division trap below so 7 divided by 2 prints exactly 3.5 using explicit type casting (float)7 / 2 and %.1f.',
    hint: 'Change 7 / 2 to (float)7 / 2 and change %d to %.1f inside printf().',
    starterCode: `#include <stdio.h>

int main() {
    printf("%d", 7 / 2);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    printf("%.1f", (float)7 / 2);
    return 0;
}`,
    expectedOutput: '3.5',
    requiredChecks: {
      mustInclude: ['%.1f'],
      requireTypeCast: true,
    },
    xp: 100,
  },
  {
    id: 'l2-c-float',
    difficulty: 'Easy',
    title: 'Challenge 2: Formatted Float Price',
    prompt:
      'Declare a decimal variable float price = 9.5; and print exactly "Price: 9.50" using the %.2f format specifier.',
    hint: 'Write float price = 9.5; then printf("Price: %.2f", price);.',
    starterCode: `#include <stdio.h>

int main() {
    // Declare float price = 9.5;
    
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
    xp: 75,
  },
  {
    id: 'l2-c-swap',
    difficulty: 'Hard',
    title: 'Challenge 3: The Two-Glass Swap',
    prompt:
      'Swap the values of tea (1) and milk (2) using a third temporary variable (like temp) without hardcoding 2 and 1, then print "tea=2 milk=1".',
    hint: 'Add int temp = tea; tea = milk; milk = temp; before printing both variables with %d.',
    starterCode: `#include <stdio.h>

int main() {
    int tea = 1;
    int milk = 2;
    // Swap tea and milk using a third variable
    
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

// Tricky & Logical Boss Challenge — exact 3-round flow: 20 + 30 + 30 = 80 XP
export const LEVEL2_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'l2-boss-r1',
    phase: 1,
    difficulty: 'Hard',
    roundLabel: 'Round 1',
    challengeTitle: 'Predict the Output',
    xp: 20,
    prompt: 'Trace scope shadowing, unsigned overflow, and type casting carefully. What exact output does this print?',
    clue: 'Local x hides global x. An unsigned char wraps modulo 256 (255 + 2 = 257 -> 1), and (int)3.9 truncates toward zero.',
    codeSnippet: `#include <stdio.h>\n\nint x = 10;\n\nint main() {\n    int x = 5;\n    {\n        unsigned char c = 255;\n        c = c + 2;\n        printf("%d %d", x + c, (int)3.9);\n    }\n    return 0;\n}`,
    options: [
      '11 4',
      '6 4',
      '11 3',
      '6 3',
    ],
    correctIndex: 3,
    hitLine: 'Brilliant trace! +20 XP — local x (5) + wrapped c (1) = 6, and (int)3.9 truncates to 3!',
    missLine: 'Trapped by the vault! Re-check three things: which x is active, what 255 + 2 wraps to in unsigned char, and whether (int) rounds.',
  },
  {
    id: 'l2-boss-r2',
    phase: 2,
    difficulty: 'Hard',
    roundLabel: 'Round 2',
    challengeTitle: 'Find the Bug',
    xp: 30,
    prompt: 'This program compiles without errors, yet it fails to swap a and b and prints "10 10". Which line causes the logical bug?',
    clue: 'Trace the value stored inside a right after Line 5 runs — where did 5 go?',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int a = 5, b = 10;',
      '    a = b;',
      '    b = a;',
      '    printf("%d %d", a, b);',
      '    return 0;',
      '}',
    ],
    buggyLineNumber: 5,
    options: [
      'Line 4: a and b cannot be declared on the same line',
      'Line 5: Overwriting a = b destroys 5 before saving it in a temp variable',
      'Line 7: %d cannot print two variables inside one printf',
      'Line 8: return 0; resets both swapped variables',
    ],
    correctIndex: 1,
    hitLine: 'Sharp logic! +30 XP — Line 5 wipes out 5 immediately, so Line 6 simply copies 10 back into b!',
    missLine: 'Look at the exact moment the original value of a vanishes from memory.',
  },
  {
    id: 'l2-boss-r3',
    phase: 3,
    difficulty: 'Hard',
    roundLabel: 'Round 3',
    challengeTitle: 'Code Detective',
    xp: 30,
    prompt: 'Case File: Even though ratio is declared as a double, this program prints "3.0 100" instead of "3.5 100". Which fix solves the mystery?',
    clue: 'C evaluates the right side (7 / 2) BEFORE converting the result to fit into double ratio.',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    const int LIMIT = 100;',
      '    double ratio = 7 / 2;',
      '    printf("%.1f %d", ratio, LIMIT);',
      '    return 0;',
      '}',
    ],
    options: [
      'Change Line 5 to: double ratio = (double)7 / 2;',
      'Change Line 4 to: int LIMIT = 100;',
      'Change Line 6 to: printf("%d %d", ratio, LIMIT);',
      'Remove Line 1 so C enables decimal division',
    ],
    correctIndex: 0,
    hitLine: 'Case cracked! +30 XP — casting 7 to (double) forces floating division BEFORE assignment, shattering The Memory Vault Warden!',
    missLine: 'Remember: the problem happens while computing 7 / 2 on the right-hand side of Line 5.',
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
    title: 'Mixed Quiz (E/M/H)',
    shortTitle: 'Quiz',
    hinglishSub: '9 mixed Easy, Medium & Hard MCQs',
    xp: 270,
  },
  {
    id: 3 as const,
    title: 'Coding Challenge',
    shortTitle: 'Code',
    hinglishSub: 'Float formatting, casting & variable swap',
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
    title: 'Tricky Boss Battle',
    shortTitle: 'Boss',
    hinglishSub: '3 Logical Rounds: Output, Bug & Detective',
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
  quizPassThreshold: 6,
  quizBadgeThreshold: 7,
  quizBadgeId: 'l2_type_scholar',
  quizBadgeName: 'Data Type Tactician',
  videoBadgeId: 'l2_video_explorer',
  videoBadgeName: 'Memory Box Master',
  codingBadgeId: 'l2_code_alchemist',
  codingBadgeName: 'Type Cast Specialist',
  puzzleBadgeId: 'l2_swap_architect',
  puzzleBadgeName: 'Vault Architect',
  bossBadgeId: 'l2_vault_breaker',
  bossBadgeName: 'Level 2 Champion',
  bossName: 'The Memory Vault Warden',
  bossCodeTag: '0xFF',
  bossIntro:
    'The Memory Vault Warden guards Level 2 with tricky logic! Clear Predict the Output (20 XP), Find the Bug (30 XP), and Code Detective (30 XP).',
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
