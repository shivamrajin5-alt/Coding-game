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

export const LEVEL3_VIDEO_SRC = '/assets/aistudio/Token_Love_Letter_5e7799f6.mp4';
export const LEVEL3_VIDEO_DURATION_SEC = 136;

export const LEVEL3_CHAPTERS: VideoChapter[] = [
  {
    id: 'l3-hook',
    timeSeconds: 0,
    label: 'Intro: The Rejected Letter',
    eraTag: 'Story',
    summary: 'Ashish writes a love letter, but the Compiler rejects it because the tokens are written wrong.',
  },
  {
    id: 'l3-five-tokens',
    timeSeconds: 18,
    label: 'One Line, Five Tokens',
    eraTag: 'Overview',
    summary: 'Look at int pyaar = 100; — C breaks this single line into 5 smallest meaningful pieces called tokens.',
  },
  {
    id: 'l3-keyword',
    timeSeconds: 33,
    label: 'Token 1: Keyword (int)',
    eraTag: '32 Keywords',
    summary: 'Keywords are reserved C words whose meaning is fixed by the language. C has 32 keywords you cannot rename.',
  },
  {
    id: 'l3-identifier',
    timeSeconds: 52,
    label: 'Token 2: Identifier (pyaar)',
    eraTag: 'Naming Rules',
    summary: 'Identifiers are names you pick. Use no spaces (mera_pyaar), never start with a digit, and never reuse a keyword.',
  },
  {
    id: 'l3-operator',
    timeSeconds: 77,
    label: 'Token 3: Operator (=)',
    eraTag: 'Assignment',
    summary: 'The = operator links value to variable by copying the right-side value into the left-side variable.',
  },
  {
    id: 'l3-constant',
    timeSeconds: 92,
    label: 'Token 4: Constant (100)',
    eraTag: 'Fixed Value',
    summary: 'A constant is a fixed literal value like 100 — it always stays 100 and never shifts on its own.',
  },
  {
    id: 'l3-semicolon',
    timeSeconds: 104,
    label: 'Token 5: Semicolon (;)',
    eraTag: 'Full Stop',
    summary: 'The semicolon ; marks the end of a C statement. Forgetting it triggers a compiler syntax error.',
  },
  {
    id: 'l3-recap',
    timeSeconds: 115,
    label: 'Compiler Approval & Recap',
    eraTag: 'Summary',
    summary: 'Tokens are the smallest building blocks of C. When every token is valid, the Compiler accepts your program.',
  },
];

export const LEVEL3_KEY_NOTES: ConceptNote[] = [
  {
    id: 'l3-note-tokens',
    yearOrTag: '5 Building Blocks',
    title: 'Smallest meaningful pieces',
    detail: 'int pyaar = 100; contains 5 tokens: Keyword (int), Identifier (pyaar), Operator (=), Constant (100), and Semicolon (;).',
  },
  {
    id: 'l3-note-keywords',
    yearOrTag: '32 Keywords',
    title: 'Reserved words fixed by C',
    detail: 'Words like int, float, char, and return belong to C. You cannot change their meaning or use them as variable names.',
  },
  {
    id: 'l3-note-identifiers',
    yearOrTag: 'Naming Rules',
    title: 'Clean identifier names',
    detail: 'No spaces (use mera_pyaar instead of mera pyaar), never start with a digit (2pyaar is invalid), and avoid keywords.',
  },
  {
    id: 'l3-note-assign-end',
    yearOrTag: '= , 100 & ;',
    title: 'Connect, store, and end',
    detail: 'The = operator stores the constant on the right into the identifier on the left, and ; closes the statement like a full stop.',
  },
];

