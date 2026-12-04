import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  RotateCcw,
  Shuffle,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CURRICULUM_MODULES,
  filterExercisesByDifficulty,
  type DifficultyFilter,
  type Exercise,
  type ModuleId,
} from '../data/lessonsData';
import { didCompleteModule } from '../utils/learningState';
import { MatchingGame } from './MatchingGame';
import { LetterTracing } from './LetterTracing';
import { MathCountingGame } from './MathCountingGame';
import { ConfettiBurst } from './ConfettiBurst';
import { CelebratingFox, CuteLionMascot } from './Mascots';
import {
  playModuleCelebrationFanfare,
  playTapSound,
  speakText,
} from '../utils/audio';

interface LessonsViewProps {
  exercises: Exercise[];
  stars: number;
  completedExerciseIds: string[];
  activeExerciseId: string;
  difficultyFilter: DifficultyFilter;
  quickQuizQueue: string[] | null;
  quickQuizIndex: number;
  onChangeDifficultyFilter: (filter: DifficultyFilter) => void;
  onSelectExercise: (exerciseId: string) => void;
  onSelectModule: (moduleId: ModuleId) => void;
  onStartQuickQuiz: () => void;
  onExitQuickQuiz: () => void;
  onAdvanceQuickQuiz: () => void;
  onToggleSound: () => void;
  onBackHome: () => void;
  onCompleteExercise: (exercise: Exercise) => void;
  soundEnabled: boolean;
}

const DIFFICULTY_PILLS: { id: DifficultyFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'easy', label: 'Easy (4–5 yrs)' },
  { id: 'medium', label: 'Medium (6–8 yrs)' },
];

function getExerciseSpeechPrompt(exercise: Exercise): string {
  if (exercise.type === 'tracing' && exercise.tracingData) {
    return `${exercise.title}. ${exercise.tracingData.speechText}`;
  }
  if (exercise.type === 'math' && exercise.mathData) {
    return exercise.mathData.speechPrompt;
  }
  return exercise.title;
}

