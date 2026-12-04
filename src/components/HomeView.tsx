import React from 'react';
import {
  ArrowRight,
  BookHeart,
  BookOpen,
  Calculator,
  Check,
  Flame,
  Hash,
  Pencil,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { REWARD_BADGES } from '../data/curriculum';
import { CURRICULUM_MODULES, type Exercise, type ModuleId } from '../data/lessonsData';
import { MINI_STORIES } from '../data/storiesData';
import {
  computeCurriculumStats,
  computeDailyGoalProgress,
  type LearningState,
} from '../utils/learningState';
import { BearAndBunnyHero, CuteLionMascot, MascotAvatar } from './Mascots';
import { playTapSound } from '../utils/audio';

interface HomeViewProps {
  state: LearningState;
  exercises: Exercise[];
  onStartModule: (moduleId: ModuleId) => void;
  onContinuePath: () => void;
  onStartQuickQuiz: () => void;
  onOpenStories: () => void;
  onToggleSound: () => void;
  onOpenParent: () => void;
}

const MODULE_ICONS: Record<ModuleId, React.ReactNode> = {
  vocabulary: <BookOpen className="w-7 h-7" aria-hidden="true" />,
  tracing: <Pencil className="w-7 h-7" aria-hidden="true" />,
  cases: <Sparkles className="w-7 h-7" aria-hidden="true" />,
  math: <Hash className="w-7 h-7" aria-hidden="true" />,
};

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  exercises,
  onStartModule,
  onContinuePath,
  onStartQuickQuiz,
  onOpenStories,
  onToggleSound,
  onOpenParent,
}) => {
  const goal = computeDailyGoalProgress(state.todayMinutes, state.dailyGoalMinutes);
  const ringCircumference = 2 * Math.PI * 32;
  const strokeDashoffset = ringCircumference * (1 - goal.ratio);

  const curriculumStats = computeCurriculumStats(exercises, state.completedExerciseIds);
  const nextExercise =
    exercises.find((ex) => !state.completedExerciseIds.includes(ex.id)) ?? exercises[0];

  const equippedBadge = REWARD_BADGES.find((b) => b.id === state.equippedBadgeId);
  const allStoriesComplete =
    MINI_STORIES.length > 0 && state.completedStoryIds.length >= MINI_STORIES.length;

  return (
    <div className="flex flex-col gap-6 pb-6">
      {/* Top Kid Header */}
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              <MascotAvatar
                type={equippedBadge ? equippedBadge.mascot : 'emma'}
                className="w-13 h-13 rounded-full border-2 border-[#286743]/30 shadow-sm"
              />
            </div>
            <div className="min-w-0">
              <h1 className="font-[family-name:var(--font-headline)] text-3xl text-[#1B1C1A] leading-tight truncate">
                Hello, {state.childName}!
              </h1>
              <p className="text-sm text-[#404942]">Ready to learn something fun?</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={state.soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="w-11 h-11 rounded-full bg-white border border-[#C0C9BF] text-[#404942] flex items-center justify-center shadow-sm hover:bg-[#F5F3F0] active:scale-95 transition-transform cursor-pointer"
            >
              {state.soundEnabled ? (
                <Volume2 className="w-5 h-5 text-[#286743]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 text-[#707971]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                playTapSound(state.soundEnabled);
                onOpenParent();
              }}
              aria-label="Open Parent Dashboard"
              className="min-h-[44px] px-3 py-1.5 rounded-full bg-white border border-[#C0C9BF] text-[#1B1C1A] text-xs font-medium inline-flex items-center gap-1.5 shadow-sm hover:bg-[#F5F3F0] active:scale-95 transition-transform cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#286743]" aria-hidden="true" />
              <span className="whitespace-nowrap">Parent</span>
            </button>
          </div>
        </div>

        {/* Gamification Counters Row */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="status"
            aria-label={`Stars earned: ${state.stars}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF4CC] text-[#4A3500] font-[family-name:var(--font-mono)] text-sm font-bold tabular-nums shadow-sm"
          >
            <Star className="w-4 h-4 fill-[#F7C948] text-[#4A3500]" aria-hidden="true" />
            <span data-testid="home-star-count">{state.stars}</span>
          </div>

          <div
            role="status"
            aria-label={`Learning streak: ${state.streakDays} Days`}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFE8E1] text-[#994530] text-sm font-medium shadow-sm"
          >
            <Flame className="w-4 h-4 fill-[#FE947A] text-[#994530]" aria-hidden="true" />
            <span className="tabular-nums">{state.streakDays} Days</span>
          </div>

          {equippedBadge && (
            <span className="text-xs text-[#404942] ml-auto">
              Companion: <strong className="text-[#286743]">{equippedBadge.name}</strong>
            </span>
          )}
        </div>
      </header>

      {/* Hero Banner & Daily Goal / Quick Quiz Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {/* Hero Card: Forest Friends */}
        <article className="md:col-span-2 rounded-3xl bg-[#E1F2E7] p-4 sm:p-5 border border-[#286743]/15 shadow-sm flex flex-col justify-between gap-4">
          <div className="rounded-2xl overflow-hidden bg-white shadow-sm">
            <BearAndBunnyHero className="w-full h-auto block" />
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A] leading-tight">
                Forest Friends
              </h2>
              <p className="text-sm text-[#404942]">
                Exercise {nextExercise.number} of {exercises.length}: {nextExercise.title}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playTapSound(state.soundEnabled);
                onContinuePath();
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-[#286743] text-white text-sm font-medium shadow-sm hover:bg-[#215738] active:scale-95 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Continue Learning</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>

        {/* Daily Goal & Quick Quiz Mode stacked on right */}
        <section
          aria-label="Daily Goal and Quick Quiz Mode"
          className="grid grid-cols-2 md:grid-cols-1 gap-3 items-stretch"
        >
          {/* Daily Goal Ring Card */}
          <article className="rounded-3xl bg-white p-4 border border-[#C0C9BF]/50 shadow-sm flex flex-col items-center justify-between text-center gap-2">
            <span className="text-sm font-medium text-[#1B1C1A]">Daily Goal</span>
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80" aria-hidden="true">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  fill="none"
                  stroke="#E1F2E7"
                  strokeWidth="8"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  fill="none"
                  stroke="#286743"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  data-testid="home-daily-goal-text"
                  className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#1B1C1A] tabular-nums"
                >
                  {state.todayMinutes}/{state.dailyGoalMinutes}
                </span>
                <span className="text-[11px] text-[#404942]">mins</span>
              </div>
            </div>
            <span className="text-xs font-medium text-[#286743]">
              {goal.reached ? 'Goal reached!' : 'Almost there!'}
            </span>
          </article>

          {/* Quick Quiz Mode Card */}
          <button
            type="button"
            onClick={() => {
              playTapSound(state.soundEnabled);
              onStartQuickQuiz();
            }}
            aria-label="Quick Quiz Mode: shuffle random exercises"
            className="rounded-3xl bg-[#FFF4CC] p-4 border border-[#F7C948]/50 shadow-sm flex flex-col items-center justify-between text-center gap-2 hover:-translate-y-0.5 active:scale-95 transition-transform cursor-pointer"
          >
            <span className="text-sm font-medium text-[#4A3500]">Quiz Time!</span>
            <CuteLionMascot className="w-16 h-16 shrink-0" />
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#994530] text-white text-xs font-medium whitespace-nowrap">
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Quick Quiz Mode</span>
            </span>
          </button>
        </section>
      </div>

      {/* Let's Explore: 4 Core Modules + Interactive Stories Card */}
      <section aria-labelledby="explore-heading" className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2
            id="explore-heading"
            className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A]"
          >
            Let&apos;s Explore
          </h2>
          <span
            data-testid="home-curriculum-count"
            className="text-xs font-[family-name:var(--font-mono)] font-bold text-[#286743] tabular-nums"
          >
            {curriculumStats.completedCount} / {exercises.length} Exercises
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 items-stretch">
          {CURRICULUM_MODULES.map((mod) => {
            const modStats = curriculumStats.byModule[mod.id];
            const isModuleComplete =
              modStats.total > 0 && modStats.completed === modStats.total;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  playTapSound(state.soundEnabled);
                  onStartModule(mod.id);
                }}
                className={`relative min-h-[132px] rounded-3xl ${mod.bgClass} p-4 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:-translate-y-0.5 active:scale-95 transition-transform cursor-pointer`}
              >
                {isModuleComplete && (
                  <span
                    aria-label={`${mod.title} completed`}
                    className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#F7C948] border-2 border-white text-[#4A3500] flex items-center justify-center shadow-sm"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                )}
                <span
                  className={`w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm ${mod.accentClass}`}
                >
                  {MODULE_ICONS[mod.id]}
                </span>
                <span className="text-sm font-medium text-[#1B1C1A] leading-snug">
                  {mod.title}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#404942] tabular-nums">
                  {modStats.completed} / {modStats.total} done
                </span>
              </button>
            );
          })}
        </div>

        {/* Activated Interactive Stories Card */}
        <button
          type="button"
          data-testid="home-stories-card"
          onClick={() => {
            playTapSound(state.soundEnabled);
            onOpenStories();
          }}
          className="relative rounded-3xl bg-[#F0EBFA] border border-[#00628D]/15 p-4 flex items-center justify-between gap-3 shadow-sm hover:-translate-y-0.5 active:scale-95 transition-transform text-left cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-12 h-12 rounded-full bg-white text-[#994530] flex items-center justify-center shadow-sm shrink-0">
              <BookHeart className="w-6 h-6" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-[family-name:var(--font-headline)] text-xl text-[#1B1C1A]">
                  Stories
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white text-[#994530] font-[family-name:var(--font-mono)] text-[11px] font-bold tabular-nums">
                  {state.completedStoryIds.length} / {MINI_STORIES.length} read
                </span>
              </div>
              <div className="text-xs text-[#404942] truncate">
                Read {MINI_STORIES.length} illustrated mini-stories with Read-to-Me karaoke! (+15 ★ each)
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {allStoriesComplete && (
              <span
                aria-label="All stories completed"
                className="w-6 h-6 rounded-full bg-[#F7C948] border-2 border-white text-[#4A3500] flex items-center justify-center shadow-sm"
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
              </span>
            )}
            <span className="w-10 h-10 rounded-full bg-[#286743] text-white flex items-center justify-center shadow-sm">
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
        </button>

        {/* Subject Progress Summary */}
        <div className="rounded-3xl bg-[#E2F2FD] p-4 flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="w-11 h-11 rounded-full bg-white text-[#00628D] flex items-center justify-center shadow-sm shrink-0">
              <Calculator className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <div className="text-sm font-medium text-[#1B1C1A]">
                Subject Progress: English {state.englishProgress}% · Math {state.mathProgress}%
              </div>
              <div className="text-xs text-[#404942]">
                Complete exercises &amp; mini-stories to earn stars for your Sticker Album
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