// Beginner-friendly Easy & Medium MCQs matching the Token ka Love Letter lesson
export const LEVEL3_MCQS: McqQuestion[] = [
  {
    id: 'l3-mcq-1',
    difficulty: 'Easy',
    question: 'In C programming, what is a "token"?',
    options: [
      'A password used to open your editor',
      'The smallest meaningful building block of a C program',
      'Only numbers written inside printf()',
      'A special folder where header files live',
    ],
    correctIndex: 1,
    explanation: 'Just like words and punctuation in a letter, tokens are the smallest meaningful pieces the C compiler reads.',
    xp: 20,
  },
  {
    id: 'l3-mcq-2',
    difficulty: 'Easy',
    question: 'How many tokens are in the statement int pyaar = 100; shown in the lesson?',
    options: ['3 tokens', '4 tokens', '5 tokens', '6 tokens'],
    correctIndex: 2,
    explanation: 'It splits into 5 tokens: int (Keyword), pyaar (Identifier), = (Operator), 100 (Constant), and ; (Semicolon).',
    xp: 20,
  },
  {
    id: 'l3-mcq-3',
    difficulty: 'Medium',
    question: 'In the line int pyaar = 100;, what kind of token is int?',
    options: ['Identifier', 'Constant', 'Keyword', 'Operator'],
    correctIndex: 2,
    explanation: 'int is a reserved C Keyword whose meaning is fixed by the compiler — you cannot rename or redefine it.',
    xp: 30,
  },
  {
    id: 'l3-mcq-4',
    difficulty: 'Easy',
    question: 'How many reserved keywords does C have (as taught in the lesson)?',
    options: ['16 keywords', '32 keywords', '64 keywords', '100 keywords'],
    correctIndex: 1,
    explanation: 'Standard C has 32 reserved keywords (such as int, float, char, const, and return) with fixed rules.',
    xp: 20,
  },
  {
    id: 'l3-mcq-5',
    difficulty: 'Medium',
    question: 'Which identifier name follows all of C’s naming rules from the lesson?',
    options: ['mera pyaar', '2pyaar', 'int', 'mera_pyaar'],
    correctIndex: 3,
    explanation: 'mera_pyaar uses letters and an underscore with no spaces, does not start with a digit, and is not a keyword.',
    xp: 30,
  },
  {
    id: 'l3-mcq-6',
    difficulty: 'Medium',
    question: 'What role does the = operator play in int pyaar = 100;?',
    options: [
      'It checks if two letters look equal',
      'It assigns the right-side value (100) into the left-side variable (pyaar)',
      'It ends the entire C program',
      'It deletes the constant 100',
    ],
    correctIndex: 1,
    explanation: 'The assignment operator = acts like a connection storing the value on the right into the identifier on the left.',
    xp: 30,
  },
  {
    id: 'l3-mcq-7',
    difficulty: 'Easy',
    question: 'In int pyaar = 100;, which token is a Constant ("fixed value")?',
    options: ['int', 'pyaar', '=', '100'],
    correctIndex: 3,
    explanation: '100 is a fixed numeric constant — its value is always 100 and never changes by itself.',
    xp: 20,
  },
  {
    id: 'l3-mcq-8',
    difficulty: 'Medium',
    question: 'What happens if you forget the semicolon ; at the end of int pyaar = 100?',
    options: [
      'C automatically adds a period for you',
      'The program runs twice as fast',
      'The compiler reports an error because ; is the statement’s full stop',
      'pyaar becomes a keyword',
    ],
    correctIndex: 2,
    explanation: 'In C, the semicolon ; acts like a full stop telling the compiler the statement is complete. Missing it causes a syntax error.',
    xp: 30,
  },
];

// Gentle Easy & Medium Token Coding Challenges
export const LEVEL3_CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'l3-c-semicolon',
    difficulty: 'Easy',
    title: 'Challenge 1: Fix the Missing Full Stop (;)',
    prompt:
      'The compiler rejected this line because the semicolon token ; is missing after 100. Add ; to declare int love = 100; and print 100.',
    hint: 'Add a semicolon ; right at the end of int love = 100;',
    starterCode: `#include <stdio.h>

int main() {
    int love = 100
    printf("%d", love);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int love = 100;
    printf("%d", love);
    return 0;
}`,
    expectedOutput: '100',
    requiredChecks: {
      requireVariable: { name: 'love', value: 100 },
      mustInclude: ['int', 'love', '=', ';'],
    },
    xp: 75,
  },
  {
    id: 'l3-c-identifier',
    difficulty: 'Easy',
    title: 'Challenge 2: Fix the Identifier Space Rule',
    prompt:
      'Spaces are illegal inside a C identifier! Rename my score to my_score (with an underscore) set to 100 so it prints "Score: 100".',
    hint: 'Write int my_score = 100; and print my_score inside printf("Score: %d", my_score);.',
    starterCode: `#include <stdio.h>

int main() {
    // Fix the space in the variable name:
    int my score = 100;
    printf("Score: %d", my score);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int my_score = 100;
    printf("Score: %d", my_score);
    return 0;
}`,
    expectedOutput: 'Score: 100',
    requiredChecks: {
      requireVariable: { name: 'my_score', value: 100 },
      mustInclude: ['int', 'my_score', ';'],
    },
    xp: 100,
  },
  {
    id: 'l3-c-all-tokens',
    difficulty: 'Medium',
    title: 'Challenge 3: Build All 5 Tokens Together',
    prompt:
      'Write a complete statement using all 5 tokens: int (Keyword), max_hearts (Identifier), = (Operator), 100 (Constant), and ; (Semicolon), then print "Hearts: 100".',
    hint: 'Inside main(), write: int max_hearts = 100; followed by printf("Hearts: %d", max_hearts);',
    starterCode: `#include <stdio.h>

int main() {
    // Declare int max_hearts = 100;
    
    printf("Hearts: %d", max_hearts);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int max_hearts = 100;
    printf("Hearts: %d", max_hearts);
    return 0;
}`,
    expectedOutput: 'Hearts: 100',
    requiredChecks: {
      requireVariable: { name: 'max_hearts', value: 100 },
      mustInclude: ['int', 'max_hearts', '=', '100', ';'],
    },
    xp: 125,
  },
];

