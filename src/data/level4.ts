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

export const LEVEL4_VIDEO_SRC = '/assets/aistudio/L4_First_Conversation_4f9f1af3.mp4';
export const LEVEL4_VIDEO_DURATION_SEC = 189;

export const LEVEL4_CHAPTERS: VideoChapter[] = [
  {
    id: 'l4-hook',
    timeSeconds: 0,
    label: 'Intro: One-Way Messages',
    eraTag: 'Story',
    summary: 'Ashish can send love letters to Priya, but he still has no way to hear Priya’s reply.',
  },
  {
    id: 'l4-chacha',
    timeSeconds: 13,
    label: 'Matchmaker Chacha: Input & Output',
    eraTag: 'Core Idea',
    summary: 'Talking with a computer goes both ways: Output displays messages, and Input receives the user’s reply.',
  },
  {
    id: 'l4-printf',
    timeSeconds: 32,
    label: 'Output with printf()',
    eraTag: 'Output',
    summary: 'Use printf("I Love You Priya!"); or printf("Hello World"); to show text and values on the screen.',
  },
  {
    id: 'l4-scanf-intro',
    timeSeconds: 62,
    label: 'Input with scanf()',
    eraTag: 'Input',
    summary: 'Chacha reveals scanf() so your program can pause and listen to what the user types.',
  },
  {
    id: 'l4-full-program',
    timeSeconds: 79,
    label: 'Walking Through the Age Program',
    eraTag: 'Example',
    summary: 'Declare int age;, ask with printf("Enter your age: ");, read with scanf("%d", &age);, then print the reply.',
  },
  {
    id: 'l4-ampersand',
    timeSeconds: 99,
    label: 'Why &age Matters (Ampersand)',
    eraTag: 'Address &',
    summary: '&age gives scanf() the memory address of age so it knows exactly where to store the typed number.',
  },
  {
    id: 'l4-specifiers',
    timeSeconds: 117,
    label: '4 Format Specifier Locks',
    eraTag: '%d %f %c %s',
    summary: 'Unlock %d (int), %f (float), %c (char), and %s (string) so C reads each data type accurately.',
  },
  {
    id: 'l4-double-lf',
    timeSeconds: 140,
    label: 'Bonus: %lf for double Input',
    eraTag: 'Bonus Tip',
    summary: 'When reading a double with scanf(), always use %lf like scanf("%lf", &marks);.',
  },
  {
    id: 'l4-recap',
    timeSeconds: 156,
    label: 'Recap & Interactive Programs',
    eraTag: 'Summary',
    summary: 'printf() shows output and scanf() reads input — together they turn static code into a real conversation.',
  },
  {
    id: 'l4-next',
    timeSeconds: 172,
    label: 'Teaser: Operators Next',
    eraTag: 'Next Level',
    summary: 'Priya asks a tough question, so next up Ashish must master C Operators to calculate the answer!',
  },
];

export const LEVEL4_KEY_NOTES: ConceptNote[] = [
  {
    id: 'l4-note-io',
    yearOrTag: 'printf vs scanf',
    title: 'Two-way conversation in C',
    detail: 'printf() displays messages or values on screen (Output), while scanf() reads what the user types (Input).',
  },
  {
    id: 'l4-note-amp',
    yearOrTag: 'Ampersand &',
    title: 'Always give scanf the address',
    detail: 'Write scanf("%d", &age); — the & tells scanf() the memory address of age so it knows where to save the value.',
  },
  {
    id: 'l4-note-specs',
    yearOrTag: '4 Core Specifiers',
    title: 'Match every data type',
    detail: '%d is for int, %f is for float, %c is for a single char, and %s is for strings (words).',
  },
  {
    id: 'l4-note-double',
    yearOrTag: 'Bonus: double',
    title: 'Use %lf for double in scanf()',
    detail: 'Reading a double variable requires %lf (scanf("%lf", &marks);), not %f.',
  },
];

