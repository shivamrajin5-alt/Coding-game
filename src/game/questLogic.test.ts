import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { evaluateAtmChallenge, evaluateCCode } from './cEvaluator';
import {
  DEFAULT_PROGRESS,
  EXTRA_HEART_COST_COINS,
  HINT_COST_COINS,
  canAffordCoins,
  canCompleteVideo,
  checkOrderMatch,
  clampSeekTime,
  computeBossRewardXp,
  computeWatchPercent,
  didRankUp,
  formatTimeMmSs,
  getAtmMissionState,
  getEarnedCoins,
  isAtmMissionCompleted,
  isAtmMissionUnlocked,
  markAtmChallengeCompleted,
  getLevel2State,
  getLevel3State,
  getLevel4State,
  getLevel5State,
  getLevel6State,
  getLevel7State,
  getPlayerCoins,
  getPlayerRank,
  isLevel1Completed,
  isLevel2Completed,
  isLevel2Unlocked,
  isLevel3Completed,
  isLevel3Unlocked,
  isLevel4Completed,
  isLevel4Unlocked,
  isLevel5Completed,
  isLevel5Unlocked,
  isLevel6Completed,
  isLevel6Unlocked,
  isLevel7Completed,
  isLevel7Unlocked,
  isStageUnlocked,
  markLevel2StageCompleted,
  markLevel3StageCompleted,
  markLevel4StageCompleted,
  markLevel5StageCompleted,
  markLevel6StageCompleted,
  markLevel7StageCompleted,
  markStageCompleted,
  moveArrayItem,
  seededShuffle,
  spendCoins,
} from './questLogic';
import {
  BOSS_QUESTIONS,
  CODE_ASSEMBLY_LINES,
  HISTORICAL_TIMELINE_ITEMS,
  LEVEL1_CODING_CHALLENGES,
  LEVEL1_MCQS,
} from '../data/level1';
import {
  LEVEL2_BOSS_QUESTIONS,
  LEVEL2_CODING_CHALLENGES,
  LEVEL2_MCQS,
  LEVEL2_SWAP_ASSEMBLY_LINES,
  LEVEL2_TYPE_ORDER_ITEMS,
} from '../data/level2';
import {
  LEVEL3_ASSEMBLY_LINES,
  LEVEL3_BOSS_QUESTIONS,
  LEVEL3_CODING_CHALLENGES,
  LEVEL3_MCQS,
  LEVEL3_TOKEN_ORDER_ITEMS,
} from '../data/level3';
import {
  LEVEL4_BOSS_QUESTIONS,
  LEVEL4_CODING_CHALLENGES,
  LEVEL4_IO_ASSEMBLY_LINES,
  LEVEL4_MCQS,
  LEVEL4_SPECIFIER_ORDER_ITEMS,
} from '../data/level4';
import {
  LEVEL5_BOSS_QUESTIONS,
  LEVEL5_CALC_ASSEMBLY_LINES,
  LEVEL5_CODING_CHALLENGES,
  LEVEL5_MCQS,
  LEVEL5_PRECEDENCE_ITEMS,
} from '../data/level5';
import {
  LEVEL6_BOSS_QUESTIONS,
  LEVEL6_CODING_CHALLENGES,
  LEVEL6_FLOW_ITEMS,
  LEVEL6_MCQS,
  LEVEL6_SWITCH_ASSEMBLY_LINES,
  LEVEL6_VIDEO_SRC,
} from '../data/level6';
import {
  LEVEL7_BOSS_QUESTIONS,
  LEVEL7_CODING_CHALLENGES,
  LEVEL7_LOOP_ASSEMBLY_LINES,
  LEVEL7_LOOP_FLOW_ITEMS,
  LEVEL7_MCQS,
  LEVEL7_VIDEO_SRC,
} from '../data/level7';
import { LEVEL1_VIDEO_SRC } from '../data/level1';
import { LEVEL2_VIDEO_SRC } from '../data/level2';
import { LEVEL3_VIDEO_SRC } from '../data/level3';
import { LEVEL4_VIDEO_SRC } from '../data/level4';
import { LEVEL5_VIDEO_SRC } from '../data/level5';
import { ATM_CHALLENGES, ATM_HINT_COST_COINS, ATM_MISSION_META } from '../data/atmMission';

test('cEvaluator accepts valid Hello C solution', () => {
  const challenge = LEVEL1_CODING_CHALLENGES[0];
  const res = evaluateCCode(challenge.solutionCode, challenge);
  assert.equal(res.success, true);
  assert.equal(res.stdout, 'Hello C');
  assert.equal(res.errors.length, 0);
});

test('cEvaluator catches missing semicolon and missing include', () => {
  const challenge = LEVEL1_CODING_CHALLENGES[0];
  const badCode = `int main() {\n  printf("Hello C")\n  return 0;\n}`;
  const res = evaluateCCode(badCode, challenge);
  assert.equal(res.success, false);
  assert.ok(res.errors.some((e) => e.includes('stdio.h')));
  assert.ok(res.errors.some((e) => e.includes('semicolon')));
});

test('cEvaluator evaluates integer variable substitution for 1972 challenge', () => {
  const challenge = LEVEL1_CODING_CHALLENGES[1];
  const res = evaluateCCode(challenge.solutionCode, challenge);
  assert.equal(res.success, true);
  assert.equal(res.stdout, '1972');

  const wrongVal = evaluateCCode(
    `#include <stdio.h>\nint main() { int year = 1970; printf("%d", year); return 0; }`,
    challenge
  );
  assert.equal(wrongVal.success, false);
  assert.equal(wrongVal.stdout, '1970');
});

test('cEvaluator requires newline escape for two-line tribute', () => {
  const challenge = LEVEL1_CODING_CHALLENGES[2];
  const ok = evaluateCCode(challenge.solutionCode, challenge);
  assert.equal(ok.success, true);
  assert.equal(ok.stdout, 'C Language\nDennis Ritchie');

  const missingNewline = evaluateCCode(
    `#include <stdio.h>\nint main() { printf("C Language Dennis Ritchie"); return 0; }`,
    challenge
  );
  assert.equal(missingNewline.success, false);
});

