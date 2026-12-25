import type { AtmChallenge } from '../types/quest';

export const ATM_HINT_COST_COINS = 100;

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
    title: 'Step 1: PIN Verification',
    shortTitle: 'PIN Check',
    xp: 30,
    summary: 'Start your atm_simulator.c file by protecting Ashish’s account with a 4-digit PIN.',
    prompt:
      'Start writing your complete atm_simulator.c program from scratch. Ask for a 4-digit PIN using scanf() and verify it against correctPin (1234). Print "Access Granted" if valid, or "Invalid PIN" and stop if wrong — you will keep expanding this exact same code in Steps 2 and 3!',
    requirements: [
      'Write #include <stdio.h>, int main(), and return 0;',
      'Declare int correctPin = 1234; and int pin;',
      'Read the user input with scanf("%d", &pin);',
      'Valid PIN (1234) → print "Access Granted"; Wrong PIN → print "Invalid PIN" and stop',
    ],
    concepts: ['Variables', 'scanf()', 'printf()', 'if-else'],
    starterTip: 'Use == (or != with an early return 0;) so you can easily add the ATM menu right below it in Step 2!',
    hint: 'Start with #include <stdio.h> and int main(). Declare int correctPin = 1234; and int pin;, read pin with scanf("%d", &pin);. If pin != correctPin, print "Invalid PIN" and return 0; otherwise print "Access Granted".',
    hintCodeLines: [
      'if (pin != correctPin) { printf("Invalid PIN"); return 0; }',
      'printf("Access Granted\\n");',
    ],
    starterCode: '',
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
    title: 'Step 2: Add ATM Menu Operations',
    shortTitle: 'Add Menu',
    xp: 50,
    summary: 'Keep your Step 1 PIN check and add Check Balance, Deposit, and Withdraw below it.',
    prompt:
      'Keep your PIN check from Step 1 right in the same atm_simulator.c! Now add int balance = 5000;, choice, and amount. Only after a valid PIN, read choice (1 = Check Balance, 2 = Deposit, 3 = Withdraw), update balance with arithmetic operators, and print the result.',
    requirements: [
      'Keep your Step 1 PIN check (wrong PIN still prints "Invalid PIN" and stops)',
      'Declare int balance = 5000;, choice, and amount;',
      'Read choice (1, 2, or 3) using scanf("%d", &choice); after valid PIN',
      'Option 1: Print current balance (5000)',
      'Option 2: Read amount, add to balance (balance += amount), and print new balance',
      'Option 3: Read amount, subtract from balance (balance -= amount), and print new balance',
    ],
    concepts: ['Arithmetic (+, -, +=, -=)', 'switch-case / else-if', 'Single-Run Menu'],
    starterTip: 'Do NOT delete your Step 1 code — just keep building right after the PIN check! No loops needed yet.',
    hint: 'Add int balance = 5000;, choice, and amount. After checking pin != correctPin (and returning 0 if wrong), read choice with scanf("%d", &choice);. Use switch (choice) with case 1 (print balance), case 2 (read amount, add, print), and case 3 (read amount, subtract, print).',
    hintCodeLines: [
      'int balance = 5000, choice, amount; scanf("%d", &choice);',
      'if (choice == 1) printf("Balance: %d", balance);',
    ],
    starterCode: '',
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
    printf("Access Granted\\n");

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
        id: 'atm-c2-bad-pin',
        label: 'Wrong PIN (9999)',
        inputs: [9999],
        expectedDescription: 'Still rejects wrong PIN and stops',
        expectedAnyGroups: [['invalid pin', 'wrong pin', 'incorrect pin']],
        forbiddenSubstrings: ['5000'],
      },
      {
        id: 'atm-c2-check',
        label: 'PIN 1234 → Option 1: Check Balance',
        inputs: [1234, 1],
        expectedDescription: 'Displays 5000',
        expectedAnyGroups: [['5000']],
      },
      {
        id: 'atm-c2-deposit',
        label: 'PIN 1234 → Option 2: Deposit 1500',
        inputs: [1234, 2, 1500],
        expectedDescription: 'Updates balance to 6500',
        expectedAnyGroups: [['6500']],
      },
      {
        id: 'atm-c2-withdraw',
        label: 'PIN 1234 → Option 3: Withdraw 2000',
        inputs: [1234, 3, 2000],
        expectedDescription: 'Updates balance to 3000',
        expectedAnyGroups: [['3000']],
      },
    ],
  },
  {
    id: 'atm-c3-smart',
    number: 3,
    difficulty: 'Hard',
    title: 'Step 3: Add Smart Validations',
    shortTitle: 'Smart Guards',
    xp: 70,
    summary: 'Finish the same atm_simulator.c with invalid amount, insufficient balance & bad choice checks.',
    prompt:
      'Keep your Step 1 & Step 2 code right here in atm_simulator.c! Now add safety validations inside your menu so Ashish’s ATM rejects invalid deposit/withdrawal amounts (<= 0), insufficient balance (amount > balance), and invalid menu choices.',
    requirements: [
      'Keep your PIN check (wrong PIN → "Invalid PIN" and stop) and int balance = 5000;',
      'Deposit (choice 2) → if amount <= 0 print "Invalid Amount", else add & print balance',
      'Withdraw (choice 3) → if amount <= 0 print "Invalid Amount", else if amount > balance print "Insufficient Balance", else subtract & print balance',
      'Any other choice → print "Invalid Choice"',
    ],
    concepts: ['Nested if / switch', 'Validation Guards', 'Early return 0;', 'Complete ATM App'],
    starterTip: 'Just add if / else if guards inside your existing deposit, withdraw, and default blocks — no rewriting needed!',
    hint: 'Inside case 2 check if (amount <= 0) for "Invalid Amount" before updating balance. Inside case 3 check amount <= 0 first, then else if (amount > balance) for "Insufficient Balance". Add default: printf("Invalid Choice");.',
    hintCodeLines: [
      'if (amount <= 0) printf("Invalid Amount");',
      'else if (amount > balance) printf("Insufficient Balance");',
    ],
    starterCode: '',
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
    printf("Access Granted\\n");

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
