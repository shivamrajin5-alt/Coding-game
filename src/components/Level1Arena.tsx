import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getPlayerRank, isStageUnlocked } from '../game/questLogic';
import type { LevelContent, LevelProgressState, StageId } from '../types/quest';
import { Stage1Watch } from './stages/Stage1Watch';
import { Stage2Quiz } from './stages/Stage2Quiz';
import { Stage3Code } from './stages/Stage3Code';
import { Stage4Puzzles } from './stages/Stage4Puzzles';
import { Stage5Boss } from './stages/Stage5Boss';

interface Level1ArenaProps {
  content: LevelContent;
  levelState: LevelProgressState;
  xp: number;
  muted: boolean;
  coins: number;
  activeStage: StageId;
  onSelectStage: (stage: StageId) => void;
  onBackToHub: () => void;
  onToggleMute: () => void;
  onSaveWatchProgress: (maxWatchedSec: number) => void;
  onCompleteStage1: () => void;
  onFinishQuiz: (score: number) => void;
  onSolveChallenge: (id: string, xp: number) => void;
  onSolveTimeline: () => void;
  onSolveCodePuzzle: () => void;
  onBossVictory: (heartsLeft: number) => void;
  onSpendCoins: (cost: number, reason: string) => boolean;
  onSound: (kind: 'click' | 'correct' | 'wrong' | 'hit' | 'victory') => void;
}