test('stage unlock and XP progression avoid double-counting', () => {
  assert.equal(isStageUnlocked(1, []), true);
  assert.equal(isStageUnlocked(2, []), false);

  const after1 = markStageCompleted(DEFAULT_PROGRESS, 1, 150, 'video_explorer');
  assert.equal(after1.xp, 150);
  assert.equal(isStageUnlocked(2, after1.level1CompletedStages), true);
  assert.deepEqual(after1.unlockedBadges, ['video_explorer']);

  const repeat1 = markStageCompleted(after1, 1, 150, 'video_explorer');
  assert.equal(repeat1.xp, 150);
  assert.equal(repeat1.unlockedBadges.length, 1);
});

test('checkOrderMatch validates timeline and code assembly puzzles', () => {
  const orderedIds = HISTORICAL_TIMELINE_ITEMS.map((item) => item.id);
  const right = checkOrderMatch(orderedIds, HISTORICAL_TIMELINE_ITEMS);
  assert.equal(right.allCorrect, true);
  assert.equal(right.correctPositions, HISTORICAL_TIMELINE_ITEMS.length);

  const swapped = moveArrayItem(orderedIds, 0, 1);
  const wrong = checkOrderMatch(swapped, HISTORICAL_TIMELINE_ITEMS);
  assert.equal(wrong.allCorrect, false);
  assert.equal(wrong.correctPositions, HISTORICAL_TIMELINE_ITEMS.length - 2);

  const shuffled = seededShuffle(
    CODE_ASSEMBLY_LINES.map((l) => l.id),
    42
  );
  assert.equal(checkOrderMatch(shuffled, CODE_ASSEMBLY_LINES).allCorrect, false);
});

test('rank progression follows exact 6-tier XP ladder and time formatting', () => {
  assert.equal(getPlayerRank(0).title, 'Beginner');
  assert.equal(getPlayerRank(1999).title, 'Beginner');
  assert.equal(getPlayerRank(2000).title, 'Code Explorer');
  assert.equal(getPlayerRank(2999).title, 'Code Explorer');
  assert.equal(getPlayerRank(3000).title, 'Logic Warrior');
  assert.equal(getPlayerRank(4499).title, 'Logic Warrior');
  assert.equal(getPlayerRank(4500).title, 'C Champion');
  assert.equal(getPlayerRank(5499).title, 'C Champion');
  assert.equal(getPlayerRank(5500).title, 'Code Master');
  assert.equal(getPlayerRank(6500).title, 'Code Master');
  assert.equal(getPlayerRank(7999).title, 'Code Master');
  assert.equal(getPlayerRank(8000).title, 'C Legend');
  assert.equal(getPlayerRank(8000).isMax, true);
  assert.equal(getPlayerRank(9500).progressPct, 100);
  assert.equal(formatTimeMmSs(0), '0:00');
  assert.equal(formatTimeMmSs(74), '1:14');
  assert.equal(formatTimeMmSs(281), '4:41');
});

test('coins can be spent for hints (150) and extra hearts (100) without going negative', () => {
  assert.equal(HINT_COST_COINS, 150);
  assert.equal(EXTRA_HEART_COST_COINS, 100);
  const starter = { ...DEFAULT_PROGRESS, xp: 450, unlockedBadges: ['video_explorer'] };
  // Earned: floor(450/2) + 25 = 250 coins
  assert.equal(getEarnedCoins(starter), 250);
  assert.equal(getPlayerCoins(starter), 250);
  assert.equal(canAffordCoins(starter, HINT_COST_COINS), true);
  assert.equal(canAffordCoins(starter, EXTRA_HEART_COST_COINS), true);

  const afterHint = spendCoins(starter, HINT_COST_COINS);
  assert.equal(getPlayerCoins(afterHint), 100);

  const afterHeart = spendCoins(afterHint, EXTRA_HEART_COST_COINS);
  assert.equal(getPlayerCoins(afterHeart), 0);

  // Attempting to overspend leaves balance unchanged
  const refused = spendCoins(afterHeart, HINT_COST_COINS);
  assert.equal(getPlayerCoins(refused), 0);
  assert.equal(refused.coinsSpent, 250);
});

test('didRankUp detects upward rank crossings and ignores same-tier or resets', () => {
  assert.equal(didRankUp(0, 1999), null);
  assert.equal(didRankUp(1999, 2000), 'Code Explorer');
  assert.equal(didRankUp(2500, 3100), 'Logic Warrior');
  assert.equal(didRankUp(4400, 4600), 'C Champion');
  assert.equal(didRankUp(5400, 5600), 'Code Master');
  assert.equal(didRankUp(7900, 8000), 'C Legend');
  assert.equal(didRankUp(3200, 0), null);
  assert.equal(didRankUp(2500, 2500), null);
});

test('clampSeekTime blocks forward skipping while allowing rewind', () => {
  const skip = clampSeekTime(120, 30);
  assert.equal(skip.blocked, true);
  assert.equal(skip.time, 30);

  const rewind = clampSeekTime(10, 30);
  assert.equal(rewind.blocked, false);
  assert.equal(rewind.time, 10);

  const jitter = clampSeekTime(30.8, 30);
  assert.equal(jitter.blocked, false);
  assert.equal(jitter.time, 30.8);
});

test('canCompleteVideo and computeWatchPercent strictly require full watch', () => {
  assert.equal(canCompleteVideo(0, 280), false);
  assert.equal(canCompleteVideo(200, 280), false);
  assert.equal(canCompleteVideo(277, 280), false);
  assert.equal(canCompleteVideo(278, 280), true);
  assert.equal(canCompleteVideo(280, 280), true);

  assert.equal(computeWatchPercent(0, 280), 0);
  assert.equal(computeWatchPercent(140, 280), 50);
  assert.equal(computeWatchPercent(280, 280), 100);
});

test('boss challenge follows exact 3-round flow totaling 80 XP', () => {
  assert.equal(BOSS_QUESTIONS.length, 3);
  assert.deepEqual(
    BOSS_QUESTIONS.map((q) => ({
      round: q.roundLabel,
      title: q.challengeTitle,
      xp: q.xp,
    })),
    [
      { round: 'Round 1', title: 'Predict the Output', xp: 20 },
      { round: 'Round 2', title: 'Find the Bug', xp: 30 },
      { round: 'Round 3', title: 'Code Detective', xp: 30 },
    ]
  );
  assert.equal(computeBossRewardXp(BOSS_QUESTIONS), 80);
});

