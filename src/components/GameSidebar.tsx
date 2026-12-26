import {
  Dumbbell,
  Home,
  MapPin,
  Settings,
  Trophy,
  User,
} from 'lucide-react';
import type { AppView } from '../types/quest';

interface GameSidebarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
}

const NAV_ITEMS: {
  id: Exclude<
    AppView,
    'level1' | 'level2' | 'level3' | 'level4' | 'level5' | 'level6' | 'level7' | 'special-atm'
  >;
  label: string;
  icon: typeof Home;
  iconColor: string;
}[] = [
  { id: 'hub', label: 'Home', icon: Home, iconColor: 'text-amber-300' },
  { id: 'map', label: 'Level Map', icon: MapPin, iconColor: 'text-sky-400' },
  { id: 'practice', label: 'Practice Arena', icon: Dumbbell, iconColor: 'text-blue-400' },
  { id: 'achievements', label: 'Achievements', icon: Trophy, iconColor: 'text-amber-400' },
  { id: 'profile', label: 'Profile', icon: User, iconColor: 'text-sky-300' },
  { id: 'settings', label: 'Settings', icon: Settings, iconColor: 'text-indigo-300' },
];

export function GameSidebar({ activeView, onSelectView }: GameSidebarProps) {
  const effectiveActive: AppView =
    activeView === 'level1' ||
    activeView === 'level2' ||
    activeView === 'level3' ||
    activeView === 'level4' ||
    activeView === 'level5' ||
    activeView === 'level6' ||
    activeView === 'level7' ||
    activeView === 'special-atm'
      ? 'map'
      : activeView;

  return (
    <>
      {/* Desktop Left Game Navigation Sidebar */}
      <aside
        aria-label="Game sections"
        className="hidden w-56 shrink-0 lg:block xl:w-60"
      >
        <nav className="sticky top-20 flex flex-col gap-2.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = effectiveActive === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                  isActive
                    ? 'border-amber-200/80 bg-gradient-to-b from-amber-400 to-amber-500 text-slate-950 shadow-[0_8px_22px_-6px_rgba(245,158,11,0.65)]'
                    : 'border-indigo-300/20 bg-gradient-to-b from-[#172852]/95 to-[#101C3A]/95 text-slate-100 shadow-[0_4px_14px_-8px_rgba(0,0,0,0.75)] hover:border-sky-400/50 hover:from-[#1D3264] hover:to-[#132248]'
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${
                    isActive ? 'text-slate-950' : item.iconColor
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile / Tablet Compact Section Bar */}
      <nav
        aria-label="Game sections"
        className="cq-no-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = effectiveActive === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? 'border-amber-200/80 bg-amber-400 text-slate-950 shadow-md shadow-amber-500/30'
                  : 'border-indigo-300/20 bg-[#132042] text-slate-200 hover:border-sky-400/40'
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${isActive ? 'text-slate-950' : item.iconColor}`}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
