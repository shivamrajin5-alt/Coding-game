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

export const LEVEL1_VIDEO_SRC = '/assets/aistudio/C_History_b590a4a3.mp4';
export const LEVEL1_VIDEO_DURATION_SEC = 280;

export const LEVEL1_CHAPTERS: VideoChapter[] = [
  {
    id: 'intro',
    timeSeconds: 0,
    label: 'Intro: Beginning the Journey',
    eraTag: 'Today',
    summary: 'Start the C programming adventure and travel back in time to see how modern coding began.',
  },
  {
    id: 'binary-1960s',
    timeSeconds: 14,
    label: 'Machine Language (0 & 1)',
    eraTag: '1960s',
    summary: 'Early room-sized computers could only understand raw binary instructions made of 0s and 1s.',
  },
  {
    id: 'assembly',
    timeSeconds: 32,
    label: 'Assembly Language',
    eraTag: '1960s',
    summary: 'A slightly easier step above binary — yet every machine had its own dialect (non-portable).',
  },
  {
    id: 'b-lang',
    timeSeconds: 44,
    label: 'B Language (Ken Thompson)',
    eraTag: '1970',
    summary: 'Ken Thompson created the B language, though it lacked essential features like data types.',
  },
  {
    id: 'c-1972',
    timeSeconds: 57,
    label: 'Birth of C at Bell Labs',
    eraTag: '1972',
    summary: 'Dennis Ritchie improved upon B at AT&T Bell Labs to create the powerful C language.',
  },
  {
    id: 'unix-1973',
    timeSeconds: 74,
    label: 'UNIX OS Rewritten in C',
    eraTag: '1973',
    summary: 'The entire UNIX operating system was rewritten in C — enabling one codebase to run across many machines.',
  },
  {
    id: 'kr-ansi',
    timeSeconds: 90,
    label: 'K&R Book & ANSI C',
    eraTag: '1978–1989',
    summary: 'The K&R book ("Bible of C") arrived in 1978, and ANSI C established universal rules in 1989.',
  },
  {
    id: 'modern-c',
    timeSeconds: 104,
    label: 'Where C Runs Today',
    eraTag: 'Today',
    summary: 'Linux, smartphones, cars, satellites, and even microwaves rely on C code under the hood.',
  },
  {
    id: 'middle-level',
    timeSeconds: 114,
    label: 'Middle-Level & Mother Language',
    eraTag: 'Core Concept',
    summary: 'C bridges hardware and human readability — inspiring C++, Java, and many modern languages.',
  },
  {
    id: 'structure',
    timeSeconds: 129,
    label: '5-Line C Program Structure',
    eraTag: 'Syntax',
    summary: 'Understand #include <stdio.h>, int main(), printf(), return 0;, and curly braces.',
  },
  {
    id: 'variable-ex',
    timeSeconds: 223,
    label: 'Variable Example: int year = 1972',
    eraTag: 'Code',
    summary: 'int creates a box for an integer named year, and printf("%d", year) prints its value to the screen.',
  },
  {
    id: 'checklist',
    timeSeconds: 240,
    label: 'Quiz & Coding Checklist',
    eraTag: 'Recap',
    summary: 'Quick review of semicolons, curly braces, and key history milestones before entering Level 1 challenges.',
  },
];

export const LEVEL1_KEY_NOTES: ConceptNote[] = [
  {
    id: 'note-creator',
    yearOrTag: '1972 · Bell Labs',
    title: 'Created by Dennis Ritchie',
    detail: 'Building on Ken Thompson’s B language (1970), C was developed at AT&T Bell Labs in 1972.',
  },
  {
    id: 'note-portability',
    yearOrTag: '1973 · UNIX',
    title: 'One codebase, many machines',
    detail: 'Rewriting the UNIX OS in C made software portable across completely different hardware.',
  },
  {
    id: 'note-standards',
    yearOrTag: '1978 & 1989',
    title: 'K&R Book & ANSI C',
    detail: 'The K&R book is known as the Bible of C, while ANSI C (1989) set the universal rulebook.',
  },
  {
    id: 'note-anatomy',
    yearOrTag: 'Program Basics',
    title: '5 essentials to remember',
    detail: '#include <stdio.h>, int main() { }, printf("...");, semicolon ;, and return 0;.',
  },
];

