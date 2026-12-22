import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Maximize2,
  Pause,
  Play,
  PlayCircle,
  RotateCcw,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';

import type { ConceptNote, VideoChapter } from '../../types/quest';
import {
  canCompleteVideo,
  clampSeekTime,
  computeWatchPercent,
  formatTimeMmSs,
} from '../../game/questLogic';

interface Stage1WatchProps {
  levelNumber: number;
  lessonTitle: string;
  videoSrc: string;
  videoDurationSec: number;
  chapters: VideoChapter[];
  keyNotes: ConceptNote[];
  completed: boolean;
  initialMaxWatchedSec: number;
  onSaveWatchProgress: (maxWatchedSec: number) => void;
  onComplete: () => void;
  onNextStage: () => void;
  onPlayClick: () => void;
}

export function Stage1Watch({
  levelNumber,
  lessonTitle,
  videoSrc,
  videoDurationSec,
  chapters,
  keyNotes,
  completed,
  initialMaxWatchedSec,
  onSaveWatchProgress,
  onComplete,
  onNextStage,
  onPlayClick,
}: Stage1WatchProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerShellRef = useRef<HTMLDivElement>(null);
  const maxWatchedRef = useRef<number>(Math.max(0, initialMaxWatchedSec));
  const lastSavedRef = useRef<number>(Math.max(0, initialMaxWatchedSec));
  const lastPlayTimeRef = useRef<number>(Math.max(0, initialMaxWatchedSec));
  const warnTimerRef = useRef<number | null>(null);

  const [duration, setDuration] = useState(videoDurationSec);
  const [currentTime, setCurrentTime] = useState(0);
  const [maxWatched, setMaxWatched] = useState(Math.max(0, initialMaxWatchedSec));
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState(chapters[0].id);
  const [skipWarning, setSkipWarning] = useState<string | null>(null);

  useEffect(() => {
    if (initialMaxWatchedSec > maxWatchedRef.current) {
      maxWatchedRef.current = initialMaxWatchedSec;
      setMaxWatched(initialMaxWatchedSec);
    }
  }, [initialMaxWatchedSec]);

  useEffect(() => {
    return () => {
      if (warnTimerRef.current !== null) {
        window.clearTimeout(warnTimerRef.current);
      }
    };
  }, []);

  function flashSkipWarning(message: string) {
    setSkipWarning(message);
    if (warnTimerRef.current !== null) {
      window.clearTimeout(warnTimerRef.current);
    }
    warnTimerRef.current = window.setTimeout(() => {
      setSkipWarning(null);
    }, 3000);
  }

  function handleLoadedMetadata() {
    const el = videoRef.current;
    if (!el) return;
    if (Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration);
    }
    if (maxWatchedRef.current > 0 && maxWatchedRef.current < (el.duration || duration) - 2 && !completed) {
      el.currentTime = maxWatchedRef.current;
      lastPlayTimeRef.current = maxWatchedRef.current;
      setCurrentTime(maxWatchedRef.current);
    }
  }

  function enforcePlaybackRate() {
    const el = videoRef.current;
    if (!el) return;
    if (!completed && el.playbackRate !== 1) {
      el.playbackRate = 1;
      flashSkipWarning('Playback speed is locked — please watch the full video at 1x speed.');
    }
  }

  function handleSeeking() {
    const el = videoRef.current;
    if (!el || completed) return;
    const { time, blocked } = clampSeekTime(el.currentTime, maxWatchedRef.current, 1.0);
    if (blocked) {
      el.currentTime = time;
      lastPlayTimeRef.current = time;
      setCurrentTime(time);
      flashSkipWarning('Skipping ahead is disabled. Watch the full lesson to unlock the next stage.');
    } else {
      lastPlayTimeRef.current = time;
    }
  }

  function handleTimeUpdate() {
    const el = videoRef.current;
    if (!el) return;
    if (!completed && el.playbackRate !== 1) {
      el.playbackRate = 1;
    }
    const now = el.currentTime;

    if (!completed) {
      // Anti-skip guard for programmatic or keyboard seeks
      const { time, blocked } = clampSeekTime(now, Math.max(maxWatchedRef.current, lastPlayTimeRef.current), 1.8);
      if (blocked) {
        el.currentTime = time;
        lastPlayTimeRef.current = time;
        setCurrentTime(time);
        flashSkipWarning('Forward skip blocked! Please watch the lesson up to this point first.');
        return;
      }

      // Only advance maxWatched during normal continuous playback
      const delta = now - lastPlayTimeRef.current;
      if (delta >= 0 && delta <= 1.8 && now > maxWatchedRef.current) {
        maxWatchedRef.current = now;
        setMaxWatched(now);
        if (now - lastSavedRef.current >= 3) {
          lastSavedRef.current = now;
          onSaveWatchProgress(now);
        }
      }
      lastPlayTimeRef.current = now;
    }

    setCurrentTime(now);
    const matched = [...chapters].reverse().find((ch) => now >= ch.timeSeconds);
    if (matched && matched.id !== activeChapterId) {
      setActiveChapterId(matched.id);
    }
  }

  function handleEnded() {
    setIsPlaying(false);
    const el = videoRef.current;
    const totalDur = el?.duration || duration;
    if (completed || canCompleteVideo(maxWatchedRef.current, totalDur)) {
      maxWatchedRef.current = totalDur;
      setMaxWatched(totalDur);
      onSaveWatchProgress(totalDur);
      if (!completed) {
        onComplete();
      }
    } else {
      if (el) {
        el.currentTime = maxWatchedRef.current;
      }
      flashSkipWarning('You have not finished watching the video yet. Resume where you left off.');
    }
  }

  function togglePlay() {
    const el = videoRef.current;
    if (!el) return;
    onPlayClick();
    if (el.paused || el.ended) {
      if (el.ended) {
        el.currentTime = 0;
        lastPlayTimeRef.current = 0;
      }
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }

  function handleRewind10() {
    const el = videoRef.current;
    if (!el) return;
    onPlayClick();
    const target = Math.max(0, el.currentTime - 10);
    el.currentTime = target;
    lastPlayTimeRef.current = target;
    setCurrentTime(target);
  }

  function handleToggleMute() {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  }

  function handleFullscreen() {
    const container = playerShellRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      container.requestFullscreen?.().catch(() => {});
    }
  }

  function handleSeekBarClick(e: React.MouseEvent<HTMLDivElement>) {
    const el = videoRef.current;
    if (!el || duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const targetTime = ratio * duration;

    if (completed) {
      el.currentTime = targetTime;
      setCurrentTime(targetTime);
      return;
    }

    const { time, blocked } = clampSeekTime(targetTime, maxWatchedRef.current, 0.5);
    if (blocked) {
      flashSkipWarning('Locked section! You cannot skip ahead in the video.');
      return;
    }
    el.currentTime = time;
    lastPlayTimeRef.current = time;
    setCurrentTime(time);
  }

  function jumpToChapter(chapterId: string, timeSeconds: number) {
    const el = videoRef.current;
    if (!completed && timeSeconds > maxWatchedRef.current + 0.5) {
      flashSkipWarning('This chapter is locked. Watch the video up to this point first.');
      return;
    }
    onPlayClick();
    setActiveChapterId(chapterId);
    if (el) {
      const target = Math.min(timeSeconds, el.duration || timeSeconds);
      el.currentTime = target;
      lastPlayTimeRef.current = target;
      el.play().catch(() => {});
    }
  }

  const watchedPct = completed ? 100 : computeWatchPercent(maxWatched, duration);
  const currentPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const maxWatchedPct = completed ? 100 : duration > 0 ? Math.min(100, (maxWatched / duration) * 100) : 0;
  const activeChapter =
    chapters.find((c) => c.id === activeChapterId) ?? chapters[0];

  return (
    <div className="animate-cq-fade-up space-y-8">
      {/* Main Video + Chapter Sidebar */}
      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <div className="cq-panel flex flex-col justify-between rounded-2xl p-4 sm:p-5 lg:col-span-8">
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-amber-300">
                Level {levelNumber} · {lessonTitle}
              </span>
              <span className="font-mono tabular-nums text-slate-300">
                Watched:{' '}
                <strong className={completed ? 'text-emerald-300' : 'text-amber-300'}>
                  {watchedPct}%
                </strong>
                <span className="mx-1.5 text-slate-600">·</span>
                {formatTimeMmSs(currentTime)} / {formatTimeMmSs(duration)}
              </span>
            </div>

            {/* Custom No-Skip Video Player */}
            <div
              ref={playerShellRef}
              className="group relative overflow-hidden rounded-xl border border-slate-400/20 bg-[#050914]"
            >
              <video
                ref={videoRef}
                src={videoSrc}
                preload="metadata"
                playsInline
                controlsList="nodownload noplaybackrate"
                disablePictureInPicture
                onLoadedMetadata={handleLoadedMetadata}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onSeeking={handleSeeking}
                onRateChange={enforcePlaybackRate}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
                onClick={togglePlay}
                className="aspect-video w-full cursor-pointer bg-[#050914]"
              >
                Your browser does not support HTML5 video.
              </video>

              {/* Center Play Overlay when Paused */}
              {!isPlaying && (
                <button
                  type="button"
                  aria-label="Play lesson video"
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/25 transition-opacity hover:bg-black/35 focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-amber-300/60 bg-amber-500 text-slate-950 shadow-2xl transition-transform hover:scale-105">
                    <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
                  </span>
                </button>
              )}

              {/* Anti-Skip Warning Banner */}
              {skipWarning && (
                <div
                  role="alert"
                  className="animate-cq-pop pointer-events-none absolute left-4 right-4 top-4 flex items-center gap-2 rounded-lg border border-amber-400/60 bg-[#0B1020]/95 px-3.5 py-2.5 text-xs font-medium text-amber-200 shadow-lg"
                >
                  <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <span>{skipWarning}</span>
                </div>
              )}

              {/* Custom Bottom Control Bar (no forward skip allowed) */}
              <div className="bg-gradient-to-t from-black/95 via-black/80 to-black/40 px-4 pb-3 pt-2.5">
                {/* Interactive Progress Track: Amber = watched, Hatched = locked ahead */}
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Video progress (rewatch allowed, forward skip locked)"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(currentTime)}
                  onClick={handleSeekBarClick}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      handleRewind10();
                    } else if (e.key === 'ArrowRight' && !completed) {
                      e.preventDefault();
                      flashSkipWarning('Forward arrow skipping is disabled. Watch the full lesson.');
                    }
                  }}
                  className="cq-locked-track relative mb-2.5 h-2.5 w-full cursor-pointer overflow-hidden rounded-full border border-slate-500/25 focus-visible:outline-2 focus-visible:outline-amber-400"
                >
                  {/* Max watched unlocked range */}
                  <div
                    className="h-full rounded-full bg-amber-400/35 transition-all duration-150"
                    style={{ width: `${maxWatchedPct}%` }}
                  />
                  {/* Current playback fill */}
                  <div
                    className={`absolute inset-y-0 left-0 rounded-full transition-all duration-150 ${
                      completed ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                    style={{ width: `${currentPct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      onClick={togglePlay}
                      className="flex h-8 w-8 items-center justify-center rounded-md bg-amber-500/15 text-amber-300 transition-colors hover:bg-amber-500 hover:text-slate-950"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      aria-label="Rewind 10 seconds"
                      onClick={handleRewind10}
                      className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="font-mono tabular-nums">10s</span>
                    </button>

                    <span className="font-mono text-xs tabular-nums text-slate-300">
                      {formatTimeMmSs(currentTime)}{' '}
                      <span className="text-slate-500">/ {formatTimeMmSs(duration)}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {!completed && (
                      <span className="hidden items-center gap-1 text-[11px] font-medium text-slate-400 sm:inline-flex">
                        <Lock className="h-3 w-3 text-amber-300" aria-hidden="true" />
                        Skip locked · 1x
                      </span>
                    )}
                    <button
                      type="button"
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      onClick={handleToggleMute}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      {isMuted ? (
                        <VolumeX className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Volume2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Toggle fullscreen"
                      onClick={handleFullscreen}
                      className="flex h-8 w-8 items-center justify-center rounded-md text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Caption + Strict Unlock CTA */}
          <div className="mt-4 flex flex-col gap-3 border-t border-slate-400/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-sky-300">
                Now playing · {activeChapter.eraTag}
              </p>
              <h2 className="font-display mt-0.5 truncate text-lg font-bold text-white">
                {activeChapter.label}
              </h2>
              <p className="mt-0.5 line-clamp-2 text-sm leading-relaxed text-slate-300">
                {activeChapter.summary}
              </p>
            </div>

            <div className="shrink-0">
              {completed ? (
                <button
                  type="button"
                  onClick={onNextStage}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Next: Knowledge Check</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-label={`Watch full video to unlock next stage (${watchedPct}% watched)`}
                  className="inline-flex cursor-not-allowed items-center gap-2 whitespace-nowrap rounded-lg border border-slate-500/25 bg-slate-800/70 px-4 py-2.5 text-xs font-semibold text-slate-400 sm:text-sm"
                >
                  <Lock className="h-4 w-4 text-amber-300/80" aria-hidden="true" />
                  <span className="tabular-nums">Watch Full Video ({watchedPct}%)</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Chapters Jump List (Future Chapters Locked) */}
        <aside
          aria-label="Lesson chapters"
          className="cq-panel flex flex-col rounded-2xl p-4 lg:col-span-4"
        >
          <div className="mb-3 flex items-center justify-between border-b border-slate-400/12 pb-3">
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Video Chapters
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {completed
                  ? 'All chapters unlocked'
                  : 'You can rewind to watched chapters'}
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-amber-300">
              {watchedPct}%
            </span>
          </div>

          <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                completed ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
              style={{ width: `${watchedPct}%` }}
            />
          </div>

          <div className="max-h-[410px] space-y-1.5 overflow-y-auto pr-1">
            {chapters.map((chapter) => {
              const active = chapter.id === activeChapterId;
              const unlocked = completed || chapter.timeSeconds <= maxWatched + 0.5;
              const reached = completed || chapter.timeSeconds + 4 <= maxWatched;

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => jumpToChapter(chapter.id, chapter.timeSeconds)}
                  aria-disabled={!unlocked}
                  className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-amber-400 ${
                    active
                      ? 'border-amber-400/40 bg-amber-500/15 text-amber-100'
                      : unlocked
                        ? 'border-transparent text-slate-200 hover:bg-slate-800/75 hover:text-white'
                        : 'cursor-not-allowed border-transparent bg-slate-900/40 text-slate-500 opacity-75'
                  }`}
                >
                  {reached && !active ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-label="Watched"
                    />
                  ) : unlocked ? (
                    <PlayCircle
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        active ? 'text-amber-300' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-600"
                      aria-label="Locked until watched"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold">
                        {chapter.label}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-slate-400">
                        {formatTimeMmSs(chapter.timeSeconds)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {chapter.eraTag}
                      {!unlocked && ' · Locked'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Key Notes Grid */}
      <section aria-labelledby="key-notes-heading">
        <h3 id="key-notes-heading" className="font-display text-lg font-bold text-white">
          Quick Study Notes
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {keyNotes.map((note) => (
            <div
              key={note.id}
              className="cq-panel rounded-xl p-4 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <p className="font-mono text-xs tabular-nums text-amber-300">
                {note.yearOrTag}
              </p>
              <h4 className="font-display mt-1.5 text-sm font-bold text-white">
                {note.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {note.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
