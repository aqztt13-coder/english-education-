import React from 'react';
import { Award, BookOpen, Compass, Home, ShieldCheck } from 'lucide-react';
import type { NavTab } from '../utils/learningState';
import { playTapSound } from '../utils/audio';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  soundEnabled: boolean;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" aria-hidden="true" /> },
  { id: 'lessons', label: 'Lessons', icon: <Compass className="w-5 h-5" aria-hidden="true" /> },
  { id: 'stories', label: 'Stories', icon: <BookOpen className="w-5 h-5" aria-hidden="true" /> },
  { id: 'rewards', label: 'Stickers', icon: <Award className="w-5 h-5" aria-hidden="true" /> },
  { id: 'parent', label: 'Parent', icon: <ShieldCheck className="w-5 h-5" aria-hidden="true" /> },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  soundEnabled,
}) => {
  return (
    <nav
      aria-label="Primary Navigation"
      className="sticky bottom-0 md:static z-30 mt-auto md:mt-2 md:mb-6 w-full flex justify-center pointer-events-none"
    >
      <div className="pointer-events-auto pb-safe w-full max-w-md md:max-w-xl bg-white/95 backdrop-blur-md border-t md:border border-[#C0C9BF]/60 md:rounded-full px-2 py-1.5 shadow-md">
        <ul className="grid grid-cols-5 items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  data-testid={`nav-tab-${item.id}`}
                  onClick={() => {
                    playTapSound(soundEnabled);
                    onSelectTab(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`no-select-touch w-full min-h-[48px] flex flex-col items-center justify-center gap-0.5 py-1 rounded-2xl md:rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#E1F2E7] text-[#286743]'
                      : 'text-[#404942] hover:text-[#286743] hover:bg-[#F5F3F0]'
                  }`}
                >
                  {item.icon}
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};