export const LEVEL1_MCQS: McqQuestion[] = [
  {
    id: 'mcq-1',
    difficulty: 'Easy',
    question: 'Who developed the C programming language and in which year?',
    options: [
      'Ken Thompson, 1970',
      'Dennis Ritchie, 1972',
      'Bjarne Stroustrup, 1985',
      'James Gosling, 1995',
    ],
    correctIndex: 1,
    explanation: 'Dennis Ritchie developed the C language at Bell Labs in 1972.',
    xp: 25,
  },
  {
    id: 'mcq-2',
    difficulty: 'Easy',
    question: 'At which research lab was the C language created?',
    options: ['MIT Media Lab', 'Bell Labs', 'CERN Lab', 'Xerox PARC'],
    correctIndex: 1,
    explanation: 'C was designed and developed at AT&T Bell Labs.',
    xp: 25,
  },
  {
    id: 'mcq-3',
    difficulty: 'Easy',
    question: 'Who created the "B language" that came right before C?',
    options: ['Dennis Ritchie', 'Linus Torvalds', 'Ken Thompson', 'Alan Turing'],
    correctIndex: 2,
    explanation: 'Around 1970, Ken Thompson developed the B language, which lacked data types.',
    xp: 25,
  },
  {
    id: 'mcq-4',
    difficulty: 'Easy',
    question: 'Which famous operating system was rewritten in C in 1973?',
    options: ['Windows 95', 'macOS', 'UNIX', 'Android'],
    correctIndex: 2,
    explanation: 'In 1973, the UNIX OS was rewritten in C, proving the power of portable code.',
    xp: 25,
  },
  {
    id: 'mcq-5',
    difficulty: 'Medium',
    question: 'In which year did the ANSI C standard set the universal rules for C?',
    options: ['1972', '1978', '1989', '1999'],
    correctIndex: 2,
    explanation: 'The K&R book arrived in 1978, and the ANSI C standard became the universal rulebook in 1989.',
    xp: 25,
  },
  {
    id: 'mcq-6',
    difficulty: 'Medium',
    question: 'Why is C called a "Middle-Level Language"?',
    options: [
      'Because it is only for school students',
      'Because it combines low-level hardware control with human-readable code',
      'Because it is written only in 0s and 1s',
      'Because it was discontinued after 1970',
    ],
    correctIndex: 1,
    explanation: 'C offers both direct hardware control and readable structure, earning it the titles middle-level and mother of languages.',
    xp: 25,
  },
  {
    id: 'mcq-7',
    difficulty: 'Easy',
    question: 'Which header file is required to use printf() in a C program?',
    options: ['#include <math.h>', '#include <stdio.h>', '#include <time.h>', '#include <print.h>'],
    correctIndex: 1,
    explanation: 'stdio.h (Standard Input Output) provides standard output functions like printf().',
    xp: 25,
  },
  {
    id: 'mcq-8',
    difficulty: 'Easy',
    question: 'What does "return 0;" at the end of main() mean?',
    options: [
      'An error occurred in the program',
      'Print 0 on the screen',
      'The program finished successfully with zero errors',
      'Shut down the computer',
    ],
    correctIndex: 2,
    explanation: 'Returning 0 signals to the operating system that the program ran cleanly with no errors.',
    xp: 25,
  },
];

export const LEVEL1_CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'c-hello',
    difficulty: 'Easy',
    title: 'Challenge 1: Your First Hello C',
    prompt:
      'Write a complete 5-line C program that prints exactly "Hello C" on the screen. Remember: header file, int main(), curly braces, printf, semicolon, and return 0;.',
    hint: 'Add printf("Hello C"); inside main() and do not forget the ending ;.',
    starterCode: `#include <stdio.h>

int main() {
    // Print "Hello C" using printf()
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    printf("Hello C");
    return 0;
}`,
    expectedOutput: 'Hello C',
    requiredChecks: {
      mustInclude: ['#include', 'stdio.h', 'printf', 'return 0;'],
    },
    xp: 75,
  },
  {
    id: 'c-year',
    difficulty: 'Easy',
    title: 'Challenge 2: The Birth Year Variable',
    prompt:
      'Create an integer variable int year = 1972; and use printf("%d", year); to display 1972 on the screen.',
    hint: 'Change 0 to 1972 in int year = 1972;. The %d specifier prints the integer value.',
    starterCode: `#include <stdio.h>

int main() {
    int year = 0;
    printf("%d", year);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int year = 1972;
    printf("%d", year);
    return 0;
}`,
    expectedOutput: '1972',
    requiredChecks: {
      requireVariable: { name: 'year', value: 1972 },
      mustInclude: ['%d'],
    },
    xp: 100,
  },
  {
    id: 'c-newline',
    difficulty: 'Medium',
    title: 'Challenge 3: Two-Line Tribute (\\n)',
    prompt:
      'Use the newline escape sequence \\n to print two lines:\nLine 1: C Language\nLine 2: Dennis Ritchie',
    hint: 'Try printf("C Language\\nDennis Ritchie"); or use two printf statements with \\n in between.',
    starterCode: `#include <stdio.h>

int main() {
    printf("C Language");
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    printf("C Language\\nDennis Ritchie");
    return 0;
}`,
    expectedOutput: 'C Language\nDennis Ritchie',
    requiredChecks: {
      requireNewline: true,
    },
    xp: 100,
  },
];

