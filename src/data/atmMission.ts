import type { AtmChallenge } from '../types/quest';

export const ATM_MISSION_META = {
  id: 'atm-simulator' as const,
  badgeId: 'atm_master',
  badgeTitle: 'ATM Master',
  category: 'Special Mission',
  bridgeLabel: 'Bridge · Level 6 → Level 7',
  title: 'ATM Simulator – Your First Banking System',
  shortTitle: 'ATM Simulator',
  story:
    "Ashish needs money to meet Priya, but he doesn't have enough cash. He visits an ATM machine. Your task is to help Ashish build his first ATM Simulator using C programming!",
  totalXp: 150,
  bonusCoinsLabel: '+25 bonus coins on ATM Master badge',
  difficultyLabel: 'Easy → Medium → Hard',
  estimatedMinutes: 20,
  unlockRequirement: 'Complete Level 6 (Decision Making) and defeat The Decision Judge boss.',
  learningObjectives: [
    'Use variables with printf() and scanf() to build interactive banking prompts.',
    'Verify secret PINs and handle invalid inputs using if-else branching.',
    'Implement Check Balance, Deposit, and Withdraw with arithmetic operators.',
    'Protect accounts against insufficient funds, negative amounts, and bad menu choices.',
  ],
  level7Teaser:
    'In Level 7, you will learn loops (for & while) so your ATM menu can keep running again and again without restarting the program!',
};