// Part A Puzzle: Put the 5 tokens of `int pyaar = 100;` in exact left-to-right order
export const LEVEL3_TOKEN_ORDER_ITEMS: TimelineItem[] = [
  {
    id: 'tok-keyword',
    label: 'int (Keyword)',
    eraHint: 'Token 1',
    description: 'Reserved C keyword specifying the whole-number data type (1 of 32 keywords).',
    correctOrder: 0,
  },
  {
    id: 'tok-identifier',
    label: 'pyaar (Identifier)',
    eraHint: 'Token 2',
    description: 'Valid user-chosen variable name — no spaces, no starting digit, not a keyword.',
    correctOrder: 1,
  },
  {
    id: 'tok-operator',
    label: '= (Operator)',
    eraHint: 'Token 3',
    description: 'Assignment operator connecting and storing the right value into the left identifier.',
    correctOrder: 2,
  },
  {
    id: 'tok-constant',
    label: '100 (Constant)',
    eraHint: 'Token 4',
    description: 'Fixed numeric constant value that stays 100.',
    correctOrder: 3,
  },
  {
    id: 'tok-semicolon',
    label: '; (Semicolon)',
    eraHint: 'Token 5',
    description: 'Statement terminator ("full stop") telling the compiler this line is finished.',
    correctOrder: 4,
  },
];

// Part B Puzzle: Assemble a clean C program that passes the compiler
export const LEVEL3_ASSEMBLY_LINES: CodeAssemblyLine[] = [
  {
    id: 'l3-asm-include',
    code: '#include <stdio.h>',
    roleHint: 'Load standard input/output functions',
    correctOrder: 0,
  },
  {
    id: 'l3-asm-main',
    code: 'int main() {',
    roleHint: 'Keyword int + entry identifier main()',
    correctOrder: 1,
  },
  {
    id: 'l3-asm-decl',
    code: '    int pyaar = 100;',
    roleHint: 'All 5 tokens: keyword, identifier, =, constant, ;',
    correctOrder: 2,
  },
  {
    id: 'l3-asm-print',
    code: '    printf("Value: %d", pyaar);',
    roleHint: 'Display the identifier value cleanly',
    correctOrder: 3,
  },
  {
    id: 'l3-asm-ret',
    code: '    return 0;',
    roleHint: 'Signal successful execution',
    correctOrder: 4,
  },
  {
    id: 'l3-asm-end',
    code: '}',
    roleHint: 'Close the main() block',
    correctOrder: 5,
  },
];