test('level 1 and level 2 MCQs use beginner Easy and Medium difficulties only', () => {
  const l1Diffs = LEVEL1_MCQS.map((q) => q.difficulty);
  assert.ok(l1Diffs.includes('Easy'));
  assert.ok(l1Diffs.includes('Medium'));
  assert.ok(!l1Diffs.includes('Hard'));

  const l2Diffs = LEVEL2_MCQS.map((q) => q.difficulty);
  assert.ok(l2Diffs.includes('Easy'));
  assert.ok(l2Diffs.includes('Medium'));
  assert.ok(!l2Diffs.includes('Hard'));

  // Ensure Easy and Medium are mixed in Level 2 (not strictly grouped)
  let transitions = 0;
  for (let i = 1; i < l2Diffs.length; i += 1) {
    if (l2Diffs[i] !== l2Diffs[i - 1]) transitions += 1;
  }
  assert.ok(transitions >= 4, `Expected mixed Easy/Medium difficulties, got ${l2Diffs.join(',')}`);
});

test('cEvaluator validates all Level 2 coding challenges and blocks hardcoded swap', () => {
  for (const ch of LEVEL2_CODING_CHALLENGES) {
    const res = evaluateCCode(ch.solutionCode, ch);
    assert.equal(res.success, true, `Expected ${ch.id} solution to pass: ${res.errors.join('; ')}`);
  }

  // Score challenge rejects wrong integer value
  const scoreChallenge = LEVEL2_CODING_CHALLENGES[0];
  const wrongScore = evaluateCCode(
    `#include <stdio.h>\nint main() { int score = 50; printf("Score: %d", score); return 0; }`,
    scoreChallenge
  );
  assert.equal(wrongScore.success, false);

  // Swap challenge rejects hardcoded overwrite without temp variable
  const swapChallenge = LEVEL2_CODING_CHALLENGES[2];
  const fakeSwap = evaluateCCode(
    `#include <stdio.h>\nint main() { int tea = 1; int milk = 2; tea = 2; milk = 1; printf("tea=%d milk=%d", tea, milk); return 0; }`,
    swapChallenge
  );
  assert.equal(fakeSwap.success, false);
});

test('level 2 puzzles, progression, and beginner-friendly 3-round boss flow totaling 80 XP', () => {
  assert.equal(
    checkOrderMatch(
      LEVEL2_TYPE_ORDER_ITEMS.map((i) => i.id),
      LEVEL2_TYPE_ORDER_ITEMS
    ).allCorrect,
    true
  );
  assert.equal(
    checkOrderMatch(
      LEVEL2_SWAP_ASSEMBLY_LINES.map((i) => i.id),
      LEVEL2_SWAP_ASSEMBLY_LINES
    ).allCorrect,
    true
  );

  assert.equal(LEVEL2_BOSS_QUESTIONS.length, 3);
  assert.equal(computeBossRewardXp(LEVEL2_BOSS_QUESTIONS), 80);
  assert.deepEqual(
    BOSS_QUESTIONS.map((q) => q.difficulty),
    ['Easy', 'Easy', 'Medium']
  );
  assert.deepEqual(
    LEVEL2_BOSS_QUESTIONS.map((q) => ({
      round: q.roundLabel,
      title: q.challengeTitle,
      xp: q.xp,
      difficulty: q.difficulty,
    })),
    [
      { round: 'Round 1', title: 'Predict the Output', xp: 20, difficulty: 'Easy' },
      { round: 'Round 2', title: 'Find the Bug', xp: 30, difficulty: 'Easy' },
      { round: 'Round 3', title: 'Code Detective', xp: 30, difficulty: 'Medium' },
    ]
  );

  const afterL2S1 = markLevel2StageCompleted(DEFAULT_PROGRESS, 1, 150, 'l2_video_explorer', {
    videoWatched: true,
  });
  assert.equal(afterL2S1.xp, 150);
  assert.equal(getLevel2State(afterL2S1).completedStages.includes(1), true);
  assert.ok(afterL2S1.unlockedBadges.includes('l2_video_explorer'));
  const repeated = markLevel2StageCompleted(afterL2S1, 1, 150, 'l2_video_explorer');
  assert.equal(repeated.xp, 150);
});

test('Level 2 stays strictly locked until Level 1 is completed', () => {
  assert.equal(isLevel1Completed(DEFAULT_PROGRESS), false);
  assert.equal(isLevel2Unlocked(DEFAULT_PROGRESS), false);

  const partialL1 = {
    ...DEFAULT_PROGRESS,
    level1CompletedStages: [1, 2, 3, 4] as (1 | 2 | 3 | 4)[],
    bossDefeated: false,
  };
  assert.equal(isLevel1Completed(partialL1), false);
  assert.equal(isLevel2Unlocked(partialL1), false);

  const completedL1 = {
    ...DEFAULT_PROGRESS,
    level1CompletedStages: [1, 2, 3, 4, 5] as (1 | 2 | 3 | 4 | 5)[],
    bossDefeated: true,
  };
  assert.equal(isLevel1Completed(completedL1), true);
  assert.equal(isLevel2Unlocked(completedL1), true);
});