export const ATM_CHALLENGES: AtmChallenge[] = [
  {
    id: 'atm-c1-pin',
    number: 1,
    difficulty: 'Easy',
    title: 'Challenge 1: PIN Verification',
    shortTitle: 'PIN Check',
    xp: 30,
    summary: 'Guard Ashish’s bank account with a secret 4-digit PIN using if-else.',
    prompt:
      'Ask the user to enter a 4-digit PIN using scanf(). Compare it against the correct PIN (1234). Print "Access Granted" if it matches, or "Invalid PIN" if it does not.',
    requirements: [
      'Declare int correctPin = 1234; and int pin;',
      'Read the user input with scanf("%d", &pin);',
      'Use if (pin == correctPin) to print "Access Granted"',
      'Use else to print "Invalid PIN"',
    ],
    concepts: ['Variables', 'scanf()', 'printf()', 'if-else'],
    starterTip: 'Use == (double equals) for comparison inside if (...) — never single =!',
    hint: 'Check: if (pin == correctPin) { printf("Access Granted"); } else { printf("Invalid PIN"); }',
    starterCode: `#include <stdio.h>

int main() {
    int correctPin = 1234;
    int pin;

    printf("Enter your 4-digit PIN: ");
    scanf("%d", &pin);

    // Check whether pin matches correctPin using if-else:

    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int correctPin = 1234;
    int pin;

    printf("Enter your 4-digit PIN: ");
    scanf("%d", &pin);

    if (pin == correctPin) {
        printf("Access Granted");
    } else {
        printf("Invalid PIN");
    }

    return 0;
}`,
    requiredSyntax: {
      requireScanf: true,
      requireBranch: true,
    },
    testCases: [
      {
        id: 'atm-c1-valid',
        label: 'Valid PIN (1234)',
        inputs: [1234],
        expectedDescription: 'Prints Access Granted / Welcome',
        expectedAnyGroups: [['access granted', 'welcome', 'pin verified']],
        forbiddenSubstrings: ['invalid pin', 'wrong pin', 'incorrect pin'],
      },
      {
        id: 'atm-c1-wrong',
        label: 'Wrong PIN (9999)',
        inputs: [9999],
        expectedDescription: 'Prints Invalid PIN / Wrong PIN',
        expectedAnyGroups: [['invalid pin', 'wrong pin', 'incorrect pin']],
        forbiddenSubstrings: ['access granted'],
      },
      {
        id: 'atm-c1-zero',
        label: 'Wrong PIN (0000)',
        inputs: [0],
        expectedDescription: 'Rejects 0000 as Invalid PIN',
        expectedAnyGroups: [['invalid pin', 'wrong pin', 'incorrect pin']],
        forbiddenSubstrings: ['access granted'],
      },
    ],
  },
  {
    id: 'atm-c2-ops',
    number: 2,
    difficulty: 'Medium',
    title: 'Challenge 2: ATM Operations',
    shortTitle: 'ATM Menu',
    xp: 50,
    summary: 'Add Check Balance, Deposit, and Withdraw menu actions with one run per execution.',
    prompt:
      'Start with int balance = 5000;. Read a menu choice (1 = Check Balance, 2 = Deposit Money, 3 = Withdraw Money). For Deposit or Withdraw, read amount with scanf(), update balance with arithmetic operators, and print the updated balance.',
    requirements: [
      'Keep int balance = 5000; as Ashish’s starting balance',
      'Read choice (1, 2, or 3) using scanf("%d", &choice);',
      'Option 1: Print current balance (5000)',
      'Option 2: Read amount, add to balance (balance += amount), and print new balance',
      'Option 3: Read amount, subtract from balance (balance -= amount), and print new balance',
    ],
    concepts: ['Arithmetic (+, -, +=, -=)', 'switch-case / else-if', 'scanf()'],
    starterTip: 'This menu runs once per execution — no loops required yet! Use switch (choice) or if / else if.',
    hint: 'Inside case 2: read amount, do balance = balance + amount;, and printf("New Balance: %d", balance);. Do the same with - in case 3.',
    starterCode: `#include <stdio.h>

int main() {
    int balance = 5000;
    int choice, amount;

    printf("1. Check Balance\\n2. Deposit\\n3. Withdraw\\n");
    scanf("%d", &choice);

    // Handle choice 1, 2, and 3 using switch or if-else-if:

    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int balance = 5000;
    int choice, amount;

    printf("1. Check Balance\\n2. Deposit\\n3. Withdraw\\n");
    scanf("%d", &choice);

    switch (choice) {
        case 1:
            printf("Balance: %d", balance);
            break;
        case 2:
            scanf("%d", &amount);
            balance = balance + amount;
            printf("New Balance: %d", balance);
            break;
        case 3:
            scanf("%d", &amount);
            balance = balance - amount;
            printf("New Balance: %d", balance);
            break;
        default:
            printf("Invalid Choice");
    }

    return 0;
}`,
    requiredSyntax: {
      requireScanf: true,
      requireBranch: true,
      requireArithmetic: true,
      requireBalanceInit: 5000,
    },
    testCases: [
      {
        id: 'atm-c2-check',
        label: 'Option 1: Check Balance',
        inputs: [1],
        expectedDescription: 'Displays 5000',
        expectedAnyGroups: [['5000']],
      },
      {
        id: 'atm-c2-deposit',
        label: 'Option 2: Deposit 1500',
        inputs: [2, 1500],
        expectedDescription: 'Updates balance to 6500',
        expectedAnyGroups: [['6500']],
      },
      {
        id: 'atm-c2-withdraw',
        label: 'Option 3: Withdraw 2000',
        inputs: [3, 2000],
        expectedDescription: 'Updates balance to 3000',
        expectedAnyGroups: [['3000']],
      },
    ],
  },
  {
    id: 'atm-c3-smart',
    number: 3,
    difficulty: 'Hard',
    title: 'Challenge 3: Smart ATM',
    shortTitle: 'Smart ATM',
    xp: 70,
    summary: 'Combine PIN security, menu choices, and full real-world validation rules.',
    prompt:
      'Build Ashish’s complete single-run Smart ATM (starting balance = 5000, correct PIN = 1234). First verify the PIN. Only if valid, read the menu choice (1=Balance, 2=Deposit, 3=Withdraw) and validate invalid choices, deposit <= 0, withdrawal <= 0, and insufficient balance (amount > balance).',
    requirements: [
      'Initialize int balance = 5000; and int correctPin = 1234;',
      'Wrong PIN → print "Invalid PIN" and stop (return 0;)',
      'Choice 1 → print current balance (5000)',
      'Choice 2 (Deposit) → if amount <= 0 print "Invalid Amount", else add & print new balance',
      'Choice 3 (Withdraw) → if amount <= 0 print "Invalid Amount", else if amount > balance print "Insufficient Balance", else subtract & print new balance',
      'Any other choice → print "Invalid Choice"',
    ],
    concepts: ['Nested if / switch', 'Validation Guards', 'Early return 0;', 'Level 1–6 Capstone'],
    starterTip: 'Handle the wrong PIN first with if (pin != correctPin) { printf("Invalid PIN"); return 0; } — it keeps the rest of your code clean!',
    hint: 'Use if (amount <= 0) for invalid deposit/withdraw, and else if (amount > balance) for "Insufficient Balance". Remember break; in every switch case.',
    starterCode: `#include <stdio.h>

int main() {
    int balance = 5000;
    int correctPin = 1234;
    int pin, choice, amount;

    scanf("%d", &pin);
    // 1. Validate PIN first

    scanf("%d", &choice);
    // 2. Implement Check Balance, Deposit, Withdraw & validations:

    return 0;
}`,
    solutionCode: `#include <stdio.h>

int main() {
    int balance = 5000;
    int correctPin = 1234;
    int pin, choice, amount;

    scanf("%d", &pin);
    if (pin != correctPin) {
        printf("Invalid PIN");
        return 0;
    }

    scanf("%d", &choice);
    switch (choice) {
        case 1:
            printf("Balance: %d", balance);
            break;
        case 2:
            scanf("%d", &amount);
            if (amount <= 0) {
                printf("Invalid Amount");
            } else {
                balance += amount;
                printf("Deposited! Balance: %d", balance);
            }
            break;
        case 3:
            scanf("%d", &amount);
            if (amount <= 0) {
                printf("Invalid Amount");
            } else if (amount > balance) {
                printf("Insufficient Balance");
            } else {
                balance -= amount;
                printf("Withdrawn! Balance: %d", balance);
            }
            break;
        default:
            printf("Invalid Choice");
    }

    return 0;
}`,
    requiredSyntax: {
      requireScanf: true,
      requireBranch: true,
      requireArithmetic: true,
      requireBalanceInit: 5000,
    },
    testCases: [
      {
        id: 'atm-c3-bad-pin',
        label: 'Wrong PIN (1111)',
        inputs: [1111],
        expectedDescription: 'Prints Invalid PIN and stops',
        expectedAnyGroups: [['invalid pin', 'wrong pin', 'incorrect pin']],
        forbiddenSubstrings: ['5000', 'deposited', 'withdrawn'],
      },
      {
        id: 'atm-c3-balance',
        label: 'Check Balance (PIN 1234, Choice 1)',
        inputs: [1234, 1],
        expectedDescription: 'Shows balance 5000',
        expectedAnyGroups: [['5000']],
      },
      {
        id: 'atm-c3-dep-ok',
        label: 'Valid Deposit +1000',
        inputs: [1234, 2, 1000],
        expectedDescription: 'Balance updates to 6000',
        expectedAnyGroups: [['6000']],
      },
      {
        id: 'atm-c3-dep-bad',
        label: 'Invalid Deposit -200',
        inputs: [1234, 2, -200],
        expectedDescription: 'Rejects negative deposit',
        expectedAnyGroups: [['invalid']],
        forbiddenSubstrings: ['4800'],
      },
      {
        id: 'atm-c3-wd-ok',
        label: 'Valid Withdraw 1200',
        inputs: [1234, 3, 1200],
        expectedDescription: 'Balance updates to 3800',
        expectedAnyGroups: [['3800']],
      },
      {
        id: 'atm-c3-wd-low',
        label: 'Insufficient Balance (9000)',
        inputs: [1234, 3, 9000],
        expectedDescription: 'Prints Insufficient Balance',
        expectedAnyGroups: [['insufficient']],
        forbiddenSubstrings: ['-4000'],
      },
      {
        id: 'atm-c3-wd-bad',
        label: 'Invalid Withdraw (-100)',
        inputs: [1234, 3, -100],
        expectedDescription: 'Rejects negative withdrawal',
        expectedAnyGroups: [['invalid']],
        forbiddenSubstrings: ['5100'],
      },
      {
        id: 'atm-c3-bad-choice',
        label: 'Invalid Menu Choice (9)',
        inputs: [1234, 9],
        expectedDescription: 'Prints Invalid Choice',
        expectedAnyGroups: [['invalid']],
      },
    ],
  },
];
