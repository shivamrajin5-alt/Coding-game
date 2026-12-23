import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateCCode } from './cEvaluator';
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
  getEarnedCoins,
  getLevel2State,
  getLevel3State,
  getPlayerCoins,
  getPlayerRank,
  isLevel1Completed,
  isLevel2Completed,
  isLevel2Unlocked,
  isLevel3Completed,
  isLevel3Unlocked,
  isStageUnlocked,
  markLevel2StageCompleted,
  markLevel3StageCompleted,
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