test('level 3 MCQs, coding challenges, puzzles, and boss follow C Tokens lesson & beginner rules', () => {
  const l3Diffs = LEVEL3_MCQS.map((q) => q.difficulty);
  assert.equal(LEVEL3_MCQS.length, 8);
  assert.ok(l3Diffs.includes('Easy'));
  assert.ok(l3Diffs.includes('Medium'));
  assert.ok(!l3Diffs.includes('Hard'));

  for (const ch of LEVEL3_CODING_CHALLENGES) {
    const pass = evaluateCCode(ch.solutionCode, ch);
    assert.equal(pass.success, true, `Expected ${ch.id} solution to pass: ${pass.errors.join('; ')}`);
    const failStarter = evaluateCCode(ch.starterCode, ch);
    assert.equal(failStarter.success, false, `Expected ${ch.id} starter code to fail before fixing`);
  }

  assert.equal(
    checkOrderMatch(
      LEVEL3_TOKEN_ORDER_ITEMS.map((i) => i.id),
      LEVEL3_TOKEN_ORDER_ITEMS
    ).allCorrect,
    true
  );
  assert.equal(
    checkOrderMatch(
      LEVEL3_ASSEMBLY_LINES.map((i) => i.id),
      LEVEL3_ASSEMBLY_LINES
    ).allCorrect,
    true
  );

  assert.equal(LEVEL3_BOSS_QUESTIONS.length, 3);
  assert.equal(computeBossRewardXp(LEVEL3_BOSS_QUESTIONS), 80);
  assert.deepEqual(
    LEVEL3_BOSS_QUESTIONS.map((q) => ({
      round: q.roundLabel,
      title: q.challengeTitle,
      xp: q.xp,
      difficulty: q.difficulty,
    })),
    [
      { round: 'Round 1', title: 'Predict the Output', xp: 20, difficulty: 'Easy' },
      { round: 'Round 2', title: 'Find the Bug', xp: 30, difficulty: 'Easy' },
      { round: 'Round 3', title: 'Code Detective', xp: 30, difficulty: 'Medium' },
    ]
  );

  const afterL3S1 = markLevel3StageCompleted(DEFAULT_PROGRESS, 1, 150, 'l3_video_explorer', {
    videoWatched: true,
  });
  assert.equal(afterL3S1.xp, 150);
  assert.equal(getLevel3State(afterL3S1).completedStages.includes(1), true);
  assert.ok(afterL3S1.unlockedBadges.includes('l3_video_explorer'));
  const repeated = markLevel3StageCompleted(afterL3S1, 1, 150, 'l3_video_explorer');
  assert.equal(repeated.xp, 150);
});

test('Level 3 stays strictly locked until Level 2 is completed', () => {
  assert.equal(isLevel2Completed(DEFAULT_PROGRESS), false);
  assert.equal(isLevel3Unlocked(DEFAULT_PROGRESS), false);

  const completedL1Only = {
    ...DEFAULT_PROGRESS,
    level1CompletedStages: [1, 2, 3, 4, 5] as (1 | 2 | 3 | 4 | 5)[],
    bossDefeated: true,
  };
  assert.equal(isLevel2Unlocked(completedL1Only), true);
  assert.equal(isLevel2Completed(completedL1Only), false);
  assert.equal(isLevel3Unlocked(completedL1Only), false);

  const partialL2 = markLevel2StageCompleted(completedL1Only, 4, 100);
  assert.equal(isLevel3Unlocked(partialL2), false);

  const completedL2 = markLevel2StageCompleted(partialL2, 5, 80, 'l2_vault_breaker', {
    bossDefeated: true,
  });
  assert.equal(isLevel2Completed(completedL2), true);
  assert.equal(isLevel3Unlocked(completedL2), true);
  assert.equal(isLevel3Completed(completedL2), false);

  const completedL3 = markLevel3StageCompleted(completedL2, 5, 80, 'l3_compiler_victor', {
    bossDefeated: true,
  });
  assert.equal(isLevel3Completed(completedL3), true);
});

test('level 4 MCQs, scanf coding challenges, puzzles, and tricky 4-round boss totaling 150 XP', () => {
  const l4Diffs = LEVEL4_MCQS.map((q) => q.difficulty);
  assert.equal(LEVEL4_MCQS.length, 8);
  assert.ok(l4Diffs.includes('Easy'));
  assert.ok(l4Diffs.includes('Medium'));
  assert.ok(!l4Diffs.includes('Hard'));

  for (const ch of LEVEL4_CODING_CHALLENGES) {
    const pass = evaluateCCode(ch.solutionCode, ch);
    assert.equal(pass.success, true, `Expected ${ch.id} solution to pass: ${pass.errors.join('; ')}`);
    const failStarter = evaluateCCode(ch.starterCode, ch);
    assert.equal(failStarter.success, false, `Expected ${ch.id} starter code to fail before fixing`);
  }

  // Catch missing & and wrong %f on int in Challenge 2
  const ageChallenge = LEVEL4_CODING_CHALLENGES[1];
  const missingAmp = evaluateCCode(
    `#include <stdio.h>\nint main() { int age = 0; scanf("%d", age); printf("Your age is %d", age); return 0; }`,
    ageChallenge
  );
  assert.equal(missingAmp.success, false);
  assert.ok(missingAmp.errors.some((e) => e.includes('&')));

  // Catch %f instead of %lf for double in Challenge 3
  const doubleChallenge = LEVEL4_CODING_CHALLENGES[2];
  const wrongDoubleSpec = evaluateCCode(
    `#include <stdio.h>\nint main() { double marks = 0; scanf("%f", &marks); printf("Marks: %.2f", marks); return 0; }`,
    doubleChallenge
  );
  assert.equal(wrongDoubleSpec.success, false);
  assert.ok(wrongDoubleSpec.errors.some((e) => e.includes('%lf')));

  assert.equal(
    checkOrderMatch(
      LEVEL4_SPECIFIER_ORDER_ITEMS.map((i) => i.id),
      LEVEL4_SPECIFIER_ORDER_ITEMS
    ).allCorrect,
    true
  );
  assert.equal(
    checkOrderMatch(
      LEVEL4_IO_ASSEMBLY_LINES.map((i) => i.id),
      LEVEL4_IO_ASSEMBLY_LINES
    ).allCorrect,
    true
  );

  assert.equal(LEVEL4_BOSS_QUESTIONS.length, 4);
  assert.equal(computeBossRewardXp(LEVEL4_BOSS_QUESTIONS), 150);
  assert.deepEqual(
    LEVEL4_BOSS_QUESTIONS.map((q) => ({
      round: q.roundLabel,
      xp: q.xp,
      difficulty: q.difficulty,
    })),
    [
      { round: 'Round 1', xp: 30, difficulty: 'Medium' },
      { round: 'Round 2', xp: 35, difficulty: 'Hard' },
      { round: 'Round 3', xp: 40, difficulty: 'Hard' },
      { round: 'Round 4', xp: 45, difficulty: 'Hard' },
    ]
  );

  const afterL4S1 = markLevel4StageCompleted(DEFAULT_PROGRESS, 1, 150, 'l4_video_explorer', {
    videoWatched: true,
  });
  assert.equal(afterL4S1.xp, 150);
  assert.equal(getLevel4State(afterL4S1).completedStages.includes(1), true);
  assert.ok(afterL4S1.unlockedBadges.includes('l4_video_explorer'));
  const repeated = markLevel4StageCompleted(afterL4S1, 1, 150, 'l4_video_explorer');
  assert.equal(repeated.xp, 150);
});