// Beginner-friendly Easy & Medium MCQs directly tied to the First Conversation video
export const LEVEL4_MCQS: McqQuestion[] = [
  {
    id: 'l4-mcq-1',
    difficulty: 'Easy',
    question: 'Which C function displays output messages or values on the screen?',
    options: ['scanf()', 'printf()', 'input()', 'display()'],
    correctIndex: 1,
    explanation: 'printf() sends output to the screen, such as printf("Hello World");.',
    xp: 20,
  },
  {
    id: 'l4-mcq-2',
    difficulty: 'Easy',
    question: 'Which C function takes input typed by the user?',
    options: ['printf()', 'read()', 'scanf()', 'return()'],
    correctIndex: 2,
    explanation: 'scanf() reads formatted user input from the keyboard and stores it in a variable.',
    xp: 20,
  },
  {
    id: 'l4-mcq-3',
    difficulty: 'Medium',
    question: 'Why do we write &age (with the ampersand &) inside scanf("%d", &age);?',
    options: [
      'To multiply age by 2',
      'To tell scanf() the memory address where the input should be stored',
      'To print the word "age" on screen',
      'To convert age into a string',
    ],
    correctIndex: 1,
    explanation: '&age is the memory address of age — scanf() needs that location to store the typed value inside the variable.',
    xp: 30,
  },
  {
    id: 'l4-mcq-4',
    difficulty: 'Easy',
    question: 'Which format specifier matches a whole number (int) in printf() and scanf()?',
    options: ['%c', '%s', '%f', '%d'],
    correctIndex: 3,
    explanation: '%d stands for decimal integer and matches int variables like int age = 20;.',
    xp: 20,
  },
  {
    id: 'l4-mcq-5',
    difficulty: 'Easy',
    question: 'Which format specifier unlocks String (text word) input and output?',
    options: ['%d', '%c', '%s', '%lf'],
    correctIndex: 2,
    explanation: '%s handles strings (arrays of characters), while %c is only for a single character.',
    xp: 20,
  },
  {
    id: 'l4-mcq-6',
    difficulty: 'Medium',
    question: 'Bonus rule from the lesson: which specifier must you use in scanf() to read a double variable?',
    options: ['%f', '%d', '%lf', '%c'],
    correctIndex: 2,
    explanation: 'To read a double variable with scanf(), use %lf (e.g., scanf("%lf", &marks);).',
    xp: 30,
  },
  {
    id: 'l4-mcq-7',
    difficulty: 'Easy',
    question: 'If char grade = \'A\'; and float height = 5.8;, which pair of specifiers matches them in order?',
    options: ['%d and %s', '%c and %f', '%f and %c', '%s and %d'],
    correctIndex: 1,
    explanation: 'Use %c for char (grade) and %f for float (height).',
    xp: 20,
  },
  {
    id: 'l4-mcq-8',
    difficulty: 'Medium',
    question: 'What happens if you only use printf() and never use scanf() in a C program?',
    options: [
      'The program fails to compile',
      'It stays a one-way message and cannot read user replies',
      'All variables automatically turn into double',
      'printf() starts taking keyboard input',
    ],
    correctIndex: 1,
    explanation: 'Just like Ashish’s one-way love letters, printf() alone only speaks; scanf() lets the program listen to user input.',
    xp: 30,
  },
];