export const HISTORICAL_TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'tl-machine',
    label: 'Machine Language (0 & 1)',
    eraHint: 'Early 1960s',
    description: 'Room-sized computers could only understand raw binary 0s and 1s.',
    correctOrder: 0,
  },
  {
    id: 'tl-assembly',
    label: 'Assembly Language',
    eraHint: '1960s',
    description: 'Slightly easier to read, but each machine used a different non-portable dialect.',
    correctOrder: 1,
  },
  {
    id: 'tl-b',
    label: 'B Language (Ken Thompson)',
    eraHint: '1970',
    description: 'A compact precursor language, though it was missing data types.',
    correctOrder: 2,
  },
  {
    id: 'tl-c',
    label: 'C Created at Bell Labs',
    eraHint: '1972',
    description: 'Dennis Ritchie improved upon B to launch the C programming language.',
    correctOrder: 3,
  },
  {
    id: 'tl-unix',
    label: 'UNIX OS Rewritten in C',
    eraHint: '1973',
    description: 'One codebase could run across many machines — a major win for portability.',
    correctOrder: 4,
  },
  {
    id: 'tl-kr',
    label: 'K&R Book ("Bible of C")',
    eraHint: '1978',
    description: 'Kernighan & Ritchie’s iconic book taught C to developers worldwide.',
    correctOrder: 5,
  },
  {
    id: 'tl-ansi',
    label: 'ANSI C Standard',
    eraHint: '1989',
    description: 'A universal rulebook adopted by compilers around the world.',
    correctOrder: 6,
  },
];

export const CODE_ASSEMBLY_LINES: CodeAssemblyLine[] = [
  {
    id: 'asm-include',
    code: '#include <stdio.h>',
    roleHint: 'Header file — unlocks printf()',
    correctOrder: 0,
  },
  {
    id: 'asm-main',
    code: 'int main() {',
    roleHint: 'Entry point — program starts here',
    correctOrder: 1,
  },
  {
    id: 'asm-var',
    code: '    int year = 1972;',
    roleHint: 'Declare an integer variable',
    correctOrder: 2,
  },
  {
    id: 'asm-printf',
    code: '    printf("Born: %d\\n", year);',
    roleHint: 'Print output with semicolon',
    correctOrder: 3,
  },
  {
    id: 'asm-return',
    code: '    return 0;',
    roleHint: 'Zero-error exit signal',
    correctOrder: 4,
  },
  {
    id: 'asm-close',
    code: '}',
    roleHint: 'Close the main block',
    correctOrder: 5,
  },
];

