import type { DifficultyLevel, Exercise, ModuleId, SubjectType } from '../data/lessonsData';

export type NavTab = 'home' | 'lessons' | 'stories' | 'rewards' | 'parent';
export type LessonMode = ModuleId;
export type { SubjectType };

export interface DailyActivityPoint {
  day: string;
  minutes: number;
}

export interface CompletedLessonRecord {
  id: string;
  exerciseId?: string;
  title: string;
  subject: SubjectType;
  starsEarned: number;
  minutesSpent: number;
  completedAtLabel: string;
}

export interface LearningState {
  childName: string;
  childAge: number;
  stars: number;
  totalStarsEarned: number;
  streakDays: number;
  todayMinutes: number;
  dailyGoalMinutes: number;
  totalLearningMinutes: number;
  lessonsCompleted: number;
  englishProgress: number;
  mathProgress: number;
  weeklyActivity: DailyActivityPoint[];
  unlockedBadgeIds: string[];
  equippedBadgeId: string | null;
  completedExerciseIds: string[];
  completedStoryIds: string[];
  customExercises: Exercise[];
  parentPinEnabled: boolean;
  parentPin: string;
  soundEnabled: boolean;
  recentActivities: CompletedLessonRecord[];
}

export const INITIAL_LEARNING_STATE: LearningState = {
  childName: 'Emma',
  childAge: 6,
  stars: 120,
  totalStarsEarned: 120,
  streakDays: 7,
  todayMinutes: 20,
  dailyGoalMinutes: 30,
  totalLearningMinutes: 1470, // 24h 30m
  lessonsCompleted: 32,
  englishProgress: 78,
  mathProgress: 62,
  weeklyActivity: [
    { day: 'Mon', minutes: 25 },
    { day: 'Tue', minutes: 40 },
    { day: 'Wed', minutes: 30 },
    { day: 'Thu', minutes: 45 },
    { day: 'Fri', minutes: 35 },
    { day: 'Sat', minutes: 50 },
    { day: 'Sun', minutes: 20 },
  ],
  unlockedBadgeIds: [],
  equippedBadgeId: null,
  completedExerciseIds: [],
  completedStoryIds: [],
  customExercises: [],
  parentPinEnabled: true,
  parentPin: '1234',
  soundEnabled: true,
  recentActivities: [
    {
      id: 'init-1',
      title: 'Word & Letter Warmup',
      subject: 'english',
      starsEarned: 10,
      minutesSpent: 5,
      completedAtLabel: 'Earlier today',
    },
    {
      id: 'init-2',
      title: 'Counting Forest Chicks',
      subject: 'math',
      starsEarned: 10,
      minutesSpent: 5,
      completedAtLabel: 'Earlier today',
    },
  ],
};

export interface AwardLessonInput {
  exerciseId?: string;
  title: string;
  subject: SubjectType;
  starsToAdd?: number;
  minutesToAdd?: number;
  progressBoost?: number;
}

export function completeLessonActivity(
  state: LearningState,
  input: AwardLessonInput
): LearningState {
  const starsToAdd = input.starsToAdd ?? 10;
  const minutesToAdd = input.minutesToAdd ?? 5;
  const progressBoost = input.progressBoost ?? 4;

  const updatedWeekly = state.weeklyActivity.map((point, index) =>
    index === state.weeklyActivity.length - 1
      ? { ...point, minutes: point.minutes + minutesToAdd }
      : point
  );

  const nextEnglish =
    input.subject === 'english'
      ? Math.min(100, state.englishProgress + progressBoost)
      : state.englishProgress;

  const nextMath =
    input.subject === 'math'
      ? Math.min(100, state.mathProgress + progressBoost)
      : state.mathProgress;

  const nextCompletedExercises =
    input.exerciseId && !state.completedExerciseIds.includes(input.exerciseId)
      ? [...state.completedExerciseIds, input.exerciseId]
      : state.completedExerciseIds;

  const newRecord: CompletedLessonRecord = {
    id: `act-${Date.now()}-${state.lessonsCompleted + 1}`,
    exerciseId: input.exerciseId,
    title: input.title,
    subject: input.subject,
    starsEarned: starsToAdd,
    minutesSpent: minutesToAdd,
    completedAtLabel: 'Just now',
  };

  return {
    ...state,
    stars: state.stars + starsToAdd,
    totalStarsEarned: state.totalStarsEarned + starsToAdd,
    todayMinutes: state.todayMinutes + minutesToAdd,
    totalLearningMinutes: state.totalLearningMinutes + minutesToAdd,
    lessonsCompleted: state.lessonsCompleted + 1,
    englishProgress: nextEnglish,
    mathProgress: nextMath,
    weeklyActivity: updatedWeekly,
    completedExerciseIds: nextCompletedExercises,
    recentActivities: [newRecord, ...state.recentActivities].slice(0, 8),
  };
}

