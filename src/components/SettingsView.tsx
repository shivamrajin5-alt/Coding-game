import { useState } from 'react';
import { RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';

interface SettingsViewProps {
  muted: boolean;
  onToggleMute: () => void;
  onOpenAi: () => void;
  onResetProgress: () => void;
}

export function SettingsView({
  muted,
  onToggleMute,
  onOpenAi,
  onResetProgress,
}: SettingsViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <section aria-labelledby="settings-heading" className="animate-cq-fade-up space-y-6">
      <div className="border-b border-slate-400/15 pb-5">
        <p className="text-xs font-medium text-sky-300">Preferences & Controls</p>
        <h1 id="settings-heading" className="font-display mt-1.5 text-3xl font-bold text-white">
          Settings
        </h1>
      </div>

      <div className="space-y-4">
        {/* Sound Effects Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
              {muted ? (
                <VolumeX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                Sound Effects
              </h2>
              <p className="text-sm text-slate-400">
                Play subtle arcade chimes for button clicks, quiz answers, and victories.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              muted
                ? 'border border-slate-400/30 bg-slate-800 text-slate-200 hover:bg-slate-700'
                : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
            }`}
          >
            {muted ? 'Muted (Turn On)' : 'On (Mute)'}
          </button>
        </div>

        {/* AI Mentor Shortcut */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-indigo-300/20 bg-[#121E3D] p-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/15 text-amber-300">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                Ritchie AI Mentor
              </h2>
              <p className="text-sm text-slate-400">
                Open the English C programming mentor drawer whenever you need help.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenAi}
            className="rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-400"
          >
            Open Mentor
          </button>
        </div>

        {/* Reset Local Progress */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-rose-400/25 bg-[#121A30] p-5">
          <div>
            <h2 className="font-display text-base font-semibold text-white">
              Reset Local Progress
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Erase saved XP, unlocked badges, video watch progress, and quiz scores to start over.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-400"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-slate-400/25 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