export const BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'boss-r1',
    phase: 1,
    difficulty: 'Easy',
    roundLabel: 'Round 1',
    challengeTitle: 'Predict the Output',
    xp: 20,
    prompt: 'What exact output will this C program print to the screen?',
    clue: 'Trace the integer stored inside year and check what %d prints.',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    int year = 1972;\n    printf("C born in %d", year);\n    return 0;\n}`,
    options: [
      'C born in year',
      'C born in %d',
      'C born in 1972',
      '1972',
    ],
    correctIndex: 2,
    hitLine: 'Direct hit! +20 XP — %d substitutes the integer 1972 inside the output string.',
    missLine: 'Shield block! Hint: %d prints the value inside year, not the word "year".',
  },
  {
    id: 'boss-r2',
    phase: 2,
    difficulty: 'Easy',
    roundLabel: 'Round 2',
    challengeTitle: 'Find the Bug',
    xp: 30,
    prompt: 'This program fails to compile. Identify the exact bug in the code below!',
    clue: 'Inspect the end of every statement inside main().',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    printf("UNIX 1973")',
      '    return 0;',
      '}',
    ],
    buggyLineNumber: 4,
    options: [
      'Line 1: stdio.h should be math.h',
      'Line 3: main() cannot return an int',
      'Line 4: Missing semicolon ; at the end',
      'Line 5: return 0; should be return 1;',
    ],
    correctIndex: 2,
    hitLine: 'Critical strike! +30 XP — every C statement like printf(...) must end with a semicolon (;).',
    missLine: 'Compiler spark! Look closely at the end of Line 4 — something essential is missing.',
  },
  {
    id: 'boss-r3',
    phase: 3,
    difficulty: 'Medium',
    roundLabel: 'Round 3',
    challengeTitle: 'Code Detective',
    xp: 30,
    prompt: 'Case File: The program below refuses to recognize printf(). Which missing clue solves the mystery?',
    clue: 'Without the right header file at Line 1, C does not know what printf means.',
    codeLines: [
      '/* ??? Missing line here ??? */',
      '',
      'int main() {',
      '    printf("Hello Bell Labs!");',
      '    return 0;',
      '}',
    ],
    options: [
      'int printf = 0;',
      '#include <stdio.h>',
      '#define HELLO 1972',
      'void stop();',
    ],
    correctIndex: 1,
    hitLine: 'Case closed! +30 XP — #include <stdio.h> unlocks printf() and shatters The Binary Sentinel!',
    missLine: 'Keep investigating! Check which preprocessor header gives C access to standard output.',
  },
];

export const STAGE_META = [
  {
    id: 1 as const,
    title: 'Watch & Learn',
    shortTitle: 'Watch',
    hinglishSub: 'Watch the animated history lesson',
    xp: 150,
  },
  {
    id: 2 as const,
    title: 'Knowledge Check',
    shortTitle: 'Quiz',
    hinglishSub: 'Solve 8 multiple-choice questions',
    xp: 200,
  },
  {
    id: 3 as const,
    title: 'Coding Challenge',
    shortTitle: 'Code',
    hinglishSub: 'Write and run your first C programs',
    xp: 275,
  },
  {
    id: 4 as const,
    title: 'Code & Timeline Puzzles',
    shortTitle: 'Puzzles',
    hinglishSub: 'Drag & drop history and code into order',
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

export const LEVEL1_CONTENT: LevelContent = {
  id: 1,
  title: 'History of C',
  shortTitle: 'History of C',
  lessonTitle: 'History of C (Animated Lesson)',
  videoSrc: LEVEL1_VIDEO_SRC,
  videoDurationSec: LEVEL1_VIDEO_DURATION_SEC,
  chapters: LEVEL1_CHAPTERS,
  keyNotes: LEVEL1_KEY_NOTES,
  mcqs: LEVEL1_MCQS,
  quizPassThreshold: 5,
  quizBadgeThreshold: 6,
  quizBadgeId: 'history_scholar',
  quizBadgeName: 'Bell Labs Scholar',
  videoBadgeId: 'video_explorer',
  videoBadgeName: 'First Lesson Complete',
  codingBadgeId: 'first_compiler',
  codingBadgeName: 'First Hello C',
  puzzleBadgeId: 'time_traveler',
  puzzleBadgeName: 'Time Traveler of C',
  bossBadgeId: 'darwaza_breaker',
  bossBadgeName: 'Level 1 Champion',
  bossName: 'The Binary Sentinel',
  bossCodeTag: '0101',
  bossIntro:
    'The Binary Sentinel blocks your path! Clear all 3 rounds — Predict the Output (20 XP), Find the Bug (30 XP), and Code Detective (30 XP).',
  codingChallenges: LEVEL1_CODING_CHALLENGES,
  puzzleATabLabel: 'Part A: Historical Timeline',
  puzzleAHeading: 'Historical Timeline Puzzle (1960s → 1989)',
  puzzleASubtitle: 'Special Challenge · Drag & drop or use Up/Down buttons to sort chronologically',
  puzzleAItems: HISTORICAL_TIMELINE_ITEMS,
  puzzleASeed: 1972,
  puzzleBTabLabel: 'Part B: Code Assembly',
  puzzleBHeading: 'Assemble the C Program',
  puzzleBSubtitle: 'Code Assembly · Arrange all 6 lines of a working C program in order',
  puzzleBItems: CODE_ASSEMBLY_LINES,
  puzzleBSeed: 1989,
  bossQuestions: BOSS_QUESTIONS,
  stages: STAGE_META,
};