export function completeStoryActivity(
  state: LearningState,
  input: { storyId: string; title: string; starsToAdd?: number; minutesToAdd?: number }
): LearningState {
  const starsToAdd = input.starsToAdd ?? 15;
  const minutesToAdd = input.minutesToAdd ?? 5;
  const nextCompletedStories = state.completedStoryIds.includes(input.storyId)
    ? state.completedStoryIds
    : [...state.completedStoryIds, input.storyId];

  const baseUpdated = completeLessonActivity(state, {
    title: `Story: ${input.title}`,
    subject: 'english',
    starsToAdd,
    minutesToAdd,
    progressBoost: 5,
  });

  return {
    ...baseUpdated,
    completedStoryIds: nextCompletedStories,
  };
}

export function recordSessionMinute(state: LearningState, minutesToAdd = 1): LearningState {
  if (minutesToAdd <= 0) return state;
  const updatedWeekly = state.weeklyActivity.map((point, index) =>
    index === state.weeklyActivity.length - 1
      ? { ...point, minutes: point.minutes + minutesToAdd }
      : point
  );
  return {
    ...state,
    todayMinutes: state.todayMinutes + minutesToAdd,
    totalLearningMinutes: state.totalLearningMinutes + minutesToAdd,
    weeklyActivity: updatedWeekly,
  };
}

export function isDailyLimitReached(
  todayMinutes: number,
  dailyGoalMinutes: number,
  overrideGranted: boolean
): boolean {
  if (overrideGranted) return false;
  if (dailyGoalMinutes <= 0) return false;
  return todayMinutes >= dailyGoalMinutes;
}

export function isValidParentPin(pin: string): boolean {
  return /^\d{4}$/.test(pin.trim());
}

export function getCombinedExercises(
  builtIn: readonly Exercise[],
  custom: readonly Exercise[]
): Exercise[] {
  const normalizedCustom = custom.map((ex, idx) => ({
    ...ex,
    number: builtIn.length + idx + 1,
  }));
  return [...builtIn, ...normalizedCustom];
}

export function addCustomExercise(state: LearningState, exercise: Exercise): LearningState {
  return {
    ...state,
    customExercises: [...state.customExercises, exercise],
  };
}

export function updateCustomExercise(state: LearningState, updated: Exercise): LearningState {
  return {
    ...state,
    customExercises: state.customExercises.map((ex) =>
      ex.id === updated.id ? updated : ex
    ),
  };
}

export function deleteCustomExercise(state: LearningState, exerciseId: string): LearningState {
  return {
    ...state,
    customExercises: state.customExercises.filter((ex) => ex.id !== exerciseId),
    completedExerciseIds: state.completedExerciseIds.filter((id) => id !== exerciseId),
  };
}

export function didCompleteModule(
  prevCompletedIds: readonly string[],
  nextCompletedIds: readonly string[],
  moduleExercises: readonly Exercise[]
): boolean {
  if (moduleExercises.length === 0) return false;
  const prevSet = new Set(prevCompletedIds);
  const nextSet = new Set(nextCompletedIds);
  const wasAllDone = moduleExercises.every((ex) => prevSet.has(ex.id));
  const isNowAllDone = moduleExercises.every((ex) => nextSet.has(ex.id));
  return !wasAllDone && isNowAllDone;
}

export function createQuickQuizQueue(
  exercises: readonly Exercise[],
  rng: () => number = Math.random
): string[] {
  const ids = exercises.map((ex) => ex.id);
  for (let i = ids.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = ids[i];
    ids[i] = ids[j];
    ids[j] = tmp;
  }
  return ids;
}

export interface ModuleCompletionSummary {
  completed: number;
  total: number;
}

export interface CurriculumStats {
  totalExercises: number;
  completedCount: number;
  percentComplete: number;
  byModule: Record<ModuleId, ModuleCompletionSummary>;
}

export function computeCurriculumStats(
  exercises: readonly Exercise[],
  completedIds: readonly string[]
): CurriculumStats {
  const completedSet = new Set(completedIds);
  const byModule: Record<ModuleId, ModuleCompletionSummary> = {
    vocabulary: { completed: 0, total: 0 },
    tracing: { completed: 0, total: 0 },
    cases: { completed: 0, total: 0 },
    math: { completed: 0, total: 0 },
  };

  let completedCount = 0;
  for (const ex of exercises) {
    byModule[ex.moduleId].total += 1;
    if (completedSet.has(ex.id)) {
      byModule[ex.moduleId].completed += 1;
      completedCount += 1;
    }
  }

  const totalExercises = exercises.length;
  const percentComplete =
    totalExercises > 0 ? Math.round((completedCount / totalExercises) * 100) : 0;

  return {
    totalExercises,
    completedCount,
    percentComplete,
    byModule,
  };
}