test('Level 4 stays strictly locked until Levels 1, 2, and 3 are completed', () => {
  assert.equal(isLevel4Unlocked(DEFAULT_PROGRESS), false);
  assert.equal(isLevel4Completed(DEFAULT_PROGRESS), false);

  const l1Done = {
    ...DEFAULT_PROGRESS,
    level1CompletedStages: [1, 2, 3, 4, 5] as (1 | 2 | 3 | 4 | 5)[],
    bossDefeated: true,
  };
  assert.equal(isLevel4Unlocked(l1Done), false);

  const l2Done = markLevel2StageCompleted(l1Done, 5, 80, 'l2_vault_breaker', {
    bossDefeated: true,
  });
  assert.equal(isLevel4Unlocked(l2Done), false);

  const l3Partial = markLevel3StageCompleted(l2Done, 4, 100);
  assert.equal(isLevel4Unlocked(l3Partial), false);

  const l3Done = markLevel3StageCompleted(l3Partial, 5, 80, 'l3_compiler_victor', {
    bossDefeated: true,
  });
  assert.equal(isLevel4Unlocked(l3Done), true);
  assert.equal(isLevel4Completed(l3Done), false);

  const l4Done = markLevel4StageCompleted(l3Done, 5, 150, 'l4_conversation_master', {
    bossDefeated: true,
  });
  assert.equal(isLevel4Completed(l4Done), true);
});

test('level 5 operators MCQs, coding challenges, puzzles, and boss stay Easy-to-Medium', () => {
  const l5Diffs = LEVEL5_MCQS.map((q) => q.difficulty);
  assert.equal(LEVEL5_MCQS.length, 9);
  assert.ok(l5Diffs.includes('Easy'));
  assert.ok(l5Diffs.includes('Medium'));
  assert.ok(!l5Diffs.includes('Hard'));

  for (const ch of LEVEL5_CODING_CHALLENGES) {
    const pass = evaluateCCode(ch.solutionCode, ch);
    assert.equal(pass.success, true, `Expected ${ch.id} solution to pass: ${pass.errors.join('; ')}`);
    const failStarter = evaluateCCode(ch.starterCode, ch);
    assert.equal(failStarter.success, false, `Expected ${ch.id} starter code to fail before solving`);
  }

  // Verify operator precedence and relational/logical parsing directly
  const precedenceCheck = evaluateCCode(
    `#include <stdio.h>\nint main() { int r = 10 + 5 * 2; printf("%d", r); return 0; }`,
    {
      ...LEVEL5_CODING_CHALLENGES[2],
      expectedOutput: '20',
      requiredChecks: {},
    }
  );
  assert.equal(precedenceCheck.success, true);
  assert.equal(precedenceCheck.stdout, '20');

  const logicCheck = evaluateCCode(
    `#include <stdio.h>\nint main() { int p = 1, t = 0; printf("%d %d %d", p && t, (p || t) && !t, 10 == 10); return 0; }`,
    {
      ...LEVEL5_CODING_CHALLENGES[0],
      expectedOutput: '0 1 1',
      requiredChecks: {},
    }
  );
  assert.equal(logicCheck.success, true);
  assert.equal(logicCheck.stdout, '0 1 1');

  assert.equal(
    checkOrderMatch(
      LEVEL5_PRECEDENCE_ITEMS.map((i) => i.id),
      LEVEL5_PRECEDENCE_ITEMS
    ).allCorrect,
    true
  );
  assert.equal(
    checkOrderMatch(
      LEVEL5_CALC_ASSEMBLY_LINES.map((i) => i.id),
      LEVEL5_CALC_ASSEMBLY_LINES
    ).allCorrect,
    true
  );

  assert.equal(LEVEL5_BOSS_QUESTIONS.length, 3);
  assert.equal(computeBossRewardXp(LEVEL5_BOSS_QUESTIONS), 80);
  assert.deepEqual(
    LEVEL5_BOSS_QUESTIONS.map((q) => ({
      round: q.roundLabel,
      xp: q.xp,
      difficulty: q.difficulty,
    })),
    [
      { round: 'Round 1', xp: 20, difficulty: 'Easy' },
      { round: 'Round 2', xp: 30, difficulty: 'Easy' },
      { round: 'Round 3', xp: 30, difficulty: 'Medium' },
    ]
  );

  const afterL5S1 = markLevel5StageCompleted(DEFAULT_PROGRESS, 1, 150, 'l5_video_explorer', {
    videoWatched: true,
  });
  assert.equal(afterL5S1.xp, 150);
  assert.equal(getLevel5State(afterL5S1).completedStages.includes(1), true);
  assert.ok(afterL5S1.unlockedBadges.includes('l5_video_explorer'));
  const repeated = markLevel5StageCompleted(afterL5S1, 1, 150, 'l5_video_explorer');
  assert.equal(repeated.xp, 150);
});

test('Level 5 stays strictly locked until Levels 1 through 4 are completed', () => {
  assert.equal(isLevel5Unlocked(DEFAULT_PROGRESS), false);
  assert.equal(isLevel5Completed(DEFAULT_PROGRESS), false);

  const l1 = {
    ...DEFAULT_PROGRESS,
    level1CompletedStages: [1, 2, 3, 4, 5] as (1 | 2 | 3 | 4 | 5)[],
    bossDefeated: true,
  };
  const l2 = markLevel2StageCompleted(l1, 5, 80, 'l2_vault_breaker', { bossDefeated: true });
  const l3 = markLevel3StageCompleted(l2, 5, 80, 'l3_compiler_victor', { bossDefeated: true });
  assert.equal(isLevel5Unlocked(l3), false);

  const l4Partial = markLevel4StageCompleted(l3, 4, 100);
  assert.equal(isLevel5Unlocked(l4Partial), false);

  const l4Done = markLevel4StageCompleted(l4Partial, 5, 150, 'l4_conversation_master', {
    bossDefeated: true,
  });
  assert.equal(isLevel5Unlocked(l4Done), true);
  assert.equal(isLevel5Completed(l4Done), false);

  const l5Done = markLevel5StageCompleted(l4Done, 5, 80, 'l5_operator_champion', {
    bossDefeated: true,
  });
  assert.equal(isLevel5Completed(l5Done), true);
});

