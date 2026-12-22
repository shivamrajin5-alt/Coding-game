import { Coins, Sparkles, Star } from 'lucide-react';
import { getPlayerCoins } from '../game/questLogic';
import type { PlayerProgress } from '../types/quest';

interface TopNavProps {
  progress: PlayerProgress;
  onGoHome: () => void;
  onOpenAi: () => void;
}

export function TopNav({ progress, onGoHome, onOpenAi }: TopNavProps) {
  const coins = getPlayerCoins(progress);

  return (
    <header className="sticky top-0 z-30 border-b border-indigo-300/15 bg-[#070C18]/92 backdrop-blur-md shadow-[0_6px_24px_-18px_rgba(245,158,11,0.35)]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display flex shrink-0 items-center gap-2.5 whitespace-nowrap text-lg font-bold tracking-tight text-slate-50 transition-colors hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M12 2L20.5 6.9V17.1L12 22L3.5 17.1V6.9L12 2Z"
              fill="#152852"
              stroke="#38BDF8"
              strokeWidth="1.75"
            />
            <path
              d="M15.2 9.4C14.4 8.5 13.3 8 12 8C9.8 8 8 9.8 8 12C8 14.2 9.8 16 12 16C13.3 16 14.4 15.5 15.2 14.6"
              stroke="#FBBF24"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span>C QUEST</span>
        </button>

        {/* Right: Compact Game Currency Readouts + Ask AI */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <div className="hidden items-center gap-1.5 rounded-xl border border-indigo-300/20 bg-[#111E3D] px-3 py-1.5 text-xs font-semibold text-slate-100 sm:inline-flex">
            <Star className="h-3.5 w-3.5 fill-violet-400 text-violet-400" aria-hidden="true" />
            <span className="font-mono tabular-nums">{progress.xp} XP</span>
          </div>

          <div className="hidden items-center gap-1.5 rounded-xl border border-amber-400/25 bg-[#19223A] px-3 py-1.5 text-xs font-semibold text-amber-200 sm:inline-flex">
            <Coins className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
            <span className="font-mono tabular-nums">{coins}</span>
          </div>

          <button
            type="button"
            onClick={onOpenAi}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:px-4 sm:text-sm"
          >
            <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Ask AI</span>
          </button>
        </div>
      </div>
    </header>
  );
}