// Hands-on coding challenges using our enhanced scanf() simulator
export const LEVEL4_CODING_CHALLENGES: CodingChallenge[] = [
  {
    id: 'l4-c-printf',
    difficulty: 'Easy',
    title: 'Challenge 1: Send the First Message',
    prompt:
      'Use printf() to display the exact message "Hello Priya!" on the screen.',
    hint: 'Write printf("Hello Priya!"); inside main() before return 0;.',
    starterCode: `#include <stdio.h>

int main() {
    // Print "Hello Priya!" using printf()
    
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    printf("Hello Priya!");
    return 0;
}`,
    expectedOutput: 'Hello Priya!',
    requiredChecks: {
      mustInclude: ['printf', 'Hello Priya!'],
    },
    xp: 75,
  },
  {
    id: 'l4-c-scanf-age',
    difficulty: 'Medium',
    title: 'Challenge 2: Read Priya’s Age with &age',
    prompt:
      'Fix the scanf() line so it reads an integer into age using %d and &age. (Simulated user input: 18). Expected output: "Your age is 18".',
    hint: 'Change scanf("%f", age); to scanf("%d", &age); so the type matches int and & gives the memory address.',
    starterCode: `#include <stdio.h>

int main() {
    int age = 0;
    // Fix the format specifier AND add & before age:
    scanf("%f", age);
    printf("Your age is %d", age);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int age = 0;
    scanf("%d", &age);
    printf("Your age is %d", age);
    return 0;
}`,
    expectedOutput: 'Your age is 18',
    sampleInputs: [18],
    requiredChecks: {
      requireScanf: true,
      mustInclude: ['%d', '&age'],
    },
    xp: 110,
  },
  {
    id: 'l4-c-scanf-double',
    difficulty: 'Medium',
    title: 'Challenge 3: Bonus double Input (%lf)',
    prompt:
      'Read a double value into marks using scanf() with the bonus %lf specifier and &marks. (Simulated user input: 95.5). Expected output: "Marks: 95.50".',
    hint: 'Write scanf("%lf", &marks); right above printf("Marks: %.2f", marks);.',
    starterCode: `#include <stdio.h>

int main() {
    double marks = 0;
    // Read double marks using %lf and &marks:
    
    printf("Marks: %.2f", marks);
    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    double marks = 0;
    scanf("%lf", &marks);
    printf("Marks: %.2f", marks);
    return 0;
}`,
    expectedOutput: 'Marks: 95.50',
    sampleInputs: [95.5],
    requiredChecks: {
      requireScanf: true,
      mustInclude: ['%lf', '&marks', '%.2f'],
    },
    xp: 125,
  },
];

// Part A Puzzle: Put the Format Specifiers in the exact unlock order from the video (+ double bonus)
export const LEVEL4_SPECIFIER_ORDER_ITEMS: TimelineItem[] = [
  {
    id: 'spec-d',
    label: '%d → Integer (int)',
    eraHint: 'Lock 1/4',
    description: 'Reads and prints whole numbers like age = 20.',
    correctOrder: 0,
  },
  {
    id: 'spec-f',
    label: '%f → Float (float)',
    eraHint: 'Lock 2/4',
    description: 'Reads and prints decimal values like height = 5.8.',
    correctOrder: 1,
  },
  {
    id: 'spec-c',
    label: '%c → Character (char)',
    eraHint: 'Lock 3/4',
    description: 'Reads and prints a single character like grade = \'A\'.',
    correctOrder: 2,
  },
  {
    id: 'spec-s',
    label: '%s → String (char[])',
    eraHint: 'Lock 4/4',
    description: 'Reads and prints a word/text sequence.',
    correctOrder: 3,
  },
  {
    id: 'spec-lf',
    label: '%lf → Double (scanf bonus)',
    eraHint: 'Bonus Lock',
    description: 'Required when scanning a double variable like marks in scanf().',
    correctOrder: 4,
  },
];

// Part B Puzzle: Assemble the complete interactive age conversation program
export const LEVEL4_IO_ASSEMBLY_LINES: CodeAssemblyLine[] = [
  {
    id: 'l4-asm-include',
    code: '#include <stdio.h>',
    roleHint: 'Header required for printf() and scanf()',
    correctOrder: 0,
  },
  {
    id: 'l4-asm-main',
    code: 'int main() {',
    roleHint: 'Start of the C program',
    correctOrder: 1,
  },
  {
    id: 'l4-asm-var',
    code: '    int age;',
    roleHint: 'Create the age variable box',
    correctOrder: 2,
  },
  {
    id: 'l4-asm-ask',
    code: '    printf("Enter your age: ");',
    roleHint: 'Show the question on screen first',
    correctOrder: 3,
  },
  {
    id: 'l4-asm-scan',
    code: '    scanf("%d", &age);',
    roleHint: 'Store the user’s reply at memory address &age',
    correctOrder: 4,
  },
  {
    id: 'l4-asm-reply',
    code: '    printf("Your age is %d", age);',
    roleHint: 'Print the saved reply back to the user',
    correctOrder: 5,
  },
];