// Beginner-friendly Boss Challenge — exact 3-round flow: 20 + 30 + 30 = 80 XP (Easy -> Easy -> Medium)
export const LEVEL3_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'l3-boss-r1',
    phase: 1,
    difficulty: 'Easy',
    roundLabel: 'Round 1',
    challengeTitle: 'Predict the Output',
    xp: 20,
    prompt: 'Every token in this letter is valid! What exact output will this C program print?',
    clue: 'total_marks uses a valid underscore identifier and gets the constant 100.',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    int total_marks = 100;\n    printf("Marks: %d", total_marks);\n    return 0;\n}`,
    options: [
      'Marks: 100',
      'Marks: total_marks',
      'Compiler Error',
      'Marks: %d',
    ],
    correctIndex: 0,
    hitLine: 'Direct hit! +20 XP — valid tokens let the compiler approve and print Marks: 100!',
    missLine: 'Shield block! Hint: total_marks holds the constant 100, and %d prints that number.',
  },
  {
    id: 'l3-boss-r2',
    phase: 2,
    difficulty: 'Easy',
    roundLabel: 'Round 2',
    challengeTitle: 'Find the Bug',
    xp: 30,
    prompt: 'The Compiler Gatekeeper stops this program with an error! Which line is missing its full-stop semicolon token?',
    clue: 'Check the end of Line 4 where int pyaar = 100 is declared.',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int pyaar = 100',
      '    printf("%d", pyaar);',
      '    return 0;',
      '}',
    ],
    buggyLineNumber: 4,
    options: [
      'Line 1: #include <stdio.h> needs a semicolon',
      'Line 4: int pyaar = 100 is missing ; at the end',
      'Line 5: pyaar cannot be used inside printf',
      'Line 6: return 0; should be return 100;',
    ],
    correctIndex: 1,
    hitLine: 'Great catch! +30 XP — Line 4 forgot the ; full stop, so the compiler raised an error.',
    missLine: 'Look closely at the end of Line 4: int pyaar = 100 has no semicolon ;!',
  },
  {
    id: 'l3-boss-r3',
    phase: 3,
    difficulty: 'Medium',
    roundLabel: 'Round 3',
    challengeTitle: 'Code Detective',
    xp: 30,
    prompt: 'Case File: The compiler rejects `int 2score = 100;` on Line 4 because of an identifier naming rule violation. Which fix makes it valid?',
    clue: 'Identifiers can contain digits, but can NEVER start with a digit (like 2score).',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int 2score = 100;',
      '    printf("%d", 2score);',
      '    return 0;',
      '}',
    ],
    options: [
      'Rename 2score to int (a reserved keyword)',
      'Rename 2score to my score (with a space)',
      'Rename 2score to score_2 everywhere so it starts with a letter',
      'Remove the = operator from Line 4',
    ],
    correctIndex: 2,
    hitLine: 'Case cracked! +30 XP — starting with a letter (`score_2`) passes all identifier rules and defeats The Compiler Gatekeeper!',
    missLine: 'Remember the 3 identifier rules: no starting digit (`2score`), no spaces (`my score`), and no keywords (`int`).',
  },
];

export const LEVEL3_STAGE_META = [
  {
    id: 1 as const,
    title: 'Watch & Learn',
    shortTitle: 'Watch',
    hinglishSub: 'Watch the C Tokens & Syntax story',
    xp: 150,
  },
  {
    id: 2 as const,
    title: 'Tokens Quiz',
    shortTitle: 'Quiz',
    hinglishSub: '8 Easy & Medium MCQs on C Tokens',
    xp: 200,
  },
  {
    id: 3 as const,
    title: 'Coding Challenge',
    shortTitle: 'Code',
    hinglishSub: 'Fix semicolons, identifiers & build tokens',
    xp: 300,
  },
  {
    id: 4 as const,
    title: 'Token & Code Puzzles',
    shortTitle: 'Puzzles',
    hinglishSub: 'Order 5 tokens and assemble a valid program',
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

export const LEVEL3_CONTENT: LevelContent = {
  id: 3,
  title: 'C Tokens & Syntax',
  shortTitle: 'Tokens',
  lessonTitle: 'C Tokens & Syntax (Animated Lesson)',
  videoSrc: LEVEL3_VIDEO_SRC,
  videoDurationSec: LEVEL3_VIDEO_DURATION_SEC,
  chapters: LEVEL3_CHAPTERS,
  keyNotes: LEVEL3_KEY_NOTES,
  mcqs: LEVEL3_MCQS,
  quizPassThreshold: 5,
  quizBadgeThreshold: 6,
  quizBadgeId: 'l3_token_scholar',
  quizBadgeName: 'Token Rule Scholar',
  videoBadgeId: 'l3_video_explorer',
  videoBadgeName: 'Token Story Watcher',
  codingBadgeId: 'l3_syntax_smith',
  codingBadgeName: 'Clean Syntax Smith',
  puzzleBadgeId: 'l3_token_architect',
  puzzleBadgeName: 'Token Order Architect',
  bossBadgeId: 'l3_compiler_victor',
  bossBadgeName: 'Level 3 Champion',
  bossName: 'The Compiler Gatekeeper',
  bossCodeTag: ';{ }',
  bossIntro:
    'The Compiler Gatekeeper inspects every token! Pass Predict the Output (20 XP), Find the Bug (30 XP), and Code Detective (30 XP) to win.',
  codingChallenges: LEVEL3_CODING_CHALLENGES,
  puzzleATabLabel: 'Part A: 5 Tokens Order',
  puzzleAHeading: 'Order the 5 Tokens of int pyaar = 100;',
  puzzleASubtitle: 'Token Breakdown · Arrange from left to right exactly as the C compiler reads them',
  puzzleAItems: LEVEL3_TOKEN_ORDER_ITEMS,
  puzzleASeed: 3072,
  puzzleBTabLabel: 'Part B: Token Program Assembly',
  puzzleBHeading: 'Assemble a Compiler-Approved C Program',
  puzzleBSubtitle: 'Code Assembly · Arrange all 6 lines so every token passes the Compiler Gatekeeper',
  puzzleBItems: LEVEL3_ASSEMBLY_LINES,
  puzzleBSeed: 6144,
  bossQuestions: LEVEL3_BOSS_QUESTIONS,
  stages: LEVEL3_STAGE_META,
};