test('level 6 decision-making MCQs, coding labs, fall-through, puzzles, and boss work accurately', () => {
  const l6Diffs = LEVEL6_MCQS.map((q) => q.difficulty);
  assert.equal(LEVEL6_MCQS.length, 9);
  assert.ok(l6Diffs.includes('Easy'));
  assert.ok(l6Diffs.includes('Medium'));
  assert.ok(!l6Diffs.includes('Hard'));

  for (const ch of LEVEL6_CODING_CHALLENGES) {
    const pass = evaluateCCode(ch.solutionCode, ch);
    assert.equal(pass.success, true, `Expected ${ch.id} solution to pass: ${pass.errors.join('; ')}`);
    const failStarter = evaluateCCode(ch.starterCode, ch);
    assert.equal(failStarter.success, false, `Expected ${ch.id} starter code to fail before solving`);
  }

  // Verify switch fall-through bug in Challenge 2 starter produces "ParkGolgappe"
  const switchChallenge = LEVEL6_CODING_CHALLENGES[1];
  const switchStarter = evaluateCCode(switchChallenge.starterCode, switchChallenge);
  assert.equal(switchStarter.success, false);
  assert.equal(switchStarter.stdout, 'ParkGolgappe');

  // Verify else-if ladder first-match-wins semantics
  const elseIfCheck = evaluateCCode(
    `#include <stdio.h>\nint main() { int mood = 1; if (mood == 1) printf("Happy"); else if (mood >= 1) printf("Busy"); else printf("Seen"); return 0; }`,
    { ...LEVEL6_CODING_CHALLENGES[0], expectedOutput: 'Happy', requiredChecks: {} }
  );
  assert.equal(elseIfCheck.success, true);
  assert.equal(elseIfCheck.stdout, 'Happy');

  // Verify nested if execution
  const nestedCheck = evaluateCCode(
    `#include <stdio.h>\nint main() { int priya = 1, papa = 0, mummy = 1; if (priya == 1) { if (papa == 1) { if (mummy == 1) printf("Shaadi!"); } else { printf("Convince Papa"); } } return 0; }`,
    { ...LEVEL6_CODING_CHALLENGES[0], expectedOutput: 'Convince Papa', requiredChecks: {} }
  );
  assert.equal(nestedCheck.success, true);
  assert.equal(nestedCheck.stdout, 'Convince Papa');

  // Verify false branch of standalone ternary
  const ternaryFalse = evaluateCCode(
    `#include <stdio.h>\nint main() { int priya = 0; priya == 1 ? printf("Haan") : printf("Naa"); return 0; }`,
    { ...LEVEL6_CODING_CHALLENGES[2], expectedOutput: 'Naa', requiredChecks: {} }
  );
  assert.equal(ternaryFalse.success, true);
  assert.equal(ternaryFalse.stdout, 'Naa');

  assert.equal(
    checkOrderMatch(
      LEVEL6_FLOW_ITEMS.map((i) => i.id),
      LEVEL6_FLOW_ITEMS
    ).allCorrect,
    true
  );
  assert.equal(
    checkOrderMatch(
      LEVEL6_SWITCH_ASSEMBLY_LINES.map((i) => i.id),
      LEVEL6_SWITCH_ASSEMBLY_LINES
    ).allCorrect,
    true
  );

  assert.equal(LEVEL6_BOSS_QUESTIONS.length, 3);
  assert.equal(computeBossRewardXp(LEVEL6_BOSS_QUESTIONS), 80);
  assert.deepEqual(
    LEVEL6_BOSS_QUESTIONS.map((q) => ({
      round: q.roundLabel,
      xp: q.xp,
      difficulty: q.difficulty,
    })),
    [
      { round: 'Round 1', xp: 20, difficulty: 'Easy' },
      { round: 'Round 2', xp: 30, difficulty: 'Medium' },
      { round: 'Round 3', xp: 30, difficulty: 'Medium' },
    ]
  );

  const afterL6S1 = markLevel6StageCompleted(DEFAULT_PROGRESS, 1, 150, 'l6_video_explorer', {
    videoWatched: true,
  });
  assert.equal(afterL6S1.xp, 150);
  assert.equal(getLevel6State(afterL6S1).completedStages.includes(1), true);
  assert.ok(afterL6S1.unlockedBadges.includes('l6_video_explorer'));
  const repeated = markLevel6StageCompleted(afterL6S1, 1, 150, 'l6_video_explorer');
  assert.equal(repeated.xp, 150);
});

test('Level 6 stays strictly locked until Levels 1 through 5 are completed', () => {
  assert.equal(isLevel6Unlocked(DEFAULT_PROGRESS), false);
  assert.equal(isLevel6Completed(DEFAULT_PROGRESS), false);

  const l1 = {
    ...DEFAULT_PROGRESS,
    level1CompletedStages: [1, 2, 3, 4, 5] as (1 | 2 | 3 | 4 | 5)[],
    bossDefeated: true,
  };
  const l2 = markLevel2StageCompleted(l1, 5, 80, 'l2_vault_breaker', { bossDefeated: true });
  const l3 = markLevel3StageCompleted(l2, 5, 80, 'l3_compiler_victor', { bossDefeated: true });
  const l4 = markLevel4StageCompleted(l3, 5, 150, 'l4_conversation_master', { bossDefeated: true });
  assert.equal(isLevel6Unlocked(l4), false);

  const l5Partial = markLevel5StageCompleted(l4, 4, 200);
  assert.equal(isLevel6Unlocked(l5Partial), false);

  const l5Done = markLevel5StageCompleted(l5Partial, 5, 80, 'l5_operator_champion', {
    bossDefeated: true,
  });
  assert.equal(isLevel6Unlocked(l5Done), true);
  assert.equal(isLevel6Completed(l5Done), false);

  const l6Done = markLevel6StageCompleted(l5Done, 5, 80, 'l6_decision_champion', {
    bossDefeated: true,
  });
  assert.equal(isLevel6Completed(l6Done), true);
});