export function redeemRewardBadge(
  state: LearningState,
  badgeId: string,
  cost: number
): { nextState: LearningState; redeemed: boolean; reason?: string } {
  if (state.unlockedBadgeIds.includes(badgeId)) {
    return {
      nextState: { ...state, equippedBadgeId: badgeId },
      redeemed: false,
      reason: 'already_unlocked',
    };
  }
  if (cost < 0 || state.stars < cost) {
    return {
      nextState: state,
      redeemed: false,
      reason: 'insufficient_stars',
    };
  }
  return {
    nextState: {
      ...state,
      stars: state.stars - cost,
      unlockedBadgeIds: [...state.unlockedBadgeIds, badgeId],
      equippedBadgeId: badgeId,
    },
    redeemed: true,
  };
}

export function equipRewardBadge(state: LearningState, badgeId: string): LearningState {
  if (!state.unlockedBadgeIds.includes(badgeId)) {
    return state;
  }
  return {
    ...state,
    equippedBadgeId: badgeId,
  };
}

export function formatLearningDuration(totalMinutes: number): string {
  const safeMinutes = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(safeMinutes / 60);
  const mins = safeMinutes % 60;
  return `${hours}h ${mins}m`;
}

export function computeDailyGoalProgress(todayMinutes: number, goalMinutes: number): {
  ratio: number;
  percent: number;
  reached: boolean;
} {
  if (goalMinutes <= 0) {
    return { ratio: 1, percent: 100, reached: true };
  }
  const ratio = Math.min(1, Math.max(0, todayMinutes / goalMinutes));
  return {
    ratio,
    percent: Math.round(ratio * 100),
    reached: todayMinutes >= goalMinutes,
  };
}

export function verifyParentPin(enteredPin: string, expectedPin: string): boolean {
  return enteredPin.trim() === expectedPin.trim();
}

export function checkPairMatch(leftId: string, rightId: string): boolean {
  return leftId === rightId;
}

export function buildParentInsightMessage(state: LearningState): string {
  if (state.lessonsCompleted > INITIAL_LEARNING_STATE.lessonsCompleted) {
    const latest = state.recentActivities[0];
    if (latest) {
      return `${state.childName} just finished "${latest.title}" and earned +${latest.starsEarned} stars! Her ${
        latest.subject === 'english' ? 'English' : 'Pre-Math'
      } skills are growing every day.`;
    }
  }
  return `${state.childName} is doing a wonderful job! Keep encouraging her to explore new English and Pre-Math lessons every day.`;
}

function asNonNegativeNumber(val: unknown, fallback: number): number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 0 ? val : fallback;
}

function asStringArray(val: unknown, fallback: string[]): string[] {
  if (!Array.isArray(val)) return fallback;
  return val.filter((item): item is string => typeof item === 'string');
}

