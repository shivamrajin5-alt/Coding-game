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
  DEFAULT_PROGRESS,
  canAffordCoins,
  computeBossRewardXp,
  didRankUp,
  getLevel2State,
  getPlayerCoins,
  isLevel2Unlocked,
  isStageUnlocked,
  loadProgress,
  markLevel2StageCompleted,
  markStageCompleted,
  saveProgress,
  spendCoins,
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
import { AiMentorDrawer } from './components/AiMentorDrawer';

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [activeView, setActiveView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '2') {
        return isLevel2Unlocked(loadProgress()) ? 'level2' : 'hub';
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
      activeView === 'level1' || activeView === 'level2' ? 'playing' : 'title';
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
  const level2Unlocked = isLevel2Unlocked(progress);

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
        showToast('All 3 Level 2 coding challenges solved! "Type Cast Specialist" badge unlocked.');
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

  function handleResetProgress() {
    setProgress(DEFAULT_PROGRESS);
    setActiveStage(1);
    setActiveL2Stage(1);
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

  const activeStageMeta =
    activeView === 'level2'
      ? LEVEL2_STAGE_META.find((s) => s.id === activeL2Stage)
      : STAGE_META.find((s) => s.id === activeStage);
  const stageContext =
    activeView === 'level2' && activeStageMeta
      ? `Level 2: Variables & Data Types — Stage ${activeStageMeta.id}: ${activeStageMeta.title}`
      : activeView === 'level1' && activeStageMeta
        ? `Level 1: History of C — Stage ${activeStageMeta.id}: ${activeStageMeta.title}`
        : 'CodeVerse Dashboard — Level 1 & Level 2';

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
                level2Completed={l2State.bossDefeated}
                selectedLevelNumber={selectedMapLevel}
                onSelectLevel={setSelectedMapLevel}
                onPlayLevel1={() =>
                  handleEnterLevel1(level2Unlocked ? 1 : nextIncompleteL1Stage)
                }
                onPlayLevel2={() =>
                  handleEnterLevel2(l2State.bossDefeated ? 1 : nextIncompleteL2Stage)
                }
              />
            </div>
          )}

          {activeView === 'practice' && (
            <PracticeArena
              progress={progress}
              onLaunchStage={(level, stage) =>
                level === 2 ? handleEnterLevel2(stage) : handleEnterLevel1(stage)
              }
            />
          )}

          {activeView === 'achievements' && (
            <AchievementsView
              progress={progress}
              onResetProgress={handleResetProgress}
              onBackToLevel1={() =>
                level2Unlocked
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