test('ATM Simulator Special Mission evaluates all 3 challenges and rejects starters, hardcoding, and loops', () => {
  assert.equal(ATM_CHALLENGES.length, 3);
  assert.deepEqual(
    ATM_CHALLENGES.map((c) => ({ id: c.id, difficulty: c.difficulty, xp: c.xp })),
    [
      { id: 'atm-c1-pin', difficulty: 'Easy', xp: 30 },
      { id: 'atm-c2-ops', difficulty: 'Medium', xp: 50 },
      { id: 'atm-c3-smart', difficulty: 'Hard', xp: 70 },
    ]
  );

  assert.equal(ATM_HINT_COST_COINS, 100);
  for (const ch of ATM_CHALLENGES) {
    assert.equal(ch.starterCode, '', `Expected ${ch.id} starterCode to be empty`);
    assert.equal(ch.hintCodeLines?.length, 2, `Expected ${ch.id} to provide exactly 2 hint code lines`);
    const pass = evaluateAtmChallenge(ch.solutionCode, ch);
    assert.equal(
      pass.success,
      true,
      `Expected ${ch.id} solution to pass all tests: ${pass.feedback} | ${pass.testResults
        .filter((r) => !r.passed)
        .map((r) => `${r.label}: ${r.reason} (stdout="${r.stdout}")`)
        .join('; ')}`
    );
    assert.equal(pass.passedCount, pass.totalCount);

    const starterFail = evaluateAtmChallenge(ch.starterCode, ch);
    assert.equal(starterFail.success, false, `Expected ${ch.id} empty starter to fail`);
  }

  // Single unified ATM program (Step 3 solution) must satisfy Step 1, Step 2, AND Step 3
  const fullProgram = ATM_CHALLENGES[2].solutionCode;
  for (const ch of ATM_CHALLENGES) {
    const unified = evaluateAtmChallenge(fullProgram, ch);
    assert.equal(
      unified.success,
      true,
      `Expected unified ATM program to pass ${ch.id}: ${unified.feedback} | ${unified.testResults
        .filter((r) => !r.passed)
        .map((r) => `${r.label}: ${r.reason} (stdout="${r.stdout}")`)
        .join('; ')}`
    );
  }

  // Reject hardcoded Access Granted on Challenge 1
  const hardcodedPin = evaluateAtmChallenge(
    `#include <stdio.h>\nint main() { int pin; scanf("%d", &pin); if (pin >= 0) printf("Access Granted"); return 0; }`,
    ATM_CHALLENGES[0]
  );
  assert.equal(hardcodedPin.success, false);

  // Reject loops (Level 1-6 only rule)
  const loopCode = evaluateAtmChallenge(
    `#include <stdio.h>\nint main() { int pin; scanf("%d", &pin); while(1) { printf("Access Granted"); } return 0; }`,
    ATM_CHALLENGES[0]
  );
  assert.equal(loopCode.success, false);
  assert.ok(loopCode.errors.some((e) => e.toLowerCase().includes('loops')));
});

test('ATM Simulator stays locked until Level 6 & Boss are done and prevents duplicate rewards', () => {
  assert.equal(isAtmMissionUnlocked(DEFAULT_PROGRESS), false);
  assert.equal(isAtmMissionCompleted(DEFAULT_PROGRESS), false);

  const l1 = {
    ...DEFAULT_PROGRESS,
    level1CompletedStages: [1, 2, 3, 4, 5] as (1 | 2 | 3 | 4 | 5)[],
    bossDefeated: true,
  };
  const l2 = markLevel2StageCompleted(l1, 5, 80, 'l2_vault_breaker', { bossDefeated: true });
  const l3 = markLevel3StageCompleted(l2, 5, 80, 'l3_compiler_victor', { bossDefeated: true });
  const l4 = markLevel4StageCompleted(l3, 5, 150, 'l4_conversation_master', { bossDefeated: true });
  const l5 = markLevel5StageCompleted(l4, 5, 80, 'l5_operator_champion', { bossDefeated: true });
  const l6Partial = markLevel6StageCompleted(l5, 4, 200);
  assert.equal(isAtmMissionUnlocked(l6Partial), false);

  const l6Done = markLevel6StageCompleted(l6Partial, 5, 80, 'l6_decision_champion', {
    bossDefeated: true,
  });
  assert.equal(isAtmMissionUnlocked(l6Done), true);
  assert.equal(isAtmMissionCompleted(l6Done), false);

  const startXp = l6Done.xp;
  const startCoins = getPlayerCoins(l6Done);

  // Challenge 1: +30 XP
  const c1 = markAtmChallengeCompleted(l6Done, 'atm-c1-pin', 30, 3, ATM_MISSION_META.badgeId);
  assert.equal(c1.newlyEarnedXp, 30);
  assert.equal(c1.missionJustCompleted, false);
  assert.equal(c1.progress.xp, startXp + 30);

  // Replay Challenge 1: zero duplicate XP
  const c1Replay = markAtmChallengeCompleted(c1.progress, 'atm-c1-pin', 30, 3, ATM_MISSION_META.badgeId);
  assert.equal(c1Replay.newlyEarnedXp, 0);
  assert.equal(c1Replay.progress.xp, startXp + 30);

  // Challenge 2: +50 XP
  const c2 = markAtmChallengeCompleted(c1.progress, 'atm-c2-ops', 50, 3, ATM_MISSION_META.badgeId);
  assert.equal(c2.newlyEarnedXp, 50);
  assert.equal(c2.missionJustCompleted, false);

  // Challenge 3: +70 XP + ATM Master badge (+25 bonus coins)
  const c3 = markAtmChallengeCompleted(c2.progress, 'atm-c3-smart', 70, 3, ATM_MISSION_META.badgeId);
  assert.equal(c3.newlyEarnedXp, 70);
  assert.equal(c3.missionJustCompleted, true);
  assert.equal(c3.progress.xp, startXp + 150);
  assert.ok(c3.progress.unlockedBadges.includes('atm_master'));
  assert.equal(isAtmMissionCompleted(c3.progress), true);
  assert.equal(getAtmMissionState(c3.progress).completedChallenges.length, 3);
  assert.equal(getPlayerCoins(c3.progress), startCoins + 75 + 25);
});