export function hydrateLearningState(raw: unknown): LearningState {
  if (!raw || typeof raw !== 'object') {
    return INITIAL_LEARNING_STATE;
  }
  const parsed = raw as Partial<LearningState>;

  const weeklyActivity =
    Array.isArray(parsed.weeklyActivity) &&
    parsed.weeklyActivity.length === 7 &&
    parsed.weeklyActivity.every(
      (pt) =>
        pt &&
        typeof pt === 'object' &&
        typeof pt.day === 'string' &&
        typeof pt.minutes === 'number' &&
        Number.isFinite(pt.minutes)
    )
      ? parsed.weeklyActivity
      : INITIAL_LEARNING_STATE.weeklyActivity;

  const customExercises = Array.isArray(parsed.customExercises)
    ? parsed.customExercises
        .filter(
          (ex): ex is Exercise =>
            Boolean(ex) &&
            typeof ex === 'object' &&
            typeof ex.id === 'string' &&
            typeof ex.title === 'string' &&
            (ex.moduleId === 'vocabulary' ||
              ex.moduleId === 'tracing' ||
              ex.moduleId === 'cases' ||
              ex.moduleId === 'math')
        )
        .map((ex): Exercise => ({
          ...ex,
          difficulty: (ex.difficulty === 'medium' ? 'medium' : 'easy') as DifficultyLevel,
        }))
    : INITIAL_LEARNING_STATE.customExercises;

  const recentActivities = Array.isArray(parsed.recentActivities)
    ? parsed.recentActivities.filter(
        (act): act is CompletedLessonRecord =>
          Boolean(act) &&
          typeof act === 'object' &&
          typeof act.id === 'string' &&
          typeof act.title === 'string'
      )
    : INITIAL_LEARNING_STATE.recentActivities;

  return {
    childName:
      typeof parsed.childName === 'string' && parsed.childName.trim()
        ? parsed.childName.trim()
        : INITIAL_LEARNING_STATE.childName,
    childAge: asNonNegativeNumber(parsed.childAge, INITIAL_LEARNING_STATE.childAge),
    stars: asNonNegativeNumber(parsed.stars, INITIAL_LEARNING_STATE.stars),
    totalStarsEarned: asNonNegativeNumber(
      parsed.totalStarsEarned,
      INITIAL_LEARNING_STATE.totalStarsEarned
    ),
    streakDays: asNonNegativeNumber(parsed.streakDays, INITIAL_LEARNING_STATE.streakDays),
    todayMinutes: asNonNegativeNumber(parsed.todayMinutes, INITIAL_LEARNING_STATE.todayMinutes),
    dailyGoalMinutes:
      typeof parsed.dailyGoalMinutes === 'number' && parsed.dailyGoalMinutes >= 5
        ? parsed.dailyGoalMinutes
        : INITIAL_LEARNING_STATE.dailyGoalMinutes,
    totalLearningMinutes: asNonNegativeNumber(
      parsed.totalLearningMinutes,
      INITIAL_LEARNING_STATE.totalLearningMinutes
    ),
    lessonsCompleted: asNonNegativeNumber(
      parsed.lessonsCompleted,
      INITIAL_LEARNING_STATE.lessonsCompleted
    ),
    englishProgress: Math.min(
      100,
      asNonNegativeNumber(parsed.englishProgress, INITIAL_LEARNING_STATE.englishProgress)
    ),
    mathProgress: Math.min(
      100,
      asNonNegativeNumber(parsed.mathProgress, INITIAL_LEARNING_STATE.mathProgress)
    ),
    weeklyActivity,
    unlockedBadgeIds: asStringArray(
      parsed.unlockedBadgeIds,
      INITIAL_LEARNING_STATE.unlockedBadgeIds
    ),
    equippedBadgeId:
      typeof parsed.equippedBadgeId === 'string' || parsed.equippedBadgeId === null
        ? parsed.equippedBadgeId
        : INITIAL_LEARNING_STATE.equippedBadgeId,
    completedExerciseIds: asStringArray(
      parsed.completedExerciseIds,
      INITIAL_LEARNING_STATE.completedExerciseIds
    ),
    completedStoryIds: asStringArray(
      parsed.completedStoryIds,
      INITIAL_LEARNING_STATE.completedStoryIds
    ),
    customExercises,
    parentPinEnabled:
      typeof parsed.parentPinEnabled === 'boolean'
        ? parsed.parentPinEnabled
        : INITIAL_LEARNING_STATE.parentPinEnabled,
    parentPin:
      typeof parsed.parentPin === 'string' && isValidParentPin(parsed.parentPin)
        ? parsed.parentPin
        : INITIAL_LEARNING_STATE.parentPin,
    soundEnabled:
      typeof parsed.soundEnabled === 'boolean'
        ? parsed.soundEnabled
        : INITIAL_LEARNING_STATE.soundEnabled,
    recentActivities,
  };
}

export function exportLearningStateJson(state: LearningState): string {
  return JSON.stringify(
    {
      app: 'WoodlandSprout',
      version: 2,
      exportedAt: new Date().toISOString(),
      data: state,
    },
    null,
    2
  );
}

export function parseLearningStateBackup(
  jsonText: string
): { ok: true; state: LearningState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonText) as unknown;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Backup file must contain a valid JSON object.' };
    }
    const envelope = parsed as { app?: string; data?: unknown };
    const candidate =
      envelope.data && typeof envelope.data === 'object' ? envelope.data : parsed;

    if (
      !candidate ||
      typeof candidate !== 'object' ||
      typeof (candidate as Partial<LearningState>).stars !== 'number' ||
      !Array.isArray((candidate as Partial<LearningState>).completedExerciseIds)
    ) {
      return {
        ok: false,
        error: 'Invalid WoodlandSprout backup file: missing stars or progress records.',
      };
    }

    return { ok: true, state: hydrateLearningState(candidate) };
  } catch {
    return { ok: false, error: 'Could not read JSON file. Please pick a valid backup.' };
  }
}