export const LessonsView: React.FC<LessonsViewProps> = ({
  exercises,
  stars,
  completedExerciseIds,
  activeExerciseId,
  difficultyFilter,
  quickQuizQueue,
  quickQuizIndex,
  onChangeDifficultyFilter,
  onSelectExercise,
  onSelectModule,
  onStartQuickQuiz,
  onExitQuickQuiz,
  onAdvanceQuickQuiz,
  onToggleSound,
  onBackHome,
  onCompleteExercise,
  soundEnabled,
}) => {
  const [resetSignal, setResetSignal] = useState(0);
  const [justCompletedTitle, setJustCompletedTitle] = useState<string | null>(null);
  const [completedModuleTitle, setCompletedModuleTitle] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFullConfetti, setShowFullConfetti] = useState(false);

  const filteredExercises = filterExercisesByDifficulty(exercises, difficultyFilter);
  const activePool = filteredExercises.length > 0 ? filteredExercises : exercises;

  const isQuickQuiz = Boolean(quickQuizQueue && quickQuizQueue.length > 0);
  const effectiveExerciseId = isQuickQuiz
    ? quickQuizQueue![quickQuizIndex % quickQuizQueue!.length]
    : activeExerciseId;

  const currentExercise =
    activePool.find((ex) => ex.id === effectiveExerciseId) ??
    exercises.find((ex) => ex.id === effectiveExerciseId) ??
    activePool[0];
  const moduleExercises = activePool.filter(
    (ex) => ex.moduleId === currentExercise.moduleId
  );
  const isAlreadyCompleted = completedExerciseIds.includes(currentExercise.id);

  const handleExerciseComplete = (exercise: Exercise) => {
    const nextCompleted = completedExerciseIds.includes(exercise.id)
      ? completedExerciseIds
      : [...completedExerciseIds, exercise.id];
    const modExercisesAll = exercises.filter((ex) => ex.moduleId === exercise.moduleId);
    const finishedModuleNow = didCompleteModule(
      completedExerciseIds,
      nextCompleted,
      modExercisesAll
    );

    setJustCompletedTitle(exercise.title);
    setShowConfetti(true);
    onCompleteExercise(exercise);

    if (finishedModuleNow) {
      setCompletedModuleTitle(exercise.moduleTitle);
      setShowFullConfetti(true);
      playModuleCelebrationFanfare(soundEnabled);
      speakText(
        `Amazing! You finished the entire ${exercise.moduleTitle} module!`,
        soundEnabled,
        0.85
      );
      setTimeout(() => setShowFullConfetti(false), 2400);
    }

    setTimeout(() => setShowConfetti(false), 1600);
  };

  const handleReset = () => {
    playTapSound(soundEnabled);
    setJustCompletedTitle(null);
    setCompletedModuleTitle(null);
    setResetSignal((s) => s + 1);
  };

  const handleNext = () => {
    playTapSound(soundEnabled);
    setJustCompletedTitle(null);
    setCompletedModuleTitle(null);
    setResetSignal((s) => s + 1);

    if (isQuickQuiz && quickQuizQueue) {
      const nextIdx = (quickQuizIndex + 1) % quickQuizQueue.length;
      const nextEx = exercises.find((ex) => ex.id === quickQuizQueue[nextIdx]);
      onAdvanceQuickQuiz();
      if (nextEx) {
        speakText(getExerciseSpeechPrompt(nextEx), soundEnabled, 0.85);
      }
      return;
    }

    const currentIdx = activePool.findIndex((ex) => ex.id === currentExercise.id);
    const nextEx = activePool[(currentIdx + 1) % activePool.length];
    onSelectExercise(nextEx.id);
    speakText(getExerciseSpeechPrompt(nextEx), soundEnabled, 0.85);
  };

  const handleChooseModule = (moduleId: ModuleId) => {
    playTapSound(soundEnabled);
    setJustCompletedTitle(null);
    setCompletedModuleTitle(null);
    setResetSignal((s) => s + 1);
    onSelectModule(moduleId);
    const firstInModule = activePool.find((ex) => ex.moduleId === moduleId);
    if (firstInModule) {
      speakText(getExerciseSpeechPrompt(firstInModule), soundEnabled, 0.85);
    }
  };

  const handleChooseExercise = (exerciseId: string) => {
    playTapSound(soundEnabled);
    setJustCompletedTitle(null);
    setCompletedModuleTitle(null);
    setResetSignal((s) => s + 1);
    onSelectExercise(exerciseId);
    const target = exercises.find((ex) => ex.id === exerciseId);
    if (target) {
      speakText(getExerciseSpeechPrompt(target), soundEnabled, 0.85);
    }
  };

  const totalExercises = exercises.length;
  const visibleCompletedCount = activePool.filter((ex) =>
    completedExerciseIds.includes(ex.id)
  ).length;

  return (
    <div className="relative flex flex-col gap-4 pb-6">
      <ConfettiBurst active={showConfetti} />
      <ConfettiBurst active={showFullConfetti} fullScreen />

      {/* Top Lesson Header */}
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              playTapSound(soundEnabled);
              onBackHome();
            }}
            aria-label="Back to Home"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white text-[#1B1C1A] border border-[#C0C9BF] shadow-sm hover:bg-[#F5F3F0] active:scale-95 transition-transform shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <div className="flex-1 flex flex-col items-center gap-1 px-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <span
                data-testid="exercise-progress-label"
                className="text-xs text-[#1B1C1A] font-[family-name:var(--font-mono)] font-bold tabular-nums"
              >
                {isQuickQuiz
                  ? `Quiz ${(quickQuizIndex % quickQuizQueue!.length) + 1} of ${
                      quickQuizQueue!.length
                    } · Ex ${currentExercise.number}`
                  : `Exercise ${currentExercise.number} of ${totalExercises}`}
              </span>
              {isAlreadyCompleted && (
                <span
                  data-testid="current-exercise-badge"
                  title="Completed"
                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#F7C948] text-[#4A3500] text-[10px] font-bold"
                >
                  <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                  <span>Done</span>
                </span>
              )}
            </div>

            {/* Dynamic Exercise Segmented Progress Bar */}
            <div
              className={`w-full max-w-xs flex items-center ${
                activePool.length > 20 ? 'gap-px' : 'gap-0.5'
              }`}
              role="progressbar"
              aria-valuenow={visibleCompletedCount}
              aria-valuemin={0}
              aria-valuemax={activePool.length}
              aria-label={`Completed ${visibleCompletedCount} of ${activePool.length} exercises`}
            >
              {activePool.map((ex) => {
                const done = completedExerciseIds.includes(ex.id);
                const isCurrent = ex.id === currentExercise.id;
                return (
                  <span
                    key={ex.id}
                    className={`flex-1 rounded-full transition-colors ${
                      isCurrent
                        ? 'h-2.5 bg-[#994530]'
                        : done
                        ? 'h-1.5 bg-[#F7C948]'
                        : 'h-1.5 bg-[#EAE8E5]'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleSound}
              data-testid="lessons-sound-toggle"
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              className="w-11 h-11 rounded-full bg-white border border-[#C0C9BF] text-[#404942] flex items-center justify-center shadow-sm hover:bg-[#F5F3F0] active:scale-95 transition-transform cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5 text-[#286743]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-5 h-5 text-[#707971]" aria-hidden="true" />
              )}
            </button>

            <div
              role="status"
              aria-label={`Star balance ${stars}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF4CC] text-[#4A3500] font-[family-name:var(--font-mono)] text-sm font-bold tabular-nums shadow-sm"
            >
              <Star className="w-4 h-4 fill-[#F7C948] text-[#4A3500]" aria-hidden="true" />
              <span data-testid="lessons-star-count">{stars}</span>
            </div>
          </div>
        </div>

        {/* Difficulty Filter Pills */}
        {!isQuickQuiz && (
          <div
            role="group"
            aria-label="Filter lessons by age difficulty"
            className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-white border border-[#C0C9BF]/60 shadow-xs"
          >
            {DIFFICULTY_PILLS.map((pill) => {
              const active = difficultyFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  data-testid={`difficulty-filter-${pill.id}`}
                  aria-pressed={active}
                  onClick={() => {
                    playTapSound(soundEnabled);
                    setJustCompletedTitle(null);
                    setCompletedModuleTitle(null);
                    onChangeDifficultyFilter(pill.id);
                  }}
                  className={`no-select-touch min-h-[38px] px-2 py-1 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#286743] text-white shadow-sm'
                      : 'text-[#404942] hover:bg-[#F5F3F0]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Quick Quiz Mode Banner or 4-Module Switcher */}
        {isQuickQuiz ? (
          <div
            data-testid="quick-quiz-banner"
            className="rounded-2xl bg-[#FFF4CC] border border-[#F7C948] px-3.5 py-2.5 flex items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-8 h-8 rounded-full bg-[#994530] text-white flex items-center justify-center shrink-0">
                <Shuffle className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#4A3500] truncate">
                  Quick Quiz Mode (Shuffled {quickQuizQueue?.length ?? activePool.length})
                </div>
                <div className="text-[11px] text-[#404942] truncate">
                  Module {CURRICULUM_MODULES.find((m) => m.id === currentExercise.moduleId)?.number}:{' '}
                  {currentExercise.moduleTitle}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                playTapSound(soundEnabled);
                onExitQuickQuiz();
              }}
              className="min-h-[36px] px-3 py-1 rounded-full bg-white border border-[#C0C9BF] text-xs font-medium text-[#1B1C1A] inline-flex items-center gap-1 shrink-0 hover:bg-[#F5F3F0] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Exit Quiz</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {/* 4 Core Module Tabs */}
            <div
              role="tablist"
              aria-label="Curriculum modules"
              className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-[#F5F3F0] border border-[#C0C9BF]/50"
            >
              {CURRICULUM_MODULES.map((mod) => {
                const active = currentExercise.moduleId === mod.id;
                const modItems = exercises.filter((e) => e.moduleId === mod.id);
                const doneCount = modItems.filter((e) =>
                  completedExerciseIds.includes(e.id)
                ).length;
                const modComplete = modItems.length > 0 && doneCount === modItems.length;

                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleChooseModule(mod.id)}
                    className={`no-select-touch min-h-[42px] px-1 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium whitespace-nowrap text-center flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#286743] text-white shadow-sm'
                        : 'text-[#404942] hover:text-[#1B1C1A]'
                    }`}
                  >
                    <span>{mod.shortTabLabel}</span>
                    {modComplete && (
                      <span
                        aria-label="Module complete"
                        className="w-4 h-4 rounded-full bg-[#F7C948] text-[#4A3500] inline-flex items-center justify-center shrink-0"
                      >
                        <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Progressive Levels inside Active Module (Tracing uses its built-in A–Z selector card) */}
            {currentExercise.moduleId !== 'tracing' && (
              <div
                className="grid grid-cols-5 gap-1.5"
                role="group"
                aria-label={`${currentExercise.moduleTitle} levels`}
              >
                {moduleExercises.map((ex) => {
                  const isSelected = ex.id === currentExercise.id;
                  const isDone = completedExerciseIds.includes(ex.id);
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      data-testid={`exercise-level-btn-${ex.id}`}
                      onClick={() => handleChooseExercise(ex.id)}
                      aria-pressed={isSelected}
                      aria-label={`Exercise ${ex.number}: ${ex.shortLabel}${isDone ? ', completed' : ''}`}
                      className={`no-select-touch relative min-h-[44px] px-1 py-1 rounded-xl border text-[11px] font-medium flex flex-col items-center justify-center leading-tight transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#E1F2E7] border-2 border-[#286743] text-[#1B1C1A] shadow-sm'
                          : 'bg-white border-[#C0C9BF]/70 text-[#404942] hover:border-[#286743]'
                      }`}
                    >
                      <span className="font-[family-name:var(--font-mono)] text-[10px] font-bold tabular-nums">
                        #{ex.number}
                      </span>
                      <span className="truncate max-w-full px-0.5">{ex.shortLabel}</span>
                      {isDone && (
                        <span
                          data-testid={`exercise-check-${ex.id}`}
                          aria-hidden="true"
                          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#F7C948] border border-white text-[#4A3500] flex items-center justify-center shadow-sm"
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </header>

      {/* Module Completion Celebration Banner */}
      {completedModuleTitle && (
        <div
          data-testid="module-complete-banner"
          role="status"
          className="rounded-3xl bg-[#FFF4CC] border-2 border-[#F7C948] p-4 flex items-center gap-3 shadow-md animate-gentle-pop"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#F7C948] text-[#4A3500] flex items-center justify-center shrink-0">
            <Trophy className="w-7 h-7" aria-hidden="true" />
          </div>
          <div>
            <div className="font-[family-name:var(--font-headline)] text-xl text-[#4A3500] leading-tight">
              Module Complete!
            </div>
            <p className="text-xs text-[#1B1C1A]">
              You finished every exercise in <strong>{completedModuleTitle}</strong>! You&apos;re a superstar!
            </p>
          </div>
        </div>
      )}

      {/* Active Exercise Component */}
      {(currentExercise.type === 'word-match' || currentExercise.type === 'case-match') && (
        <MatchingGame
          exercise={currentExercise}
          soundEnabled={soundEnabled}
          resetSignal={resetSignal}
          onRoundComplete={handleExerciseComplete}
        />
      )}

      {currentExercise.type === 'tracing' && (
        <LetterTracing
          exercise={currentExercise}
          moduleExercises={moduleExercises}
          completedExerciseIds={completedExerciseIds}
          soundEnabled={soundEnabled}
          resetSignal={resetSignal}
          onSelectExercise={handleChooseExercise}
          onRoundComplete={handleExerciseComplete}
        />
      )}

      {currentExercise.type === 'math' && (
        <MathCountingGame
          exercise={currentExercise}
          soundEnabled={soundEnabled}
          resetSignal={resetSignal}
          onRoundComplete={handleExerciseComplete}
        />
      )}

      {/* Positive Feedback & Next/Reset Footer Card */}
      <section
        aria-live="polite"
        className={`rounded-3xl p-4 border shadow-sm flex flex-col gap-3 transition-colors ${
          justCompletedTitle
            ? 'bg-[#E1F2E7] border-[#286743]/30 animate-gentle-pop'
            : 'bg-white border-[#C0C9BF]/50'
        }`}
      >
        {justCompletedTitle ? (
          <div className="flex items-center gap-3" data-testid="lesson-feedback-banner">
            <CelebratingFox className="w-16 h-16 shrink-0" />
            <div className="flex flex-col gap-0.5">
              <span className="inline-flex items-center self-start gap-1 px-2.5 py-0.5 rounded-full bg-[#F7C948] text-[#4A3500] text-xs font-medium">
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Well Done! +{currentExercise.starsReward} Stars</span>
              </span>
              <p className="text-base font-medium text-[#1B1C1A]">
                You got it right! Ready for the next exercise?
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CuteLionMascot className="w-12 h-12 shrink-0" />
              <p className="text-sm text-[#404942]">
                Finish Exercise {currentExercise.number} to earn{' '}
                <strong className="text-[#286743]">+{currentExercise.starsReward} Stars</strong>!
              </p>
            </div>
            {!isQuickQuiz && (
              <button
                type="button"
                onClick={() => {
                  playTapSound(soundEnabled);
                  setJustCompletedTitle(null);
                  setCompletedModuleTitle(null);
                  setResetSignal((s) => s + 1);
                  onStartQuickQuiz();
                }}
                aria-label="Start Quick Quiz Mode"
                className="min-h-[38px] px-3 py-1.5 rounded-full bg-[#FFF4CC] border border-[#F7C948] text-[#4A3500] text-xs font-medium inline-flex items-center gap-1 shrink-0 hover:bg-[#fde9a4] cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Quick Quiz</span>
              </button>
            )}
          </div>
        )}

        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="col-span-1 min-h-[48px] px-3 py-2 rounded-full bg-white text-[#1B1C1A] border border-[#C0C9BF] text-sm font-medium inline-flex items-center justify-center gap-1.5 shadow-sm hover:bg-[#F5F3F0] active:scale-95 transition-transform cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="col-span-2 min-h-[48px] px-4 py-2 rounded-full bg-[#286743] text-white text-sm font-medium inline-flex items-center justify-center gap-2 shadow-sm hover:bg-[#215738] active:scale-95 transition-transform cursor-pointer"
          >
            <span>{justCompletedTitle ? 'Next Exercise' : 'Skip / Next'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