test('level 7 loops MCQs, coding challenges, do-while, continue/break, puzzles, and boss work accurately', () => {
  const l7Diffs = LEVEL7_MCQS.map((q) => q.difficulty);
  assert.equal(LEVEL7_MCQS.length, 9);
  assert.ok(l7Diffs.includes('Easy'));
  assert.ok(l7Diffs.includes('Medium'));
  assert.ok(!l7Diffs.includes('Hard'));

  for (const ch of LEVEL7_CODING_CHALLENGES) {
    const pass = evaluateCCode(ch.solutionCode, ch);
    assert.equal(pass.success, true, `Expected ${ch.id} solution to pass: ${pass.errors.join('; ')}`);
    const failStarter = evaluateCCode(ch.starterCode, ch);
    assert.equal(failStarter.success, false, `Expected ${ch.id} starter code to fail before solving`);
  }

  // Verify do-while runs at least once even when initial condition is false
  const doWhileFalse = evaluateCCode(
    `#include <stdio.h>\nint main() { int i = 10; do { printf("%d", i); i++; } while (i <= 5); return 0; }`,
    { ...LEVEL7_CODING_CHALLENGES[1], expectedOutput: '10', requiredChecks: {} }
  );
  assert.equal(doWhileFalse.success, true);
  assert.equal(doWhileFalse.stdout, '10');

  // Verify continue + break semantics inside a for loop
  const continueBreak = evaluateCCode(
    `#include <stdio.h>\nint main() { for (int i = 1; i <= 5; i++) { if (i == 2) continue; if (i == 4) break; printf("%d ", i); } return 0; }`,
    { ...LEVEL7_CODING_CHALLENGES[0], expectedOutput: '1 3', requiredChecks: {} }
  );
  assert.equal(continueBreak.success, true);
  assert.equal(continueBreak.stdout.trim(), '1 3');

  // Verify infinite loop protection stops cleanly with an error
  const infiniteLoop = evaluateCCode(
    `#include <stdio.h>\nint main() { int i = 1; while (i <= 5) { printf("%d ", i); } return 0; }`,
    { ...LEVEL7_CODING_CHALLENGES[1], expectedOutput: '1 2 3 4', requiredChecks: {} }
  );
  assert.equal(infiniteLoop.success, false);
  assert.ok(infiniteLoop.errors.some((e) => e.toLowerCase().includes('infinite loop')));

  assert.equal(
    checkOrderMatch(
      LEVEL7_LOOP_FLOW_ITEMS.map((i) => i.id),
      LEVEL7_LOOP_FLOW_ITEMS
    ).allCorrect,
    true
  );
  assert.equal(
    checkOrderMatch(
      LEVEL7_LOOP_ASSEMBLY_LINES.map((i) => i.id),
      LEVEL7_LOOP_ASSEMBLY_LINES
    ).allCorrect,
    true
  );

  assert.equal(LEVEL7_BOSS_QUESTIONS.length, 3);
  assert.equal(computeBossRewardXp(LEVEL7_BOSS_QUESTIONS), 80);
  assert.deepEqual(
    LEVEL7_BOSS_QUESTIONS.map((q) => ({
      round: q.roundLabel,
      xp: q.xp,
      difficulty: q.difficulty,
    })),
    [
      { round: 'Round 1', xp: 20, difficulty: 'Easy' },
      { round: 'Round 2', xp: 30, difficulty: 'Medium' },
      { round: 'Round 3', xp: 30, difficulty: 'Medium' },
    ]
  );

  const afterL7S1 = markLevel7StageCompleted(DEFAULT_PROGRESS, 1, 150, 'l7_video_explorer', {
    videoWatched: true,
  });
  assert.equal(afterL7S1.xp, 150);
  assert.equal(getLevel7State(afterL7S1).completedStages.includes(1), true);
  assert.ok(afterL7S1.unlockedBadges.includes('l7_video_explorer'));
  const repeated = markLevel7StageCompleted(afterL7S1, 1, 150, 'l7_video_explorer');
  assert.equal(repeated.xp, 150);
});

test('Level 7 stays strictly locked until Levels 1 through 6 are completed', () => {
  assert.equal(isLevel7Unlocked(DEFAULT_PROGRESS), false);
  assert.equal(isLevel7Completed(DEFAULT_PROGRESS), false);

  const l1 = {
    ...DEFAULT_PROGRESS,
    level1CompletedStages: [1, 2, 3, 4, 5] as (1 | 2 | 3 | 4 | 5)[],
    bossDefeated: true,
  };
  const l2 = markLevel2StageCompleted(l1, 5, 80, 'l2_vault_breaker', { bossDefeated: true });
  const l3 = markLevel3StageCompleted(l2, 5, 80, 'l3_compiler_victor', { bossDefeated: true });
  const l4 = markLevel4StageCompleted(l3, 5, 150, 'l4_conversation_master', { bossDefeated: true });
  const l5 = markLevel5StageCompleted(l4, 5, 80, 'l5_operator_champion', { bossDefeated: true });
  assert.equal(isLevel7Unlocked(l5), false);

  const l6Partial = markLevel6StageCompleted(l5, 4, 200);
  assert.equal(isLevel7Unlocked(l6Partial), false);

  const l6Done = markLevel6StageCompleted(l6Partial, 5, 80, 'l6_decision_champion', {
    bossDefeated: true,
  });
  assert.equal(isLevel7Unlocked(l6Done), true);
  assert.equal(isLevel7Completed(l6Done), false);

  const l7Done = markLevel7StageCompleted(l6Done, 5, 80, 'l7_loop_champion', {
    bossDefeated: true,
  });
  assert.equal(isLevel7Completed(l7Done), true);
});

test('all Level 1-7 videoSrc assets exist in public/ directory', () => {
  const videoSources = [
    LEVEL1_VIDEO_SRC,
    LEVEL2_VIDEO_SRC,
    LEVEL3_VIDEO_SRC,
    LEVEL4_VIDEO_SRC,
    LEVEL5_VIDEO_SRC,
    LEVEL6_VIDEO_SRC,
    LEVEL7_VIDEO_SRC,
  ];
  for (const src of videoSources) {
    const filePath = path.resolve(process.cwd(), 'public', src.replace(/^\//, ''));
    assert.equal(fs.existsSync(filePath), true, `Missing video asset on disk for ${src} (${filePath})`);
    assert.ok(fs.statSync(filePath).size > 100000, `Video asset ${src} appears empty`);
  }
});


