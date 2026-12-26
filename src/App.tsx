import { useEffect, useRef, useState } from 'react';
import { Award, Trophy, X } from 'lucide-react';
import {
  BOSS_QUESTIONS,
  LEVEL1_CODING_CHALLENGES,
  LEVEL1_CONTENT,
  STAGE_META,
} from './data/level1';
import {
  LEVEL2_BOSS_QUESTIONS,
  LEVEL2_CODING_CHALLENGES,
  LEVEL2_CONTENT,
  LEVEL2_STAGE_META,
} from './data/level2';
import {
  LEVEL3_BOSS_QUESTIONS,
  LEVEL3_CODING_CHALLENGES,
  LEVEL3_CONTENT,
  LEVEL3_STAGE_META,
} from './data/level3';
import {
  LEVEL4_BOSS_QUESTIONS,
  LEVEL4_CODING_CHALLENGES,
  LEVEL4_CONTENT,
  LEVEL4_STAGE_META,
} from './data/level4';
import {
  LEVEL5_BOSS_QUESTIONS,
  LEVEL5_CODING_CHALLENGES,
  LEVEL5_CONTENT,
  LEVEL5_STAGE_META,
} from './data/level5';
import {
  LEVEL6_BOSS_QUESTIONS,
  LEVEL6_CODING_CHALLENGES,
  LEVEL6_CONTENT,
  LEVEL6_STAGE_META,
} from './data/level6';
import {
  LEVEL7_BOSS_QUESTIONS,
  LEVEL7_CODING_CHALLENGES,
  LEVEL7_CONTENT,
  LEVEL7_STAGE_META,
} from './data/level7';
import { ATM_CHALLENGES, ATM_HINT_COST_COINS, ATM_MISSION_META } from './data/atmMission';
import {
  DEFAULT_PROGRESS,
  HINT_COST_COINS,
  canAffordCoins,
  computeBossRewardXp,
  didRankUp,
  getAtmMissionState,
  getLevel2State,
  getLevel3State,
  getLevel4State,
  getLevel5State,
  getLevel6State,
  getLevel7State,
  getPlayerCoins,
  isAtmMissionCompleted,
  isAtmMissionUnlocked,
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
  loadProgress,
  markAtmChallengeCompleted,
  markLevel2StageCompleted,
  markLevel3StageCompleted,
  markLevel4StageCompleted,
  markLevel5StageCompleted,
  markLevel6StageCompleted,
  markLevel7StageCompleted,
  markStageCompleted,
  saveAtmDraftCode,
  saveProgress,
  spendCoins,
  unlockAtmHint,
} from './game/questLogic';
import type { AppView, LevelProgressState, PlayerProgress, StageId } from './types/quest';
import { playSound } from './utils/sound';
import { TopNav } from './components/TopNav';
import { GameSidebar } from './components/GameSidebar';
import { QuestHub } from './components/QuestHub';
import { QuestMapBoard } from './components/QuestMapBoard';
import { PracticeArena } from './components/PracticeArena';
import { AchievementsView } from './components/AchievementsView';
import { ProfileView } from './components/ProfileView';
import { SettingsView } from './components/SettingsView';
import { Level1Arena } from './components/Level1Arena';
import { AtmMissionView } from './components/AtmMissionView';
import { AiMentorDrawer } from './components/AiMentorDrawer';

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [activeView, setActiveView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const saved = loadProgress();
      if (params.get('autostart') === 'atm') {
        return isAtmMissionUnlocked(saved) ? 'special-atm' : 'hub';
      }
      if (params.get('autostart') === '7') {
        return isLevel7Unlocked(saved) ? 'level7' : 'hub';
      }
      if (params.get('autostart') === '6') {
        return isLevel6Unlocked(saved) ? 'level6' : 'hub';
      }
      if (params.get('autostart') === '5') {
        return isLevel5Unlocked(saved) ? 'level5' : 'hub';
      }
      if (params.get('autostart') === '4') {
        return isLevel4Unlocked(saved) ? 'level4' : 'hub';
      }
      if (params.get('autostart') === '3') {
        return isLevel3Unlocked(saved) ? 'level3' : 'hub';
      }
      if (params.get('autostart') === '2') {
        return isLevel2Unlocked(saved) ? 'level2' : 'hub';
      }
      if (params.get('autostart') === '1') return 'level1';
    }
    return 'hub';
  });
  const [activeStage, setActiveStage] = useState<StageId>(() => {
    const initial = loadProgress();
    return isStageUnlocked(initial.currentStage, initial.level1CompletedStages)
      ? initial.currentStage
      : 1;
  });
  const [activeL2Stage, setActiveL2Stage] = useState<StageId>(() => {
    const l2 = getLevel2State(loadProgress());
    return isStageUnlocked(l2.currentStage, l2.completedStages) ? l2.currentStage : 1;
  });
  const [activeL3Stage, setActiveL3Stage] = useState<StageId>(() => {
    const l3 = getLevel3State(loadProgress());
    return isStageUnlocked(l3.currentStage, l3.completedStages) ? l3.currentStage : 1;
  });
  const [activeL4Stage, setActiveL4Stage] = useState<StageId>(() => {
    const l4 = getLevel4State(loadProgress());
    return isStageUnlocked(l4.currentStage, l4.completedStages) ? l4.currentStage : 1;
  });
  const [activeL5Stage, setActiveL5Stage] = useState<StageId>(() => {
    const l5 = getLevel5State(loadProgress());
    return isStageUnlocked(l5.currentStage, l5.completedStages) ? l5.currentStage : 1;
  });
  const [activeL6Stage, setActiveL6Stage] = useState<StageId>(() => {
    const l6 = getLevel6State(loadProgress());
    return isStageUnlocked(l6.currentStage, l6.completedStages) ? l6.currentStage : 1;
  });
  const [activeL7Stage, setActiveL7Stage] = useState<StageId>(() => {
    const l7 = getLevel7State(loadProgress());
    return isStageUnlocked(l7.currentStage, l7.completedStages) ? l7.currentStage : 1;
  });
  const [selectedMapLevel, setSelectedMapLevel] = useState(1);
  const [aiOpen, setAiOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [rankUpBanner, setRankUpBanner] = useState<string | null>(null);
  const prevXpRef = useRef<number>(progress.xp);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const newRank = didRankUp(prevXpRef.current, progress.xp);
    prevXpRef.current = progress.xp;
    if (newRank) {
      playSound('victory', progress.muted);
      setRankUpBanner(newRank);
      const timer = window.setTimeout(() => {
        setRankUpBanner((prev) => (prev === newRank ? null : prev));
      }, 6500);
      return () => window.clearTimeout(timer);
    }
  }, [progress.xp, progress.muted]);

  useEffect(() => {
    document.body.dataset.state =
      activeView === 'level1' ||
      activeView === 'level2' ||
      activeView === 'level3' ||
      activeView === 'level4' ||
      activeView === 'level5' ||
      activeView === 'level6' ||
      activeView === 'level7' ||
      activeView === 'special-atm'
        ? 'playing'
        : 'title';
  }, [activeView]);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  }

  function triggerSound(kind: 'click' | 'correct' | 'wrong' | 'hit' | 'victory') {
    playSound(kind, progress.muted);
  }

  const l2State = getLevel2State(progress);
  const l3State = getLevel3State(progress);
  const l4State = getLevel4State(progress);
  const l5State = getLevel5State(progress);
  const l6State = getLevel6State(progress);
  const l7State = getLevel7State(progress);
  const atmState = getAtmMissionState(progress);
  const level2Unlocked = isLevel2Unlocked(progress);
  const level3Unlocked = isLevel3Unlocked(progress);
  const level3Completed = isLevel3Completed(progress);
  const level4Unlocked = isLevel4Unlocked(progress);
  const level4Completed = isLevel4Completed(progress);
  const level5Unlocked = isLevel5Unlocked(progress);
  const level5Completed = isLevel5Completed(progress);
  const level6Unlocked = isLevel6Unlocked(progress);
  const level6Completed = isLevel6Completed(progress);
  const level7Unlocked = isLevel7Unlocked(progress);
  const level7Completed = isLevel7Completed(progress);
  const atmUnlocked = isAtmMissionUnlocked(progress);
  const atmCompleted = isAtmMissionCompleted(progress);

  // Level 1 Navigation & Handlers
  function handleEnterLevel1(stage?: StageId) {
    triggerSound('click');
    const target =
      stage && isStageUnlocked(stage, progress.level1CompletedStages) ? stage : 1;
    setActiveStage(target);
    setProgress((prev) => ({ ...prev, currentStage: target }));
    setActiveView('level1');
  }

  function handleSelectStage(stage: StageId) {
    if (!isStageUnlocked(stage, progress.level1CompletedStages)) return;
    setActiveStage(stage);
    setProgress((prev) => ({ ...prev, currentStage: stage }));
  }

  function handleSaveWatchProgress(maxWatchedSec: number) {
    setProgress((prev) => {
      if (maxWatchedSec <= prev.videoMaxWatchedSec) return prev;
      return { ...prev, videoMaxWatchedSec: maxWatchedSec };
    });
  }

  function handleCompleteStage1() {
    triggerSound('correct');
    setProgress((prev) =>
      markStageCompleted({ ...prev, videoWatched: true }, 1, 150, 'video_explorer')
    );
    showToast('Video complete! +150 XP & "First Lesson Complete" badge unlocked.');
  }

  function handleFinishQuiz(score: number) {
    setProgress((prev) => {
      const nextBest = Math.max(prev.quizBestScore, score);
      let next: PlayerProgress = { ...prev, quizBestScore: nextBest };
      if (score >= 5) {
        const badgeId = score >= 6 ? 'history_scholar' : undefined;
        next = markStageCompleted(next, 2, 200, badgeId);
      } else if (score >= 6 && !next.unlockedBadges.includes('history_scholar')) {
        next = { ...next, unlockedBadges: [...next.unlockedBadges, 'history_scholar'] };
      }
      return next;
    });
    if (score >= 5) {
      triggerSound('correct');
      showToast(
        score >= 6
          ? 'Stage 2 passed! +200 XP & "Bell Labs Scholar" badge unlocked.'
          : 'Stage 2 passed! +200 XP earned. Coding Challenge unlocked!'
      );
    }
  }

  function handleSolveChallenge(challengeId: string, xp: number) {
    setProgress((prev) => {
      if (prev.solvedChallenges.includes(challengeId)) return prev;
      const nextSolved = [...prev.solvedChallenges, challengeId];
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + xp,
        solvedChallenges: nextSolved,
      };
      const allDone = LEVEL1_CODING_CHALLENGES.every((c) => nextSolved.includes(c.id));
      if (allDone) {
        next = markStageCompleted(next, 3, 0, 'first_compiler');
        showToast('All 3 coding challenges solved! "First Hello C" badge unlocked.');
      } else {
        showToast(`Challenge solved! +${xp} XP earned.`);
      }
      return next;
    });
  }

  function handleSolveTimeline() {
    setProgress((prev) => {
      if (prev.timelinePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        timelinePuzzleSolved: true,
      };
      if (next.codePuzzleSolved) {
        next = markStageCompleted(next, 4, 0, 'time_traveler');
        showToast('Timeline & Code Assembly complete! "Time Traveler of C" badge unlocked.');
      } else {
        showToast('Historical Timeline solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleSolveCodePuzzle() {
    setProgress((prev) => {
      if (prev.codePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        codePuzzleSolved: true,
      };
      if (next.timelinePuzzleSolved) {
        next = markStageCompleted(next, 4, 0, 'time_traveler');
        showToast('Both puzzles complete! "Time Traveler of C" badge unlocked.');
      } else {
        showToast('Code Assembly solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleBossVictory(heartsLeft: number) {
    const bossXp = computeBossRewardXp(BOSS_QUESTIONS);
    setProgress((prev) =>
      markStageCompleted(
        {
          ...prev,
          bossDefeated: true,
          bossBestHeartsLeft: Math.max(prev.bossBestHeartsLeft, heartsLeft),
        },
        5,
        bossXp,
        'darwaza_breaker'
      )
    );
    showToast(`Level 1 conquered! +${bossXp} XP & "Level 1 Champion" badge unlocked.`);
  }

  // Level 2 Navigation & Handlers
  function handleEnterLevel2(stage?: StageId) {
    if (!isLevel2Unlocked(progress)) {
      triggerSound('wrong');
      showToast('Complete Level 1 first to unlock Level 2!');
      return;
    }
    triggerSound('click');
    const target = stage && isStageUnlocked(stage, l2State.completedStages) ? stage : 1;
    setActiveL2Stage(target);
    setProgress((prev) => ({
      ...prev,
      level2: { ...getLevel2State(prev), currentStage: target },
    }));
    setActiveView('level2');
  }

  function handleSelectL2Stage(stage: StageId) {
    if (!isLevel2Unlocked(progress)) return;
    if (!isStageUnlocked(stage, l2State.completedStages)) return;
    setActiveL2Stage(stage);
    setProgress((prev) => ({
      ...prev,
      level2: { ...getLevel2State(prev), currentStage: stage },
    }));
  }

  function handleSaveL2WatchProgress(maxWatchedSec: number) {
    setProgress((prev) => {
      const l2 = getLevel2State(prev);
      if (maxWatchedSec <= l2.videoMaxWatchedSec) return prev;
      return { ...prev, level2: { ...l2, videoMaxWatchedSec: maxWatchedSec } };
    });
  }

  function handleCompleteL2Stage1() {
    triggerSound('correct');
    setProgress((prev) =>
      markLevel2StageCompleted(prev, 1, 150, 'l2_video_explorer', {
        videoWatched: true,
      })
    );
    showToast('Level 2 video complete! +150 XP & "Memory Box Master" badge unlocked.');
  }

  function handleFinishL2Quiz(score: number) {
    setProgress((prev) => {
      const l2 = getLevel2State(prev);
      const nextBest = Math.max(l2.quizBestScore, score);
      if (score >= LEVEL2_CONTENT.quizPassThreshold) {
        const badgeId =
          score >= LEVEL2_CONTENT.quizBadgeThreshold ? 'l2_type_scholar' : undefined;
        return markLevel2StageCompleted(prev, 2, 270, badgeId, {
          quizBestScore: nextBest,
        });
      }
      return { ...prev, level2: { ...l2, quizBestScore: nextBest } };
    });
    if (score >= LEVEL2_CONTENT.quizPassThreshold) {
      triggerSound('correct');
      showToast(
        score >= LEVEL2_CONTENT.quizBadgeThreshold
          ? 'Level 2 Quiz passed! +270 XP & "Data Type Tactician" badge unlocked.'
          : 'Level 2 Quiz passed! +270 XP earned. Coding Challenge unlocked!'
      );
    }
  }

  function handleSolveL2Challenge(challengeId: string, xp: number) {
    setProgress((prev) => {
      const l2 = getLevel2State(prev);
      if (l2.solvedChallenges.includes(challengeId)) return prev;
      const nextSolved = [...l2.solvedChallenges, challengeId];
      const allDone = LEVEL2_CODING_CHALLENGES.every((c) => nextSolved.includes(c.id));
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + xp,
        level2: { ...l2, solvedChallenges: nextSolved },
      };
      if (allDone) {
        next = markLevel2StageCompleted(next, 3, 0, 'l2_code_alchemist', {
          solvedChallenges: nextSolved,
        });
        showToast('All 3 Level 2 coding challenges solved! "Variable Specialist" badge unlocked.');
      } else {
        showToast(`Challenge solved! +${xp} XP earned.`);
      }
      return next;
    });
  }

  function handleSolveL2Timeline() {
    setProgress((prev) => {
      const l2 = getLevel2State(prev);
      if (l2.timelinePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level2: { ...l2, timelinePuzzleSolved: true },
      };
      if (l2.codePuzzleSolved) {
        next = markLevel2StageCompleted(next, 4, 0, 'l2_swap_architect', {
          timelinePuzzleSolved: true,
        });
        showToast('Both Level 2 puzzles complete! "Vault Architect" badge unlocked.');
      } else {
        showToast('Data Type Size puzzle solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleSolveL2CodePuzzle() {
    setProgress((prev) => {
      const l2 = getLevel2State(prev);
      if (l2.codePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level2: { ...l2, codePuzzleSolved: true },
      };
      if (l2.timelinePuzzleSolved) {
        next = markLevel2StageCompleted(next, 4, 0, 'l2_swap_architect', {
          codePuzzleSolved: true,
        });
        showToast('Both Level 2 puzzles complete! "Vault Architect" badge unlocked.');
      } else {
        showToast('Swap Assembly solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleL2BossVictory(heartsLeft: number) {
    const bossXp = computeBossRewardXp(LEVEL2_BOSS_QUESTIONS);
    setProgress((prev) => {
      const l2 = getLevel2State(prev);
      return markLevel2StageCompleted(prev, 5, bossXp, 'l2_vault_breaker', {
        bossDefeated: true,
        bossBestHeartsLeft: Math.max(l2.bossBestHeartsLeft, heartsLeft),
      });
    });
    showToast(`Level 2 conquered! +${bossXp} XP & "Level 2 Champion" badge unlocked.`);
  }

  // Level 3 Navigation & Handlers
  function handleEnterLevel3(stage?: StageId) {
    if (!isLevel3Unlocked(progress)) {
      triggerSound('wrong');
      showToast('Complete Level 2 first to unlock Level 3!');
      return;
    }
    triggerSound('click');
    const target = stage && isStageUnlocked(stage, l3State.completedStages) ? stage : 1;
    setActiveL3Stage(target);
    setProgress((prev) => ({
      ...prev,
      level3: { ...getLevel3State(prev), currentStage: target },
    }));
    setActiveView('level3');
  }

  function handleSelectL3Stage(stage: StageId) {
    if (!isLevel3Unlocked(progress)) return;
    if (!isStageUnlocked(stage, l3State.completedStages)) return;
    setActiveL3Stage(stage);
    setProgress((prev) => ({
      ...prev,
      level3: { ...getLevel3State(prev), currentStage: stage },
    }));
  }

  function handleSaveL3WatchProgress(maxWatchedSec: number) {
    setProgress((prev) => {
      const l3 = getLevel3State(prev);
      if (maxWatchedSec <= l3.videoMaxWatchedSec) return prev;
      return { ...prev, level3: { ...l3, videoMaxWatchedSec: maxWatchedSec } };
    });
  }

  function handleCompleteL3Stage1() {
    triggerSound('correct');
    setProgress((prev) =>
      markLevel3StageCompleted(prev, 1, 150, 'l3_video_explorer', {
        videoWatched: true,
      })
    );
    showToast('Level 3 video complete! +150 XP & "Token Story Watcher" badge unlocked.');
  }

  function handleFinishL3Quiz(score: number) {
    setProgress((prev) => {
      const l3 = getLevel3State(prev);
      const nextBest = Math.max(l3.quizBestScore, score);
      if (score >= LEVEL3_CONTENT.quizPassThreshold) {
        const badgeId =
          score >= LEVEL3_CONTENT.quizBadgeThreshold ? 'l3_token_scholar' : undefined;
        return markLevel3StageCompleted(prev, 2, 200, badgeId, {
          quizBestScore: nextBest,
        });
      }
      return { ...prev, level3: { ...l3, quizBestScore: nextBest } };
    });
    if (score >= LEVEL3_CONTENT.quizPassThreshold) {
      triggerSound('correct');
      showToast(
        score >= LEVEL3_CONTENT.quizBadgeThreshold
          ? 'Level 3 Quiz passed! +200 XP & "Token Rule Scholar" badge unlocked.'
          : 'Level 3 Quiz passed! +200 XP earned. Coding Challenge unlocked!'
      );
    }
  }

  function handleSolveL3Challenge(challengeId: string, xp: number) {
    setProgress((prev) => {
      const l3 = getLevel3State(prev);
      if (l3.solvedChallenges.includes(challengeId)) return prev;
      const nextSolved = [...l3.solvedChallenges, challengeId];
      const allDone = LEVEL3_CODING_CHALLENGES.every((c) => nextSolved.includes(c.id));
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + xp,
        level3: { ...l3, solvedChallenges: nextSolved },
      };
      if (allDone) {
        next = markLevel3StageCompleted(next, 3, 0, 'l3_syntax_smith', {
          solvedChallenges: nextSolved,
        });
        showToast('All 3 Level 3 coding challenges solved! "Clean Syntax Smith" badge unlocked.');
      } else {
        showToast(`Challenge solved! +${xp} XP earned.`);
      }
      return next;
    });
  }

  function handleSolveL3Timeline() {
    setProgress((prev) => {
      const l3 = getLevel3State(prev);
      if (l3.timelinePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level3: { ...l3, timelinePuzzleSolved: true },
      };
      if (l3.codePuzzleSolved) {
        next = markLevel3StageCompleted(next, 4, 0, 'l3_token_architect', {
          timelinePuzzleSolved: true,
        });
        showToast('Both Level 3 puzzles complete! "Token Order Architect" badge unlocked.');
      } else {
        showToast('5 Tokens Order puzzle solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleSolveL3CodePuzzle() {
    setProgress((prev) => {
      const l3 = getLevel3State(prev);
      if (l3.codePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level3: { ...l3, codePuzzleSolved: true },
      };
      if (l3.timelinePuzzleSolved) {
        next = markLevel3StageCompleted(next, 4, 0, 'l3_token_architect', {
          codePuzzleSolved: true,
        });
        showToast('Both Level 3 puzzles complete! "Token Order Architect" badge unlocked.');
      } else {
        showToast('Token Program Assembly solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleL3BossVictory(heartsLeft: number) {
    const bossXp = computeBossRewardXp(LEVEL3_BOSS_QUESTIONS);
    setProgress((prev) => {
      const l3 = getLevel3State(prev);
      return markLevel3StageCompleted(prev, 5, bossXp, 'l3_compiler_victor', {
        bossDefeated: true,
        bossBestHeartsLeft: Math.max(l3.bossBestHeartsLeft, heartsLeft),
      });
    });
    showToast(`Level 3 conquered! +${bossXp} XP & "Level 3 Champion" badge unlocked.`);
  }

  // Level 4 Navigation & Handlers
  function handleEnterLevel4(stage?: StageId) {
    if (!isLevel4Unlocked(progress)) {
      triggerSound('wrong');
      showToast('Complete Level 3 first to unlock Level 4!');
      return;
    }
    triggerSound('click');
    const target = stage && isStageUnlocked(stage, l4State.completedStages) ? stage : 1;
    setActiveL4Stage(target);
    setProgress((prev) => ({
      ...prev,
      level4: { ...getLevel4State(prev), currentStage: target },
    }));
    setActiveView('level4');
  }

  function handleSelectL4Stage(stage: StageId) {
    if (!isLevel4Unlocked(progress)) return;
    if (!isStageUnlocked(stage, l4State.completedStages)) return;
    setActiveL4Stage(stage);
    setProgress((prev) => ({
      ...prev,
      level4: { ...getLevel4State(prev), currentStage: stage },
    }));
  }

  function handleSaveL4WatchProgress(maxWatchedSec: number) {
    setProgress((prev) => {
      const l4 = getLevel4State(prev);
      if (maxWatchedSec <= l4.videoMaxWatchedSec) return prev;
      return { ...prev, level4: { ...l4, videoMaxWatchedSec: maxWatchedSec } };
    });
  }

  function handleCompleteL4Stage1() {
    triggerSound('correct');
    setProgress((prev) =>
      markLevel4StageCompleted(prev, 1, 150, 'l4_video_explorer', {
        videoWatched: true,
      })
    );
    showToast('Level 4 video complete! +150 XP & "First Conversation Watcher" badge unlocked.');
  }

  function handleFinishL4Quiz(score: number) {
    setProgress((prev) => {
      const l4 = getLevel4State(prev);
      const nextBest = Math.max(l4.quizBestScore, score);
      if (score >= LEVEL4_CONTENT.quizPassThreshold) {
        const badgeId =
          score >= LEVEL4_CONTENT.quizBadgeThreshold ? 'l4_io_scholar' : undefined;
        return markLevel4StageCompleted(prev, 2, 200, badgeId, {
          quizBestScore: nextBest,
        });
      }
      return { ...prev, level4: { ...l4, quizBestScore: nextBest } };
    });
    if (score >= LEVEL4_CONTENT.quizPassThreshold) {
      triggerSound('correct');
      showToast(
        score >= LEVEL4_CONTENT.quizBadgeThreshold
          ? 'Level 4 Quiz passed! +200 XP & "Specifier Specialist" badge unlocked.'
          : 'Level 4 Quiz passed! +200 XP earned. Coding Challenge unlocked!'
      );
    }
  }

  function handleSolveL4Challenge(challengeId: string, xp: number) {
    setProgress((prev) => {
      const l4 = getLevel4State(prev);
      if (l4.solvedChallenges.includes(challengeId)) return prev;
      const nextSolved = [...l4.solvedChallenges, challengeId];
      const allDone = LEVEL4_CODING_CHALLENGES.every((c) => nextSolved.includes(c.id));
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + xp,
        level4: { ...l4, solvedChallenges: nextSolved },
      };
      if (allDone) {
        next = markLevel4StageCompleted(next, 3, 0, 'l4_scanf_smith', {
          solvedChallenges: nextSolved,
        });
        showToast('All 3 Level 4 coding challenges solved! "Interactive Coder" badge unlocked.');
      } else {
        showToast(`Challenge solved! +${xp} XP earned.`);
      }
      return next;
    });
  }

  function handleSolveL4Timeline() {
    setProgress((prev) => {
      const l4 = getLevel4State(prev);
      if (l4.timelinePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level4: { ...l4, timelinePuzzleSolved: true },
      };
      if (l4.codePuzzleSolved) {
        next = markLevel4StageCompleted(next, 4, 0, 'l4_io_architect', {
          timelinePuzzleSolved: true,
        });
        showToast('Both Level 4 puzzles complete! "I/O Flow Architect" badge unlocked.');
      } else {
        showToast('Specifier Locks puzzle solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleSolveL4CodePuzzle() {
    setProgress((prev) => {
      const l4 = getLevel4State(prev);
      if (l4.codePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level4: { ...l4, codePuzzleSolved: true },
      };
      if (l4.timelinePuzzleSolved) {
        next = markLevel4StageCompleted(next, 4, 0, 'l4_io_architect', {
          codePuzzleSolved: true,
        });
        showToast('Both Level 4 puzzles complete! "I/O Flow Architect" badge unlocked.');
      } else {
        showToast('Age Program Assembly solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleL4BossVictory(heartsLeft: number) {
    const bossXp = computeBossRewardXp(LEVEL4_BOSS_QUESTIONS);
    setProgress((prev) => {
      const l4 = getLevel4State(prev);
      return markLevel4StageCompleted(prev, 5, bossXp, 'l4_conversation_master', {
        bossDefeated: true,
        bossBestHeartsLeft: Math.max(l4.bossBestHeartsLeft, heartsLeft),
      });
    });
    showToast(`Level 4 conquered! +${bossXp} XP & "Level 4 Champion" badge unlocked.`);
  }

  // Level 5 Navigation & Handlers
  function handleEnterLevel5(stage?: StageId) {
    if (!isLevel5Unlocked(progress)) {
      triggerSound('wrong');
      showToast('Complete Level 4 first to unlock Level 5!');
      return;
    }
    triggerSound('click');
    const target = stage && isStageUnlocked(stage, l5State.completedStages) ? stage : 1;
    setActiveL5Stage(target);
    setProgress((prev) => ({
      ...prev,
      level5: { ...getLevel5State(prev), currentStage: target },
    }));
    setActiveView('level5');
  }

  function handleSelectL5Stage(stage: StageId) {
    if (!isLevel5Unlocked(progress)) return;
    if (!isStageUnlocked(stage, l5State.completedStages)) return;
    setActiveL5Stage(stage);
    setProgress((prev) => ({
      ...prev,
      level5: { ...getLevel5State(prev), currentStage: stage },
    }));
  }

  function handleSaveL5WatchProgress(maxWatchedSec: number) {
    setProgress((prev) => {
      const l5 = getLevel5State(prev);
      if (maxWatchedSec <= l5.videoMaxWatchedSec) return prev;
      return { ...prev, level5: { ...l5, videoMaxWatchedSec: maxWatchedSec } };
    });
  }

  function handleCompleteL5Stage1() {
    triggerSound('correct');
    setProgress((prev) =>
      markLevel5StageCompleted(prev, 1, 150, 'l5_video_explorer', {
        videoWatched: true,
      })
    );
    showToast('Level 5 video complete! +150 XP & "Operator Story Watcher" badge unlocked.');
  }

  function handleFinishL5Quiz(score: number) {
    setProgress((prev) => {
      const l5 = getLevel5State(prev);
      const nextBest = Math.max(l5.quizBestScore, score);
      if (score >= LEVEL5_CONTENT.quizPassThreshold) {
        const badgeId =
          score >= LEVEL5_CONTENT.quizBadgeThreshold ? 'l5_operator_scholar' : undefined;
        return markLevel5StageCompleted(prev, 2, 200, badgeId, {
          quizBestScore: nextBest,
        });
      }
      return { ...prev, level5: { ...l5, quizBestScore: nextBest } };
    });
    if (score >= LEVEL5_CONTENT.quizPassThreshold) {
      triggerSound('correct');
      showToast(
        score >= LEVEL5_CONTENT.quizBadgeThreshold
          ? 'Level 5 Quiz passed! +200 XP & "Expression Scholar" badge unlocked.'
          : 'Level 5 Quiz passed! +200 XP earned. Coding Challenge unlocked!'
      );
    }
  }

  function handleSolveL5Challenge(challengeId: string, xp: number) {
    setProgress((prev) => {
      const l5 = getLevel5State(prev);
      if (l5.solvedChallenges.includes(challengeId)) return prev;
      const nextSolved = [...l5.solvedChallenges, challengeId];
      const allDone = LEVEL5_CODING_CHALLENGES.every((c) => nextSolved.includes(c.id));
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + xp,
        level5: { ...l5, solvedChallenges: nextSolved },
      };
      if (allDone) {
        next = markLevel5StageCompleted(next, 3, 0, 'l5_calc_smith', {
          solvedChallenges: nextSolved,
        });
        showToast('All 3 Level 5 coding challenges solved! "Calculation Builder" badge unlocked.');
      } else {
        showToast(`Challenge solved! +${xp} XP earned.`);
      }
      return next;
    });
  }

  function handleSolveL5Timeline() {
    setProgress((prev) => {
      const l5 = getLevel5State(prev);
      if (l5.timelinePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level5: { ...l5, timelinePuzzleSolved: true },
      };
      if (l5.codePuzzleSolved) {
        next = markLevel5StageCompleted(next, 4, 0, 'l5_priority_architect', {
          timelinePuzzleSolved: true,
        });
        showToast('Both Level 5 puzzles complete! "Precedence Architect" badge unlocked.');
      } else {
        showToast('Operator Priority puzzle solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleSolveL5CodePuzzle() {
    setProgress((prev) => {
      const l5 = getLevel5State(prev);
      if (l5.codePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level5: { ...l5, codePuzzleSolved: true },
      };
      if (l5.timelinePuzzleSolved) {
        next = markLevel5StageCompleted(next, 4, 0, 'l5_priority_architect', {
          codePuzzleSolved: true,
        });
        showToast('Both Level 5 puzzles complete! "Precedence Architect" badge unlocked.');
      } else {
        showToast('Love Score Assembly solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleL5BossVictory(heartsLeft: number) {
    const bossXp = computeBossRewardXp(LEVEL5_BOSS_QUESTIONS);
    setProgress((prev) => {
      const l5 = getLevel5State(prev);
      return markLevel5StageCompleted(prev, 5, bossXp, 'l5_operator_champion', {
        bossDefeated: true,
        bossBestHeartsLeft: Math.max(l5.bossBestHeartsLeft, heartsLeft),
      });
    });
    showToast(`Level 5 conquered! +${bossXp} XP & "Level 5 Champion" badge unlocked.`);
  }

  // Level 6 Navigation & Handlers
  function handleEnterLevel6(stage?: StageId) {
    if (!isLevel6Unlocked(progress)) {
      triggerSound('wrong');
      showToast('Complete Level 5 first to unlock Level 6!');
      return;
    }
    triggerSound('click');
    const target = stage && isStageUnlocked(stage, l6State.completedStages) ? stage : 1;
    setActiveL6Stage(target);
    setProgress((prev) => ({
      ...prev,
      level6: { ...getLevel6State(prev), currentStage: target },
    }));
    setActiveView('level6');
  }

  function handleSelectL6Stage(stage: StageId) {
    if (!isLevel6Unlocked(progress)) return;
    if (!isStageUnlocked(stage, l6State.completedStages)) return;
    setActiveL6Stage(stage);
    setProgress((prev) => ({
      ...prev,
      level6: { ...getLevel6State(prev), currentStage: stage },
    }));
  }

  function handleSaveL6WatchProgress(maxWatchedSec: number) {
    setProgress((prev) => {
      const l6 = getLevel6State(prev);
      if (maxWatchedSec <= l6.videoMaxWatchedSec) return prev;
      return { ...prev, level6: { ...l6, videoMaxWatchedSec: maxWatchedSec } };
    });
  }

  function handleCompleteL6Stage1() {
    triggerSound('correct');
    setProgress((prev) =>
      markLevel6StageCompleted(prev, 1, 150, 'l6_video_explorer', {
        videoWatched: true,
      })
    );
    showToast('Level 6 video complete! +150 XP & "Decision Story Watcher" badge unlocked.');
  }

  function handleFinishL6Quiz(score: number) {
    setProgress((prev) => {
      const l6 = getLevel6State(prev);
      const nextBest = Math.max(l6.quizBestScore, score);
      if (score >= LEVEL6_CONTENT.quizPassThreshold) {
        const badgeId =
          score >= LEVEL6_CONTENT.quizBadgeThreshold ? 'l6_decision_scholar' : undefined;
        return markLevel6StageCompleted(prev, 2, 200, badgeId, {
          quizBestScore: nextBest,
        });
      }
      return { ...prev, level6: { ...l6, quizBestScore: nextBest } };
    });
    if (score >= LEVEL6_CONTENT.quizPassThreshold) {
      triggerSound('correct');
      showToast(
        score >= LEVEL6_CONTENT.quizBadgeThreshold
          ? 'Level 6 Quiz passed! +200 XP & "Branching Scholar" badge unlocked.'
          : 'Level 6 Quiz passed! +200 XP earned. Coding Challenge unlocked!'
      );
    }
  }

  function handleSolveL6Challenge(challengeId: string, xp: number) {
    setProgress((prev) => {
      const l6 = getLevel6State(prev);
      if (l6.solvedChallenges.includes(challengeId)) return prev;
      const nextSolved = [...l6.solvedChallenges, challengeId];
      const allDone = LEVEL6_CODING_CHALLENGES.every((c) => nextSolved.includes(c.id));
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + xp,
        level6: { ...l6, solvedChallenges: nextSolved },
      };
      if (allDone) {
        next = markLevel6StageCompleted(next, 3, 0, 'l6_flow_smith', {
          solvedChallenges: nextSolved,
        });
        showToast('All 3 Level 6 coding challenges solved! "Control Flow Builder" badge unlocked.');
      } else {
        showToast(`Challenge solved! +${xp} XP earned.`);
      }
      return next;
    });
  }

  function handleSolveL6Timeline() {
    setProgress((prev) => {
      const l6 = getLevel6State(prev);
      if (l6.timelinePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level6: { ...l6, timelinePuzzleSolved: true },
      };
      if (l6.codePuzzleSolved) {
        next = markLevel6StageCompleted(next, 4, 0, 'l6_switch_architect', {
          timelinePuzzleSolved: true,
        });
        showToast('Both Level 6 puzzles complete! "Switch Menu Architect" badge unlocked.');
      } else {
        showToast('Decision Ladder puzzle solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleSolveL6CodePuzzle() {
    setProgress((prev) => {
      const l6 = getLevel6State(prev);
      if (l6.codePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level6: { ...l6, codePuzzleSolved: true },
      };
      if (l6.timelinePuzzleSolved) {
        next = markLevel6StageCompleted(next, 4, 0, 'l6_switch_architect', {
          codePuzzleSolved: true,
        });
        showToast('Both Level 6 puzzles complete! "Switch Menu Architect" badge unlocked.');
      } else {
        showToast('Switch Date Menu Assembly solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleL6BossVictory(heartsLeft: number) {
    const bossXp = computeBossRewardXp(LEVEL6_BOSS_QUESTIONS);
    setProgress((prev) => {
      const l6 = getLevel6State(prev);
      return markLevel6StageCompleted(prev, 5, bossXp, 'l6_decision_champion', {
        bossDefeated: true,
        bossBestHeartsLeft: Math.max(l6.bossBestHeartsLeft, heartsLeft),
      });
    });
    showToast(`Level 6 conquered! +${bossXp} XP & "Level 6 Champion" badge unlocked.`);
  }

  // Level 7 Navigation & Handlers
  function handleEnterLevel7(stage?: StageId) {
    if (!isLevel7Unlocked(progress)) {
      triggerSound('wrong');
      showToast('Complete Level 6 first to unlock Level 7!');
      return;
    }
    triggerSound('click');
    const target = stage && isStageUnlocked(stage, l7State.completedStages) ? stage : 1;
    setActiveL7Stage(target);
    setProgress((prev) => ({
      ...prev,
      level7: { ...getLevel7State(prev), currentStage: target },
    }));
    setActiveView('level7');
  }

  function handleSelectL7Stage(stage: StageId) {
    if (!isLevel7Unlocked(progress)) return;
    if (!isStageUnlocked(stage, l7State.completedStages)) return;
    setActiveL7Stage(stage);
    setProgress((prev) => ({
      ...prev,
      level7: { ...getLevel7State(prev), currentStage: stage },
    }));
  }

  function handleSaveL7WatchProgress(maxWatchedSec: number) {
    setProgress((prev) => {
      const l7 = getLevel7State(prev);
      if (maxWatchedSec <= l7.videoMaxWatchedSec) return prev;
      return { ...prev, level7: { ...l7, videoMaxWatchedSec: maxWatchedSec } };
    });
  }

  function handleCompleteL7Stage1() {
    triggerSound('correct');
    setProgress((prev) =>
      markLevel7StageCompleted(prev, 1, 150, 'l7_video_explorer', {
        videoWatched: true,
      })
    );
    showToast('Level 7 video complete! +150 XP & "Loop Story Watcher" badge unlocked.');
  }

  function handleFinishL7Quiz(score: number) {
    setProgress((prev) => {
      const l7 = getLevel7State(prev);
      const nextBest = Math.max(l7.quizBestScore, score);
      if (score >= LEVEL7_CONTENT.quizPassThreshold) {
        const badgeId =
          score >= LEVEL7_CONTENT.quizBadgeThreshold ? 'l7_loop_scholar' : undefined;
        return markLevel7StageCompleted(prev, 2, 200, badgeId, {
          quizBestScore: nextBest,
        });
      }
      return { ...prev, level7: { ...l7, quizBestScore: nextBest } };
    });
    if (score >= LEVEL7_CONTENT.quizPassThreshold) {
      triggerSound('correct');
      showToast(
        score >= LEVEL7_CONTENT.quizBadgeThreshold
          ? 'Level 7 Quiz passed! +200 XP & "Iteration Scholar" badge unlocked.'
          : 'Level 7 Quiz passed! +200 XP earned. Coding Challenge unlocked!'
      );
    }
  }

  function handleSolveL7Challenge(challengeId: string, xp: number) {
    setProgress((prev) => {
      const l7 = getLevel7State(prev);
      if (l7.solvedChallenges.includes(challengeId)) return prev;
      const nextSolved = [...l7.solvedChallenges, challengeId];
      const allDone = LEVEL7_CODING_CHALLENGES.every((c) => nextSolved.includes(c.id));
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + xp,
        level7: { ...l7, solvedChallenges: nextSolved },
      };
      if (allDone) {
        next = markLevel7StageCompleted(next, 3, 0, 'l7_iteration_smith', {
          solvedChallenges: nextSolved,
        });
        showToast('All 3 Level 7 coding challenges solved! "Loop Builder" badge unlocked.');
      } else {
        showToast(`Challenge solved! +${xp} XP earned.`);
      }
      return next;
    });
  }

  function handleSolveL7Timeline() {
    setProgress((prev) => {
      const l7 = getLevel7State(prev);
      if (l7.timelinePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level7: { ...l7, timelinePuzzleSolved: true },
      };
      if (l7.codePuzzleSolved) {
        next = markLevel7StageCompleted(next, 4, 0, 'l7_loop_architect', {
          timelinePuzzleSolved: true,
        });
        showToast('Both Level 7 puzzles complete! "Loop Flow Architect" badge unlocked.');
      } else {
        showToast('Loop Progression puzzle solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleSolveL7CodePuzzle() {
    setProgress((prev) => {
      const l7 = getLevel7State(prev);
      if (l7.codePuzzleSolved) return prev;
      let next: PlayerProgress = {
        ...prev,
        xp: prev.xp + 100,
        level7: { ...l7, codePuzzleSolved: true },
      };
      if (l7.timelinePuzzleSolved) {
        next = markLevel7StageCompleted(next, 4, 0, 'l7_loop_architect', {
          codePuzzleSolved: true,
        });
        showToast('Both Level 7 puzzles complete! "Loop Flow Architect" badge unlocked.');
      } else {
        showToast('Round 13 Skipper Assembly solved! +100 XP earned.');
      }
      return next;
    });
  }

  function handleL7BossVictory(heartsLeft: number) {
    const bossXp = computeBossRewardXp(LEVEL7_BOSS_QUESTIONS);
    setProgress((prev) => {
      const l7 = getLevel7State(prev);
      return markLevel7StageCompleted(prev, 5, bossXp, 'l7_loop_champion', {
        bossDefeated: true,
        bossBestHeartsLeft: Math.max(l7.bossBestHeartsLeft, heartsLeft),
      });
    });
    showToast(`Level 7 conquered! +${bossXp} XP & "Level 7 Champion" badge unlocked.`);
  }

  // Special Mission: ATM Simulator (Bridge L6 -> L7)
  function handleEnterAtmMission() {
    if (!isAtmMissionUnlocked(progress)) {
      triggerSound('wrong');
      showToast('Complete Level 6 & defeat The Decision Judge boss to unlock the ATM Simulator!');
      return;
    }
    triggerSound('click');
    setActiveView('special-atm');
  }

  function handleSolveAtmChallenge(
    challengeId: string,
    xp: number
  ): { newlyEarnedXp: number; missionJustCompleted: boolean } {
    const preview = markAtmChallengeCompleted(
      progress,
      challengeId,
      xp,
      ATM_CHALLENGES.length,
      ATM_MISSION_META.badgeId
    );
    if (preview.newlyEarnedXp > 0) {
      setProgress((prev) =>
        markAtmChallengeCompleted(
          prev,
          challengeId,
          xp,
          ATM_CHALLENGES.length,
          ATM_MISSION_META.badgeId
        ).progress
      );
      if (preview.missionJustCompleted) {
        showToast(
          `ATM Simulator complete! +${xp} XP & "${ATM_MISSION_META.badgeTitle}" badge unlocked.`
        );
      } else {
        showToast(`ATM Challenge solved! +${xp} XP earned.`);
      }
    }
    return {
      newlyEarnedXp: preview.newlyEarnedXp,
      missionJustCompleted: preview.missionJustCompleted,
    };
  }

  function handleUnlockAtmHint(challengeId: string, challengeTitle: string): boolean {
    if (getAtmMissionState(progress).unlockedHints.includes(challengeId)) return true;
    if (!canAffordCoins(progress, ATM_HINT_COST_COINS)) {
      triggerSound('wrong');
      showToast(`Not enough coins! You need ${ATM_HINT_COST_COINS} coins for a hint.`);
      return false;
    }
    triggerSound('correct');
    setProgress((prev) => unlockAtmHint(spendCoins(prev, ATM_HINT_COST_COINS), challengeId));
    showToast(`Spent ${ATM_HINT_COST_COINS} coins · Hint unlocked for ${challengeTitle}!`);
    return true;
  }

  function handleSaveAtmDraft(code: string) {
    setProgress((prev) => saveAtmDraftCode(prev, code));
  }

  function handleResetProgress() {
    setProgress(DEFAULT_PROGRESS);
    setActiveStage(1);
    setActiveL2Stage(1);
    setActiveL3Stage(1);
    setActiveL4Stage(1);
    setActiveL5Stage(1);
    setActiveL6Stage(1);
    setActiveL7Stage(1);
    setActiveView('hub');
    showToast('Progress reset. Ready for a fresh start!');
  }

  function handleUpdateName(name: string) {
    setProgress((prev) => ({ ...prev, playerName: name }));
  }

  function handleSpendCoins(cost: number, reason: string): boolean {
    if (!canAffordCoins(progress, cost)) {
      triggerSound('wrong');
      showToast(`Not enough coins! You need ${cost} coins for ${reason}.`);
      return false;
    }
    triggerSound('correct');
    setProgress((prev) => spendCoins(prev, cost));
    showToast(`Spent ${cost} coins · ${reason}!`);
    return true;
  }

  const level1StateObj: LevelProgressState = {
    completedStages: progress.level1CompletedStages,
    currentStage: progress.currentStage,
    videoWatched: progress.videoWatched,
    videoMaxWatchedSec: progress.videoMaxWatchedSec,
    quizBestScore: progress.quizBestScore,
    solvedChallenges: progress.solvedChallenges,
    timelinePuzzleSolved: progress.timelinePuzzleSolved,
    codePuzzleSolved: progress.codePuzzleSolved,
    bossDefeated: progress.bossDefeated,
    bossBestHeartsLeft: progress.bossBestHeartsLeft,
  };

  const nextIncompleteL1Stage: StageId =
    STAGE_META.find((s) => !progress.level1CompletedStages.includes(s.id))?.id ?? 1;
  const nextIncompleteL2Stage: StageId =
    LEVEL2_STAGE_META.find((s) => !l2State.completedStages.includes(s.id))?.id ?? 1;
  const nextIncompleteL3Stage: StageId =
    LEVEL3_STAGE_META.find((s) => !l3State.completedStages.includes(s.id))?.id ?? 1;
  const nextIncompleteL4Stage: StageId =
    LEVEL4_STAGE_META.find((s) => !l4State.completedStages.includes(s.id))?.id ?? 1;
  const nextIncompleteL5Stage: StageId =
    LEVEL5_STAGE_META.find((s) => !l5State.completedStages.includes(s.id))?.id ?? 1;
  const nextIncompleteL6Stage: StageId =
    LEVEL6_STAGE_META.find((s) => !l6State.completedStages.includes(s.id))?.id ?? 1;
  const nextIncompleteL7Stage: StageId =
    LEVEL7_STAGE_META.find((s) => !l7State.completedStages.includes(s.id))?.id ?? 1;

  const activeStageMeta =
    activeView === 'level7'
      ? LEVEL7_STAGE_META.find((s) => s.id === activeL7Stage)
      : activeView === 'level6'
        ? LEVEL6_STAGE_META.find((s) => s.id === activeL6Stage)
        : activeView === 'level5'
          ? LEVEL5_STAGE_META.find((s) => s.id === activeL5Stage)
          : activeView === 'level4'
            ? LEVEL4_STAGE_META.find((s) => s.id === activeL4Stage)
            : activeView === 'level3'
              ? LEVEL3_STAGE_META.find((s) => s.id === activeL3Stage)
              : activeView === 'level2'
                ? LEVEL2_STAGE_META.find((s) => s.id === activeL2Stage)
                : STAGE_META.find((s) => s.id === activeStage);
  const stageContext =
    activeView === 'special-atm'
      ? `Special Mission: ${ATM_MISSION_META.title} (Bridge Level 6 → Level 7; Level 1–6 C concepts only, no loops/arrays/functions/pointers)`
      : activeView === 'level7' && activeStageMeta
        ? `Level 7: Loops & Iterations — Stage ${activeStageMeta.id}: ${activeStageMeta.title}`
        : activeView === 'level6' && activeStageMeta
          ? `Level 6: Decision Making — Stage ${activeStageMeta.id}: ${activeStageMeta.title}`
          : activeView === 'level5' && activeStageMeta
            ? `Level 5: Operators & Expressions — Stage ${activeStageMeta.id}: ${activeStageMeta.title}`
            : activeView === 'level4' && activeStageMeta
              ? `Level 4: Input & Output — Stage ${activeStageMeta.id}: ${activeStageMeta.title}`
              : activeView === 'level3' && activeStageMeta
                ? `Level 3: C Tokens & Syntax — Stage ${activeStageMeta.id}: ${activeStageMeta.title}`
                : activeView === 'level2' && activeStageMeta
                  ? `Level 2: Variables & Data Types — Stage ${activeStageMeta.id}: ${activeStageMeta.title}`
                  : activeView === 'level1' && activeStageMeta
                    ? `Level 1: History of C — Stage ${activeStageMeta.id}: ${activeStageMeta.title}`
                    : 'CodeVerse Dashboard — Levels 1–7 & ATM Simulator Special Mission';

  return (
    <div className="min-h-screen text-slate-100">
      <TopNav
        progress={progress}
        onGoHome={() => {
          triggerSound('click');
          setActiveView('hub');
        }}
        onOpenAi={() => {
          triggerSound('click');
          setAiOpen(true);
        }}
      />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:flex lg:items-start lg:gap-7 lg:pt-8">
        <GameSidebar
          activeView={activeView}
          onSelectView={(view) => {
            triggerSound('click');
            setActiveView(view);
          }}
        />

        <main className="min-w-0 flex-1">
          {activeView === 'hub' && (
            <QuestHub
              progress={progress}
              onEnterLevel1={handleEnterLevel1}
              onEnterLevel2={handleEnterLevel2}
              onEnterLevel3={handleEnterLevel3}
              onEnterLevel4={handleEnterLevel4}
              onEnterLevel5={handleEnterLevel5}
              onEnterLevel6={handleEnterLevel6}
              onEnterLevel7={handleEnterLevel7}
              onEnterAtmMission={handleEnterAtmMission}
              onOpenMap={() => {
                triggerSound('click');
                setActiveView('map');
              }}
            />
          )}

          {activeView === 'map' && (
            <div className="animate-cq-fade-up">
              <QuestMapBoard
                level1Completed={level2Unlocked}
                level2Completed={level3Unlocked}
                level3Completed={level3Completed}
                level4Completed={level4Completed}
                level5Completed={level5Completed}
                level6Completed={level6Completed}
                level7Completed={level7Completed}
                atmCompleted={atmCompleted}
                atmChallengesSolved={atmState.completedChallenges.length}
                selectedLevelNumber={selectedMapLevel}
                onSelectLevel={setSelectedMapLevel}
                onPlayLevel1={() =>
                  handleEnterLevel1(level2Unlocked ? 1 : nextIncompleteL1Stage)
                }
                onPlayLevel2={() =>
                  handleEnterLevel2(level3Unlocked ? 1 : nextIncompleteL2Stage)
                }
                onPlayLevel3={() =>
                  handleEnterLevel3(level3Completed ? 1 : nextIncompleteL3Stage)
                }
                onPlayLevel4={() =>
                  handleEnterLevel4(level4Completed ? 1 : nextIncompleteL4Stage)
                }
                onPlayLevel5={() =>
                  handleEnterLevel5(level5Completed ? 1 : nextIncompleteL5Stage)
                }
                onPlayLevel6={() =>
                  handleEnterLevel6(level6Completed ? 1 : nextIncompleteL6Stage)
                }
                onPlayLevel7={() =>
                  handleEnterLevel7(level7Completed ? 1 : nextIncompleteL7Stage)
                }
                onPlayAtmMission={handleEnterAtmMission}
              />
            </div>
          )}

          {activeView === 'practice' && (
            <PracticeArena
              progress={progress}
              onLaunchAtmMission={handleEnterAtmMission}
              onLaunchStage={(level, stage) =>
                level === 7
                  ? handleEnterLevel7(stage)
                  : level === 6
                    ? handleEnterLevel6(stage)
                    : level === 5
                      ? handleEnterLevel5(stage)
                      : level === 4
                        ? handleEnterLevel4(stage)
                        : level === 3
                          ? handleEnterLevel3(stage)
                          : level === 2
                            ? handleEnterLevel2(stage)
                            : handleEnterLevel1(stage)
              }
            />
          )}

          {activeView === 'achievements' && (
            <AchievementsView
              progress={progress}
              onResetProgress={handleResetProgress}
              onBackToLevel1={() =>
                level7Unlocked
                  ? handleEnterLevel7(activeL7Stage)
                  : level6Unlocked
                    ? handleEnterLevel6(activeL6Stage)
                    : level5Unlocked
                      ? handleEnterLevel5(activeL5Stage)
                      : level4Unlocked
                        ? handleEnterLevel4(activeL4Stage)
                        : level3Unlocked
                          ? handleEnterLevel3(activeL3Stage)
                          : level2Unlocked
                            ? handleEnterLevel2(activeL2Stage)
                            : handleEnterLevel1(activeStage)
              }
            />
          )}

          {activeView === 'profile' && (
            <ProfileView
              progress={progress}
              onUpdateName={handleUpdateName}
            />
          )}

          {activeView === 'settings' && (
            <SettingsView
              muted={progress.muted}
              onToggleMute={() => setProgress((prev) => ({ ...prev, muted: !prev.muted }))}
              onOpenAi={() => {
                triggerSound('click');
                setAiOpen(true);
              }}
              onResetProgress={handleResetProgress}
            />
          )}

          {activeView === 'level1' && (
            <Level1Arena
              key="arena-l1"
              content={LEVEL1_CONTENT}
              levelState={level1StateObj}
              xp={progress.xp}
              muted={progress.muted}
              coins={getPlayerCoins(progress)}
              activeStage={activeStage}
              onSelectStage={handleSelectStage}
              onBackToHub={() => setActiveView('map')}
              onToggleMute={() => setProgress((prev) => ({ ...prev, muted: !prev.muted }))}
              onSaveWatchProgress={handleSaveWatchProgress}
              onCompleteStage1={handleCompleteStage1}
              onFinishQuiz={handleFinishQuiz}
              onSolveChallenge={handleSolveChallenge}
              onSolveTimeline={handleSolveTimeline}
              onSolveCodePuzzle={handleSolveCodePuzzle}
              onBossVictory={handleBossVictory}
              onSpendCoins={handleSpendCoins}
              onSound={triggerSound}
            />
          )}

          {activeView === 'level2' && level2Unlocked && (
            <Level1Arena
              key="arena-l2"
              content={LEVEL2_CONTENT}
              levelState={l2State}
              xp={progress.xp}
              muted={progress.muted}
              coins={getPlayerCoins(progress)}
              activeStage={activeL2Stage}
              onSelectStage={handleSelectL2Stage}
              onBackToHub={() => setActiveView('map')}
              onToggleMute={() => setProgress((prev) => ({ ...prev, muted: !prev.muted }))}
              onSaveWatchProgress={handleSaveL2WatchProgress}
              onCompleteStage1={handleCompleteL2Stage1}
              onFinishQuiz={handleFinishL2Quiz}
              onSolveChallenge={handleSolveL2Challenge}
              onSolveTimeline={handleSolveL2Timeline}
              onSolveCodePuzzle={handleSolveL2CodePuzzle}
              onBossVictory={handleL2BossVictory}
              onSpendCoins={handleSpendCoins}
              onSound={triggerSound}
            />
          )}

          {activeView === 'level3' && level3Unlocked && (
            <Level1Arena
              key="arena-l3"
              content={LEVEL3_CONTENT}
              levelState={l3State}
              xp={progress.xp}
              muted={progress.muted}
              coins={getPlayerCoins(progress)}
              activeStage={activeL3Stage}
              onSelectStage={handleSelectL3Stage}
              onBackToHub={() => setActiveView('map')}
              onToggleMute={() => setProgress((prev) => ({ ...prev, muted: !prev.muted }))}
              onSaveWatchProgress={handleSaveL3WatchProgress}
              onCompleteStage1={handleCompleteL3Stage1}
              onFinishQuiz={handleFinishL3Quiz}
              onSolveChallenge={handleSolveL3Challenge}
              onSolveTimeline={handleSolveL3Timeline}
              onSolveCodePuzzle={handleSolveL3CodePuzzle}
              onBossVictory={handleL3BossVictory}
              onSpendCoins={handleSpendCoins}
              onSound={triggerSound}
            />
          )}

          {activeView === 'level4' && level4Unlocked && (
            <Level1Arena
              key="arena-l4"
              content={LEVEL4_CONTENT}
              levelState={l4State}
              xp={progress.xp}
              muted={progress.muted}
              coins={getPlayerCoins(progress)}
              activeStage={activeL4Stage}
              onSelectStage={handleSelectL4Stage}
              onBackToHub={() => setActiveView('map')}
              onToggleMute={() => setProgress((prev) => ({ ...prev, muted: !prev.muted }))}
              onSaveWatchProgress={handleSaveL4WatchProgress}
              onCompleteStage1={handleCompleteL4Stage1}
              onFinishQuiz={handleFinishL4Quiz}
              onSolveChallenge={handleSolveL4Challenge}
              onSolveTimeline={handleSolveL4Timeline}
              onSolveCodePuzzle={handleSolveL4CodePuzzle}
              onBossVictory={handleL4BossVictory}
              onSpendCoins={handleSpendCoins}
              onSound={triggerSound}
            />
          )}

          {activeView === 'level5' && level5Unlocked && (
            <Level1Arena
              key="arena-l5"
              content={LEVEL5_CONTENT}
              levelState={l5State}
              xp={progress.xp}
              muted={progress.muted}
              coins={getPlayerCoins(progress)}
              activeStage={activeL5Stage}
              onSelectStage={handleSelectL5Stage}
              onBackToHub={() => setActiveView('map')}
              onToggleMute={() => setProgress((prev) => ({ ...prev, muted: !prev.muted }))}
              onSaveWatchProgress={handleSaveL5WatchProgress}
              onCompleteStage1={handleCompleteL5Stage1}
              onFinishQuiz={handleFinishL5Quiz}
              onSolveChallenge={handleSolveL5Challenge}
              onSolveTimeline={handleSolveL5Timeline}
              onSolveCodePuzzle={handleSolveL5CodePuzzle}
              onBossVictory={handleL5BossVictory}
              onSpendCoins={handleSpendCoins}
              onSound={triggerSound}
            />
          )}

          {activeView === 'level6' && level6Unlocked && (
            <Level1Arena
              key="arena-l6"
              content={LEVEL6_CONTENT}
              levelState={l6State}
              xp={progress.xp}
              muted={progress.muted}
              coins={getPlayerCoins(progress)}
              activeStage={activeL6Stage}
              onSelectStage={handleSelectL6Stage}
              onBackToHub={() => setActiveView('map')}
              onToggleMute={() => setProgress((prev) => ({ ...prev, muted: !prev.muted }))}
              onSaveWatchProgress={handleSaveL6WatchProgress}
              onCompleteStage1={handleCompleteL6Stage1}
              onFinishQuiz={handleFinishL6Quiz}
              onSolveChallenge={handleSolveL6Challenge}
              onSolveTimeline={handleSolveL6Timeline}
              onSolveCodePuzzle={handleSolveL6CodePuzzle}
              onBossVictory={handleL6BossVictory}
              onSpendCoins={handleSpendCoins}
              onSound={triggerSound}
            />
          )}

          {activeView === 'level7' && level7Unlocked && (
            <Level1Arena
              key="arena-l7"
              content={LEVEL7_CONTENT}
              levelState={l7State}
              xp={progress.xp}
              muted={progress.muted}
              coins={getPlayerCoins(progress)}
              activeStage={activeL7Stage}
              onSelectStage={handleSelectL7Stage}
              onBackToHub={() => setActiveView('map')}
              onToggleMute={() => setProgress((prev) => ({ ...prev, muted: !prev.muted }))}
              onSaveWatchProgress={handleSaveL7WatchProgress}
              onCompleteStage1={handleCompleteL7Stage1}
              onFinishQuiz={handleFinishL7Quiz}
              onSolveChallenge={handleSolveL7Challenge}
              onSolveTimeline={handleSolveL7Timeline}
              onSolveCodePuzzle={handleSolveL7CodePuzzle}
              onBossVictory={handleL7BossVictory}
              onSpendCoins={handleSpendCoins}
              onSound={triggerSound}
            />
          )}

          {activeView === 'special-atm' && atmUnlocked && (
            <AtmMissionView
              playerName={progress.playerName?.trim() || 'C Explorer'}
              coins={getPlayerCoins(progress)}
              missionState={atmState}
              onSolveChallenge={handleSolveAtmChallenge}
              onUnlockHint={handleUnlockAtmHint}
              onSaveDraft={handleSaveAtmDraft}
              onBackToMap={() => setActiveView('map')}
              onViewAchievements={() => setActiveView('achievements')}
              onSound={triggerSound}
            />
          )}
        </main>
      </div>

      <AiMentorDrawer
        open={aiOpen}
        stageContext={stageContext}
        onClose={() => setAiOpen(false)}
      />

      {/* Celebratory Rank-Up Notification */}
      {rankUpBanner && (
        <div
          role="alertdialog"
          aria-live="assertive"
          aria-label="New rank achieved"
          className="animate-cq-pop fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-3.5 rounded-2xl border-2 border-amber-300/80 bg-gradient-to-br from-[#1C2C5C] via-[#132044] to-[#0D1630] px-5 py-4 text-left shadow-[0_20px_60px_-10px_rgba(245,158,11,0.55)]"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-300/60 bg-amber-500/20 text-amber-300">
            <Trophy className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-amber-300">
              You have achieved a new rank!
            </p>
            <p className="font-display mt-0.5 truncate text-lg font-bold text-white">
              {rankUpBanner}
            </p>
          </div>
          <button
            type="button"
            aria-label="Dismiss rank notification"
            onClick={() => setRankUpBanner(null)}
            className="shrink-0 rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Quiet Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-cq-fade-up fixed bottom-6 left-6 z-40 flex max-w-sm items-start gap-2.5 rounded-xl border border-amber-400/40 bg-[#121A30] px-4 py-3 text-xs font-medium leading-relaxed text-amber-100 shadow-2xl"
        >
          <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span className="flex-1">{toast}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToast(null)}
            className="shrink-0 text-slate-400 transition-colors hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
