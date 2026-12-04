import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  EXERCISES,
  filterExercisesByDifficulty,
  type DifficultyFilter,
  type Exercise,
  type ModuleId,
} from './data/lessonsData';
import type { MiniStory } from './data/storiesData';
import {
  INITIAL_LEARNING_STATE,
  addCustomExercise,
  completeLessonActivity,
  completeStoryActivity,
  createQuickQuizQueue,
  deleteCustomExercise,
  equipRewardBadge,
  getCombinedExercises,
  hydrateLearningState,
  isDailyLimitReached,
  isValidParentPin,
  recordSessionMinute,
  redeemRewardBadge,
  updateCustomExercise,
  type LearningState,
  type NavTab,
} from './utils/learningState';
import { HomeView } from './components/HomeView';
import { LessonsView } from './components/LessonsView';
import { StoriesView } from './components/StoriesView';
import { RewardsView } from './components/RewardsView';
import { ParentDashboard } from './components/ParentDashboard';
import { DailyRestOverlay } from './components/DailyRestOverlay';
import { BottomNav } from './components/BottomNav';
import { initAudioVoices, speakText } from './utils/audio';

const STORAGE_KEY = 'woodlandsprout_state_v2';

function loadInitialState(): LearningState {
  if (typeof window === 'undefined') return INITIAL_LEARNING_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_LEARNING_STATE;
    return hydrateLearningState(JSON.parse(raw));
  } catch {
    return INITIAL_LEARNING_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<LearningState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');

  const allExercises = useMemo(
    () => getCombinedExercises(EXERCISES, state.customExercises),
    [state.customExercises]
  );

  const [activeExerciseId, setActiveExerciseId] = useState<string>(() => {
    const initial = loadInitialState();
    const combined = getCombinedExercises(EXERCISES, initial.customExercises);
    const firstPending = combined.find((ex) => !initial.completedExerciseIds.includes(ex.id));
    return firstPending?.id ?? combined[0].id;
  });
  const [quickQuizQueue, setQuickQuizQueue] = useState<string[] | null>(null);
  const [quickQuizIndex, setQuickQuizIndex] = useState<number>(0);
  const [parentUnlocked, setParentUnlocked] = useState<boolean>(false);
  const [timeLimitOverride, setTimeLimitOverride] = useState<boolean>(false);

  const activeTabRef = useRef<NavTab>('home');
  activeTabRef.current = activeTab;

  const restOverlayActive =
    activeTab !== 'parent' &&
    isDailyLimitReached(state.todayMinutes, state.dailyGoalMinutes, timeLimitOverride);

  // Initialize WebView TTS voices listener on mount
  useEffect(() => {
    initAudioVoices();
  }, []);

  // Sync navigation state with Browser / Android Hardware Back Button via History API
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.history.replaceState({ woodlandTab: 'home' }, '');
    } catch {
      // ignore if restricted
    }

    const handlePopState = (event: PopStateEvent) => {
      const targetTab = (event.state as { woodlandTab?: NavTab } | null)?.woodlandTab ?? 'home';
      if (activeTabRef.current !== 'home') {
        if (targetTab !== 'parent') {
          setParentUnlocked(false);
        }
        setActiveTab(targetTab);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToTab = useCallback((nextTab: NavTab) => {
    if (nextTab !== 'parent') {
      setParentUnlocked(false);
    }
    if (nextTab === activeTabRef.current) return;

    setActiveTab(nextTab);
    if (typeof window !== 'undefined') {
      try {
        if (nextTab === 'home') {
          window.history.replaceState({ woodlandTab: 'home' }, '');
        } else {
          window.history.pushState({ woodlandTab: nextTab }, '');
        }
      } catch {
        // ignore history API errors
      }
    }
  }, []);

  // Persist learning state, custom exercises, PIN, and story completions
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  // Automatic active session timer: +1 minute every 60 seconds while child is actively learning
  useEffect(() => {
    if (activeTab === 'parent' || restOverlayActive) return;
    const timer = window.setInterval(() => {
      setState((prev) => recordSessionMinute(prev, 1));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [activeTab, restOverlayActive]);

  const handleChangeDifficultyFilter = (nextFilter: DifficultyFilter) => {
    setDifficultyFilter(nextFilter);
    setQuickQuizQueue(null);
    const matching = filterExercisesByDifficulty(allExercises, nextFilter);
    if (matching.length > 0 && !matching.some((ex) => ex.id === activeExerciseId)) {
      const firstPending = matching.find((ex) => !state.completedExerciseIds.includes(ex.id));
      setActiveExerciseId((firstPending ?? matching[0]).id);
    }
  };

  const handleStartModule = (moduleId: ModuleId) => {
    setQuickQuizQueue(null);
    const pool = filterExercisesByDifficulty(allExercises, difficultyFilter);
    const modExercises = pool.filter((ex) => ex.moduleId === moduleId);
    const firstPending = modExercises.find((ex) => !state.completedExerciseIds.includes(ex.id));
    const chosen = firstPending ?? modExercises[0] ?? pool[0] ?? allExercises[0];
    setActiveExerciseId(chosen.id);
    navigateToTab('lessons');
    speakText(chosen.title, state.soundEnabled, 0.85);
  };

  const handleContinuePath = () => {
    setQuickQuizQueue(null);
    const pool = filterExercisesByDifficulty(allExercises, difficultyFilter);
    const firstPending = pool.find((ex) => !state.completedExerciseIds.includes(ex.id));
    const chosen = firstPending ?? pool[0] ?? allExercises[0];
    setActiveExerciseId(chosen.id);
    navigateToTab('lessons');
    speakText(chosen.title, state.soundEnabled, 0.85);
  };

  const handleStartQuickQuiz = () => {
    const pool =
      activeTab === 'lessons'
        ? filterExercisesByDifficulty(allExercises, difficultyFilter)
        : allExercises;
    const shuffled = createQuickQuizQueue(pool);
    setQuickQuizQueue(shuffled);
    setQuickQuizIndex(0);
    navigateToTab('lessons');
    const firstEx = allExercises.find((ex) => ex.id === shuffled[0]);
    if (firstEx) {
      speakText(`Quick Quiz Mode! ${firstEx.title}`, state.soundEnabled, 0.85);
    }
  };

  const handleCompleteExercise = (exercise: Exercise) => {
    setState((prev) =>
      completeLessonActivity(prev, {
        exerciseId: exercise.id,
        title: exercise.title,
        subject: exercise.subject,
        starsToAdd: exercise.starsReward,
        minutesToAdd: 5,
        progressBoost: 4,
      })
    );
  };

  const handleCompleteStory = (story: MiniStory) => {
    setState((prev) =>
      completeStoryActivity(prev, {
        storyId: story.id,
        title: story.title,
        starsToAdd: story.starsReward,
        minutesToAdd: 5,
      })
    );
  };

  const handleRedeemBadge = (badgeId: string, cost: number): boolean => {
    const canRedeem =
      !state.unlockedBadgeIds.includes(badgeId) && cost >= 0 && state.stars >= cost;
    if (!canRedeem) return false;
    setState((prev) => redeemRewardBadge(prev, badgeId, cost).nextState);
    return true;
  };

  const handleEquipBadge = (badgeId: string) => {
    setState((prev) => equipRewardBadge(prev, badgeId));
  };

  const handleToggleSound = () => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleUpdateDailyGoal = (minutes: number) => {
    setState((prev) => ({ ...prev, dailyGoalMinutes: minutes }));
    if (state.todayMinutes < minutes) {
      setTimeLimitOverride(false);
    }
  };

  const handleTogglePinProtection = () => {
    setState((prev) => ({ ...prev, parentPinEnabled: !prev.parentPinEnabled }));
  };

  const handleChangeParentPin = (newPin: string) => {
    if (!isValidParentPin(newPin)) return;
    setState((prev) => ({ ...prev, parentPin: newPin.trim() }));
  };

  const handleAddCustomExercise = (exercise: Exercise) => {
    setState((prev) => addCustomExercise(prev, exercise));
  };

  const handleUpdateCustomExercise = (exercise: Exercise) => {
    setState((prev) => updateCustomExercise(prev, exercise));
  };

  const handleDeleteCustomExercise = (exerciseId: string) => {
    setState((prev) => deleteCustomExercise(prev, exerciseId));
    if (activeExerciseId === exerciseId) {
      setActiveExerciseId(EXERCISES[0].id);
    }
  };

  const handleImportState = (restored: LearningState) => {
    setState(restored);
    setQuickQuizQueue(null);
    setTimeLimitOverride(false);
    const combined = getCombinedExercises(EXERCISES, restored.customExercises);
    const firstPending = combined.find((ex) => !restored.completedExerciseIds.includes(ex.id));
    setActiveExerciseId((firstPending ?? combined[0]).id);
  };

  const handleResetProgress = () => {
    setState(INITIAL_LEARNING_STATE);
    setDifficultyFilter('all');
    setQuickQuizQueue(null);
    setTimeLimitOverride(false);
    setActiveExerciseId(EXERCISES[0].id);
  };

  return (
    <div
      data-active-tab={activeTab}
      className="min-h-screen bg-[#FAF8F5] text-[#1B1C1A] flex flex-col items-center"
    >
      <main className="w-full max-w-md md:max-w-3xl lg:max-w-4xl px-4 pt-5 flex-1">
        {activeTab === 'home' && (
          <HomeView
            state={state}
            exercises={allExercises}
            onStartModule={handleStartModule}
            onContinuePath={handleContinuePath}
            onStartQuickQuiz={handleStartQuickQuiz}
            onOpenStories={() => navigateToTab('stories')}
            onToggleSound={handleToggleSound}
            onOpenParent={() => navigateToTab('parent')}
          />
        )}

        {activeTab === 'lessons' && (
          <LessonsView
            exercises={allExercises}
            stars={state.stars}
            completedExerciseIds={state.completedExerciseIds}
            activeExerciseId={activeExerciseId}
            difficultyFilter={difficultyFilter}
            quickQuizQueue={quickQuizQueue}
            quickQuizIndex={quickQuizIndex}
            onChangeDifficultyFilter={handleChangeDifficultyFilter}
            onSelectExercise={(id) => {
              setQuickQuizQueue(null);
              setActiveExerciseId(id);
            }}
            onSelectModule={(modId) => {
              setQuickQuizQueue(null);
              const pool = filterExercisesByDifficulty(allExercises, difficultyFilter);
              const firstInMod = pool.find((ex) => ex.moduleId === modId);
              if (firstInMod) setActiveExerciseId(firstInMod.id);
            }}
            onStartQuickQuiz={handleStartQuickQuiz}
            onExitQuickQuiz={() => setQuickQuizQueue(null)}
            onAdvanceQuickQuiz={() =>
              setQuickQuizIndex((idx) =>
                quickQuizQueue ? (idx + 1) % quickQuizQueue.length : 0
              )
            }
            onToggleSound={handleToggleSound}
            onBackHome={() => navigateToTab('home')}
            onCompleteExercise={handleCompleteExercise}
            soundEnabled={state.soundEnabled}
          />
        )}

        {activeTab === 'stories' && (
          <StoriesView
            stars={state.stars}
            completedStoryIds={state.completedStoryIds}
            soundEnabled={state.soundEnabled}
            onToggleSound={handleToggleSound}
            onCompleteStory={handleCompleteStory}
            onBackHome={() => navigateToTab('home')}
          />
        )}

        {activeTab === 'rewards' && (
          <RewardsView
            state={state}
            onRedeemBadge={handleRedeemBadge}
            onEquipBadge={handleEquipBadge}
            onGoLearn={() => navigateToTab('lessons')}
          />
        )}

        {activeTab === 'parent' && (
          <ParentDashboard
            state={state}
            isUnlocked={parentUnlocked}
            onUnlock={() => setParentUnlocked(true)}
            onSwitchToKidView={() => navigateToTab('home')}
            onUpdateDailyGoal={handleUpdateDailyGoal}
            onTogglePinProtection={handleTogglePinProtection}
            onChangeParentPin={handleChangeParentPin}
            onAddCustomExercise={handleAddCustomExercise}
            onUpdateCustomExercise={handleUpdateCustomExercise}
            onDeleteCustomExercise={handleDeleteCustomExercise}
            onImportState={handleImportState}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={navigateToTab}
        soundEnabled={state.soundEnabled}
      />

      {restOverlayActive && (
        <DailyRestOverlay
          todayMinutes={state.todayMinutes}
          dailyGoalMinutes={state.dailyGoalMinutes}
          parentPin={state.parentPin}
          soundEnabled={state.soundEnabled}
          onOverrideSuccess={() => setTimeLimitOverride(true)}
          onOpenParentDashboard={() => navigateToTab('parent')}
        />
      )}
    </div>
  );
}