// Tricky 4-Round Boss Challenge requested by user! (30 + 35 + 40 + 45 = 150 XP)
export const LEVEL4_BOSS_QUESTIONS: BossQuestion[] = [
  {
    id: 'l4-boss-r1',
    phase: 1,
    difficulty: 'Medium',
    roundLabel: 'Round 1',
    challengeTitle: 'Tricky Output',
    xp: 30,
    prompt: 'Trick Question! printf() does more than print text — it also returns the number of characters printed. What exact output does this nested line produce?',
    clue: 'The inner printf("Hi") runs first, prints Hi (2 characters), and returns 2 to the outer printf("%d", 2)!',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    printf("%d", printf("Hi"));\n    return 0;\n}`,
    options: [
      '2Hi',
      'Hi2',
      'Hi',
      'Compiler Error',
    ],
    correctIndex: 1,
    hitLine: 'Sharp eyes! +30 XP — inner printf("Hi") prints Hi and returns 2, so the final output is Hi2!',
    missLine: 'Tricky! Inner printf("Hi") prints FIRST (2 chars), then passes its return count 2 to the outer %d.',
  },
  {
    id: 'l4-boss-r2',
    phase: 2,
    difficulty: 'Hard',
    roundLabel: 'Round 2',
    challengeTitle: 'Double Trap',
    xp: 35,
    prompt: 'Danger! Someone tried to read double marks using scanf() and introduced TWO hidden bugs on Line 5. Which option fixes BOTH bugs?',
    clue: 'Check two things for double in scanf(): (1) %lf instead of %f, and (2) the address operator & before marks.',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    double marks;',
      '    scanf("%f", marks);',
      '    printf("%.2f", marks);',
      '    return 0;',
      '}',
    ],
    buggyLineNumber: 5,
    options: [
      'Change Line 5 to: scanf("%f", &marks);',
      'Change Line 5 to: scanf("%lf", marks);',
      'Change Line 5 to: scanf("%lf", &marks);',
      'Change Line 6 to: printf("%lf", &marks);',
    ],
    correctIndex: 2,
    hitLine: 'Double bug crushed! +35 XP — double in scanf() needs BOTH %lf AND the memory address &marks!',
    missLine: 'Only fixing one bug still breaks! scanf() on a double needs both %lf and &marks.',
  },
  {
    id: 'l4-boss-r3',
    phase: 3,
    difficulty: 'Hard',
    roundLabel: 'Round 3',
    challengeTitle: 'Buffer Ghost',
    xp: 40,
    prompt: 'Classic C Trap! The user types 18 and presses Enter. The program reads age = 18, then completely SKIPS waiting for grade! Why does that happen and how do you fix Line 7?',
    clue: 'Pressing Enter leaves a hidden newline character \'\\n\' in the input buffer, and "%c" happily reads it unless you put a space before %c!',
    codeLines: [
      '#include <stdio.h>',
      '',
      'int main() {',
      '    int age;',
      '    char grade;',
      '    scanf("%d", &age);',
      '    scanf("%c", &grade);',
      '    printf("%d %c", age, grade);',
      '    return 0;',
      '}',
    ],
    buggyLineNumber: 7,
    options: [
      'Change "%c" on Line 7 to " %c" (with a leading space) to skip the leftover Enter newline',
      'Remove the & from &grade on Line 7',
      'Change Line 7 to scanf("%s", &grade);',
      'Put printf("%d", age); before scanf("%d", &age);',
    ],
    correctIndex: 0,
    hitLine: 'Ghost busted! +40 XP — a leading space in " %c" tells scanf() to skip leftover whitespace and \'\\n\'!',
    missLine: 'Watch the Enter key! "%c" reads the leftover \'\\n\' newline unless you write " %c" with a space.',
  },
  {
    id: 'l4-boss-r4',
    phase: 4,
    difficulty: 'Hard',
    roundLabel: 'Round 4',
    challengeTitle: 'String Secret',
    xp: 45,
    prompt: 'Final Boss Trick! Priya types "Priya Sharma" (with a space) when prompted below. What gets printed on the screen?',
    clue: 'Basic scanf("%s", name) stops reading as soon as it encounters any whitespace (like a space between first and last name).',
    codeSnippet: `#include <stdio.h>\n\nint main() {\n    char name[30];\n    scanf("%s", name);\n    printf("Hi %s", name);\n    return 0;\n}`,
    options: [
      'Hi Priya Sharma',
      'Hi Priya',
      'Hi Sharma',
      'Compiler Error: missing & before name',
    ],
    correctIndex: 1,
    hitLine: 'Masterclass! +45 XP — scanf("%s", name) stops at the first space (and arrays don’t need &), so it prints Hi Priya!',
    missLine: 'Remember two sneaky facts: char arrays already decay to an address (no & needed), and %s stops reading at the first space!',
  },
];