export function Level1Arena({
  content,
  levelState,
  xp,
  muted,
  coins,
  activeStage,
  onSelectStage,
  onBackToHub,
  onToggleMute,
  onSaveWatchProgress,
  onCompleteStage1,
  onFinishQuiz,
  onSolveChallenge,
  onSolveTimeline,
  onSolveCodePuzzle,
  onBossVictory,
  onSpendCoins,
  onSound,
}: Level1ArenaProps) {
  const rank = getPlayerRank(xp);
  const currentMeta =
    content.stages.find((s) => s.id === activeStage) ?? content.stages[0];
  const completedCount = levelState.completedStages.length;

  return (
    <div className="space-y-2">
      {/* Level Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-400/15 pb-5">
        <div>
          <button
            type="button"
            onClick={onBackToHub}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-amber-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Quest Map</span>
          </button>
          <h1 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
            Level {content.id}: {content.title}
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Stage {activeStage}: {currentMeta.title} · {currentMeta.hinglishSub}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-[11px] text-slate-400">{rank.title}</p>
            <p className="font-mono text-sm font-bold tabular-nums text-amber-300">
              {xp} XP · {completedCount}/5
            </p>
          </div>
          <button
            type="button"
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            onClick={onToggleMute}
            className="cq-panel flex h-10 w-10 items-center justify-center rounded-xl text-slate-200 transition-colors hover:border-amber-400/50 hover:text-amber-300"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* 5-Stage Stepper */}
      <nav
        aria-label={`Level ${content.id} stages`}
        className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5"
      >
        {content.stages.map((stage) => {
          const unlocked = isStageUnlocked(stage.id, levelState.completedStages);
          const done = levelState.completedStages.includes(stage.id);
          const active = activeStage === stage.id;

          return (
            <button
              key={stage.id}
              type="button"
              disabled={!unlocked}
              onClick={() => {
                onSound('click');
                onSelectStage(stage.id);
              }}
              aria-current={active ? 'step' : undefined}
              className={`flex flex-col items-start rounded-xl border px-3.5 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-amber-400 ${
                active
                  ? 'cq-panel-featured text-amber-100 shadow-lg shadow-amber-500/15'
                  : done
                    ? 'border-emerald-400/40 bg-emerald-500/12 text-emerald-100 hover:-translate-y-0.5 hover:bg-emerald-500/18'
                    : unlocked
                      ? 'cq-panel text-slate-200 hover:-translate-y-0.5 hover:border-amber-400/45'
                      : 'cursor-not-allowed border-slate-400/10 bg-[#0B1121]/80 text-slate-500'
              }`}
            >
              <span className="flex w-full items-center justify-between text-[11px] font-medium">
                <span className="font-mono tabular-nums">Stage {stage.id}</span>
                {done ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" aria-label="Completed" />
                ) : !unlocked ? (
                  <Lock className="h-3 w-3 text-slate-600" aria-label="Locked" />
                ) : (
                  <span className="font-mono tabular-nums text-amber-300">+{stage.xp}</span>
                )}
              </span>
              <span className="mt-1 w-full truncate text-xs font-semibold">
                {stage.title}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Active Stage Workspace */}
      <div className="mt-8">
        {activeStage === 1 && (
          <Stage1Watch
            key={`l${content.id}-s1`}
            levelNumber={content.id}
            lessonTitle={content.lessonTitle}
            videoSrc={content.videoSrc}
            videoDurationSec={content.videoDurationSec}
            chapters={content.chapters}
            keyNotes={content.keyNotes}
            completed={levelState.completedStages.includes(1)}
            initialMaxWatchedSec={levelState.videoMaxWatchedSec}
            onSaveWatchProgress={onSaveWatchProgress}
            onComplete={onCompleteStage1}
            onNextStage={() => onSelectStage(2)}
            onPlayClick={() => onSound('click')}
          />
        )}

        {activeStage === 2 && (
          <Stage2Quiz
            key={`l${content.id}-s2`}
            questions={content.mcqs}
            passThreshold={content.quizPassThreshold}
            badgeThreshold={content.quizBadgeThreshold}
            badgeName={content.quizBadgeName}
            completed={levelState.completedStages.includes(2)}
            bestScore={levelState.quizBestScore}
            onFinishQuiz={onFinishQuiz}
            onNextStage={() => onSelectStage(3)}
            onFeedbackSound={(ok) => onSound(ok ? 'correct' : 'wrong')}
          />
        )}

        {activeStage === 3 && (
          <Stage3Code
            key={`l${content.id}-s3`}
            challenges={content.codingChallenges}
            badgeName={content.codingBadgeName}
            nextStageLabel={content.stages[3].title}
            coins={coins}
            solvedIds={levelState.solvedChallenges}
            onSolveChallenge={onSolveChallenge}
            onSpendCoins={onSpendCoins}
            onNextStage={() => onSelectStage(4)}
            onFeedbackSound={(ok) => onSound(ok ? 'correct' : 'wrong')}
          />
        )}

        {activeStage === 4 && (
          <Stage4Puzzles
            key={`l${content.id}-s4`}
            puzzleATabLabel={content.puzzleATabLabel}
            puzzleAHeading={content.puzzleAHeading}
            puzzleASubtitle={content.puzzleASubtitle}
            puzzleAItems={content.puzzleAItems}
            puzzleASeed={content.puzzleASeed}
            puzzleBTabLabel={content.puzzleBTabLabel}
            puzzleBHeading={content.puzzleBHeading}
            puzzleBSubtitle={content.puzzleBSubtitle}
            puzzleBItems={content.puzzleBItems}
            puzzleBSeed={content.puzzleBSeed}
            badgeName={content.puzzleBadgeName}
            timelineSolved={levelState.timelinePuzzleSolved}
            codeSolved={levelState.codePuzzleSolved}
            onSolveTimeline={onSolveTimeline}
            onSolveCodePuzzle={onSolveCodePuzzle}
            onNextStage={() => onSelectStage(5)}
            onFeedbackSound={(ok) => onSound(ok ? 'correct' : 'wrong')}
          />
        )}

        {activeStage === 5 && (
          <Stage5Boss
            key={`l${content.id}-s5`}
            levelNumber={content.id}
            bossName={content.bossName}
            bossCodeTag={content.bossCodeTag}
            bossIntro={content.bossIntro}
            badgeName={content.bossBadgeName}
            questions={content.bossQuestions}
            coins={coins}
            bossDefeatedBefore={levelState.bossDefeated}
            onBossVictory={onBossVictory}
            onSpendCoins={onSpendCoins}
            onBackToMap={onBackToHub}
            onSound={(k) => onSound(k)}
          />
        )}
      </div>
    </div>
  );
}