export const LEVEL4_STAGE_META = [
  {
    id: 1 as const,
    title: 'Watch & Learn',
    shortTitle: 'Watch',
    hinglishSub: 'Watch The First Conversation — Input & Output',
    xp: 150,
  },
  {
    id: 2 as const,
    title: 'I/O Quiz',
    shortTitle: 'Quiz',
    hinglishSub: '8 Easy & Medium MCQs on printf, scanf & specifiers',
    xp: 200,
  },
  {
    id: 3 as const,
    title: 'Coding Challenge',
    shortTitle: 'Code',
    hinglishSub: 'Practice printf(), scanf("%d", &age) & %lf',
    xp: 310,
  },
  {
    id: 4 as const,
    title: 'Specifier & I/O Puzzles',
    shortTitle: 'Puzzles',
    hinglishSub: 'Unlock format specifiers and build a chat program',
    xp: 200,
  },
  {
    id: 5 as const,
    title: 'Tricky Boss Battle',
    shortTitle: 'Boss',
    hinglishSub: '4 Tricky Rounds: Nested printf, & / %lf, Buffer & %s',
    xp: 150,
  },
];

export const LEVEL4_CONTENT: LevelContent = {
  id: 4,
  title: 'Input & Output',
  shortTitle: 'I/O',
  lessonTitle: 'The First Conversation — Input & Output',
  videoSrc: LEVEL4_VIDEO_SRC,
  videoDurationSec: LEVEL4_VIDEO_DURATION_SEC,
  chapters: LEVEL4_CHAPTERS,
  keyNotes: LEVEL4_KEY_NOTES,
  mcqs: LEVEL4_MCQS,
  quizPassThreshold: 5,
  quizBadgeThreshold: 6,
  quizBadgeId: 'l4_io_scholar',
  quizBadgeName: 'Specifier Specialist',
  videoBadgeId: 'l4_video_explorer',
  videoBadgeName: 'First Conversation Watcher',
  codingBadgeId: 'l4_scanf_smith',
  codingBadgeName: 'Interactive Coder',
  puzzleBadgeId: 'l4_io_architect',
  puzzleBadgeName: 'I/O Flow Architect',
  bossBadgeId: 'l4_conversation_master',
  bossBadgeName: 'Level 4 Champion',
  bossName: 'The Conversation Keeper',
  bossCodeTag: '&%d',
  bossIntro:
    'The Conversation Keeper guards 4 tricky C Input/Output traps! Defeat Tricky Output (30 XP), Double Trap (35 XP), Buffer Ghost (40 XP), and String Secret (45 XP).',
  codingChallenges: LEVEL4_CODING_CHALLENGES,
  puzzleATabLabel: 'Part A: 4 Locks + Bonus',
  puzzleAHeading: 'Unlock the Format Specifiers in Order',
  puzzleASubtitle: 'Match the video’s 4 format specifier locks (%d, %f, %c, %s) plus the %lf bonus for double',
  puzzleAItems: LEVEL4_SPECIFIER_ORDER_ITEMS,
  puzzleASeed: 4040,
  puzzleBTabLabel: 'Part B: Conversation Program',
  puzzleBHeading: 'Assemble the Interactive Age Program',
  puzzleBSubtitle: 'Arrange all 6 lines so the program asks for age, scans &age, and replies properly',
  puzzleBItems: LEVEL4_IO_ASSEMBLY_LINES,
  puzzleBSeed: 8080,
  bossQuestions: LEVEL4_BOSS_QUESTIONS,
  stages: LEVEL4_STAGE_META,
};
