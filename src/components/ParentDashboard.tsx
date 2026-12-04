import React, { useRef, useState } from 'react';
import {
  Baby,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  Edit3,
  KeyRound,
  Lock,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  TrendingUp,
  Unlock,
  Upload,
} from 'lucide-react';
import {
  CURRICULUM_MODULES,
  EXERCISES,
  type DifficultyLevel,
  type Exercise,
  type PictureIllustrationId,
  type WordMatchItem,
} from '../data/lessonsData';
import { MINI_STORIES } from '../data/storiesData';
import {
  buildParentInsightMessage,
  computeCurriculumStats,
  exportLearningStateJson,
  formatLearningDuration,
  getCombinedExercises,
  isValidParentPin,
  parseLearningStateBackup,
  verifyParentPin,
  type LearningState,
} from '../utils/learningState';
import { MascotAvatar, OwlTeacherIcon, PictureIllustration } from './Mascots';
import { playTapSound } from '../utils/audio';

interface ParentDashboardProps {
  state: LearningState;
  isUnlocked: boolean;
  onUnlock: () => void;
  onSwitchToKidView: () => void;
  onUpdateDailyGoal: (minutes: number) => void;
  onTogglePinProtection: () => void;
  onChangeParentPin: (newPin: string) => void;
  onAddCustomExercise: (exercise: Exercise) => void;
  onUpdateCustomExercise: (exercise: Exercise) => void;
  onDeleteCustomExercise: (exerciseId: string) => void;
  onImportState: (restored: LearningState) => void;
  onResetProgress: () => void;
}

const ICON_CHOICES: { id: PictureIllustrationId; label: string }[] = [
  { id: 'strawberry', label: 'Strawberry' },
  { id: 'acorn', label: 'Acorn' },
  { id: 'duck', label: 'Duck' },
  { id: 'fish', label: 'Fish' },
  { id: 'apple', label: 'Apple' },
  { id: 'banana', label: 'Banana' },
  { id: 'orange', label: 'Orange' },
  { id: 'cat', label: 'Cat' },
  { id: 'dog', label: 'Dog' },
  { id: 'fox', label: 'Fox' },
  { id: 'chick', label: 'Chick' },
  { id: 'ball', label: 'Ball' },
  { id: 'car', label: 'Car' },
  { id: 'book', label: 'Book' },
  { id: 'sun', label: 'Sun' },
  { id: 'tree', label: 'Tree' },
  { id: 'star', label: 'Star' },
  { id: 'balloon', label: 'Balloon' },
];

const COMPANION_POOL: { id: PictureIllustrationId; word: string }[] = [
  { id: 'duck', word: 'Duck' },
  { id: 'fish', word: 'Fish' },
  { id: 'acorn', word: 'Acorn' },
  { id: 'star', word: 'Star' },
];

function buildVocabularyExercise(
  id: string,
  word: string,
  illustration: PictureIllustrationId,
  existingCount: number,
  difficulty: DifficultyLevel = 'easy'
): Exercise {
  const cleanWord = word.trim();
  const companions = COMPANION_POOL.filter(
    (c) => c.id !== illustration && c.word.toLowerCase() !== cleanWord.toLowerCase()
  ).slice(0, 2);

  const items: WordMatchItem[] = [
    {
      id: `${id}-primary`,
      word: cleanWord,
      phonicsHint: `${cleanWord}!`,
      illustration,
      colorScheme: 'sage',
    },
    {
      id: `${id}-c1`,
      word: companions[0].word,
      phonicsHint: `${companions[0].word}!`,
      illustration: companions[0].id,
      colorScheme: 'sky',
    },
    {
      id: `${id}-c2`,
      word: companions[1].word,
      phonicsHint: `${companions[1].word}!`,
      illustration: companions[1].id,
      colorScheme: 'coral',
    },
  ];

  return {
    id,
    number: EXERCISES.length + existingCount + 1,
    level: 5 + existingCount + 1,
    difficulty,
    moduleId: 'vocabulary',
    moduleTitle: 'Vocabulary & Picture Matching',
    shortLabel: cleanWord.slice(0, 9),
    title: `Custom: ${cleanWord} & Friends`,
    subject: 'english',
    type: 'word-match',
    starsReward: 10,
    wordMatchItems: items,
  };
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  state,
  isUnlocked,
  onUnlock,
  onSwitchToKidView,
  onUpdateDailyGoal,
  onTogglePinProtection,
  onChangeParentPin,
  onAddCustomExercise,
  onUpdateCustomExercise,
  onDeleteCustomExercise,
  onImportState,
  onResetProgress,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Change PIN form state
  const [newPinValue, setNewPinValue] = useState('');
  const [pinSavedMsg, setPinSavedMsg] = useState<string | null>(null);
  const [pinChangeError, setPinChangeError] = useState<string | null>(null);

  // Backup & Restore state
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const [backupStatus, setBackupStatus] = useState<string | null>(null);
  const [backupError, setBackupError] = useState<string | null>(null);

  // Custom Exercise Builder state
  const [builderKind, setBuilderKind] = useState<'vocabulary' | 'math'>('vocabulary');
  const [builderDifficulty, setBuilderDifficulty] = useState<DifficultyLevel>('easy');
  const [editingExerciseId, setEditingExerciseId] = useState<string | null>(null);
  const [vocabWord, setVocabWord] = useState('');
  const [vocabIcon, setVocabIcon] = useState<PictureIllustrationId>('strawberry');

  const [mathPrompt, setMathPrompt] = useState('');
  const [mathIcon, setMathIcon] = useState<PictureIllustrationId>('chick');
  const [mathCount, setMathCount] = useState<number>(4);
  const [mathOptions, setMathOptions] = useState<[string, string, string, string]>(['2', '3', '4', '5']);
  const [builderError, setBuilderError] = useState<string | null>(null);
  const [builderSuccess, setBuilderSuccess] = useState<string | null>(null);

  const handleDigitPress = (digit: string) => {
    playTapSound(state.soundEnabled);
    setPinError(false);
    const next = (pinInput + digit).slice(0, 4);
    setPinInput(next);
    if (next.length === 4) {
      if (verifyParentPin(next, state.parentPin)) {
        onUnlock();
        setPinInput('');
      } else {
        setPinError(true);
        setTimeout(() => setPinInput(''), 450);
      }
    }
  };

  const handleBackspace = () => {
    setPinError(false);
    setPinInput((p) => p.slice(0, -1));
  };

  const handleSaveNewPin = (e: React.FormEvent) => {
    e.preventDefault();
    setPinSavedMsg(null);
    setPinChangeError(null);
    if (!isValidParentPin(newPinValue)) {
      setPinChangeError('Please enter exactly 4 digits (e.g. 2468).');
      return;
    }
    onChangeParentPin(newPinValue.trim());
    setPinSavedMsg(`Parent PIN updated to ${newPinValue.trim()}!`);
    setNewPinValue('');
  };

  const handleMathCountChange = (nextCount: number) => {
    const safeCount = Math.max(1, Math.min(9, nextCount));
    setMathCount(safeCount);
    const base = Math.max(1, safeCount - 1);
    setMathOptions([
      String(base),
      String(base + 1),
      String(base + 2),
      String(base + 3),
    ]);
  };

  const resetBuilderForm = () => {
    setEditingExerciseId(null);
    setBuilderDifficulty('easy');
    setVocabWord('');
    setVocabIcon('strawberry');
    setMathPrompt('');
    setMathIcon('chick');
    setMathCount(4);
    setMathOptions(['2', '3', '4', '5']);
    setBuilderError(null);
  };

  const handleStartEditCustom = (ex: Exercise) => {
    playTapSound(state.soundEnabled);
    setBuilderError(null);
    setBuilderSuccess(null);
    setEditingExerciseId(ex.id);
    setBuilderDifficulty(ex.difficulty ?? 'easy');
    if (ex.type === 'word-match' && ex.wordMatchItems?.[0]) {
      setBuilderKind('vocabulary');
      setVocabWord(ex.wordMatchItems[0].word);
      setVocabIcon(ex.wordMatchItems[0].illustration);
    } else if (ex.type === 'math' && ex.mathData) {
      setBuilderKind('math');
      setMathPrompt(ex.mathData.prompt);
      setMathIcon(ex.mathData.illustration);
      setMathCount(ex.mathData.answer);
      const opts = ex.mathData.options;
      setMathOptions([
        String(opts[0] ?? 1),
        String(opts[1] ?? 2),
        String(opts[2] ?? 3),
        String(opts[3] ?? 4),
      ]);
    }
  };

  const handleSaveCustomExercise = (e: React.FormEvent) => {
    e.preventDefault();
    setBuilderError(null);
    setBuilderSuccess(null);

    if (builderKind === 'vocabulary') {
      const cleanWord = vocabWord.trim();
      if (!cleanWord) {
        setBuilderError('Please enter an English word for the matching card.');
        return;
      }

      if (editingExerciseId) {
        const existing = state.customExercises.find((c) => c.id === editingExerciseId);
        const updated = buildVocabularyExercise(
          editingExerciseId,
          cleanWord,
          vocabIcon,
          state.customExercises.length,
          builderDifficulty
        );
        if (existing) {
          updated.number = existing.number;
          updated.level = existing.level;
        }
        onUpdateCustomExercise(updated);
        setBuilderSuccess(`Updated custom word exercise "${cleanWord}"!`);
      } else {
        const id = `custom-${Date.now()}`;
        const created = buildVocabularyExercise(
          id,
          cleanWord,
          vocabIcon,
          state.customExercises.length,
          builderDifficulty
        );
        onAddCustomExercise(created);
        setBuilderSuccess(`Added "${cleanWord}" to Vocabulary Matching!`);
      }
      resetBuilderForm();
      return;
    }

    // Math custom exercise
    const cleanPrompt = mathPrompt.trim() || `Count the ${mathIcon}s!`;
    const parsedOptions = mathOptions.map((val) => Number.parseInt(val, 10));
    if (parsedOptions.some((n) => Number.isNaN(n) || n < 0)) {
      setBuilderError('All 4 multiple-choice options must be valid numbers.');
      return;
    }
    if (!parsedOptions.includes(mathCount)) {
      setBuilderError(`One of the 4 choices must equal the answer (${mathCount}).`);
      return;
    }
    if (new Set(parsedOptions).size !== 4) {
      setBuilderError('Please enter 4 different multiple-choice numbers.');
      return;
    }

    const id = editingExerciseId ?? `custom-${Date.now()}`;
    const existing = editingExerciseId
      ? state.customExercises.find((c) => c.id === editingExerciseId)
      : undefined;

    const customMath: Exercise = {
      id,
      number: existing?.number ?? EXERCISES.length + state.customExercises.length + 1,
      level: existing?.level ?? 5 + state.customExercises.length + 1,
      difficulty: builderDifficulty,
      moduleId: 'math',
      moduleTitle: 'Counting & Simple Pre-Math',
      shortLabel: `${mathCount} ${mathIcon.slice(0, 5)}`,
      title: `Custom: ${cleanPrompt}`,
      subject: 'math',
      type: 'math',
      starsReward: 10,
      mathData: {
        kind: 'count',
        prompt: cleanPrompt,
        speechPrompt: cleanPrompt,
        illustration: mathIcon,
        leftCount: mathCount,
        answer: mathCount,
        options: parsedOptions,
      },
    };

    if (editingExerciseId) {
      onUpdateCustomExercise(customMath);
      setBuilderSuccess(`Updated custom math question "${cleanPrompt}"!`);
    } else {
      onAddCustomExercise(customMath);
      setBuilderSuccess(`Added "${cleanPrompt}" to Counting & Pre-Math!`);
    }
    resetBuilderForm();
  };

  const handleExportBackup = () => {
    playTapSound(state.soundEnabled);
    setBackupError(null);
    setBackupStatus(null);
    try {
      const jsonText = exportLearningStateJson(state);
      const blob = new Blob([jsonText], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `woodlandsprout-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      setBackupStatus('Progress backup exported as JSON!');
    } catch {
      setBackupError('Could not generate backup download in this browser.');
    }
  };

  const handleImportFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setBackupError(null);
    setBackupStatus(null);
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseLearningStateBackup(text);
      if (parsed.ok === false) {
        setBackupError(parsed.error);
        return;
      }
      onImportState(parsed.state);
      setBackupStatus(
        `Restored progress for ${parsed.state.childName} (${parsed.state.stars} ★, ${parsed.state.completedExerciseIds.length} exercises)!`
      );
    } catch {
      setBackupError('Failed to read the selected backup file.');
    }
  };

  if (state.parentPinEnabled && !isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-6 pb-24">
        <div className="w-full max-w-sm rounded-3xl bg-white p-6 border border-[#C0C9BF]/60 shadow-sm flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#E1F2E7] text-[#286743] flex items-center justify-center">
            <Lock className="w-7 h-7" aria-hidden="true" />
          </div>

          <div>
            <h1 className="font-[family-name:var(--font-headline)] text-3xl text-[#1B1C1A]">
              Parent Gate
            </h1>
            <p className="text-sm text-[#404942] mt-1">
              Enter your 4-digit parent PIN to view progress reports &amp; controls.
            </p>
            <p className="text-xs text-[#286743] mt-1 font-[family-name:var(--font-mono)]">
              Default PIN: 1234
            </p>
          </div>

          {/* PIN Dots Display */}
          <div
            className="flex items-center justify-center gap-3 py-1"
            aria-label={`Entered ${pinInput.length} of 4 PIN digits`}
          >
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className={`w-4 h-4 rounded-full border-2 transition-colors ${
                  pinError
                    ? 'bg-[#BA1A1A] border-[#BA1A1A]'
                    : idx < pinInput.length
                    ? 'bg-[#286743] border-[#286743]'
                    : 'bg-[#F5F3F0] border-[#C0C9BF]'
                }`}
              />
            ))}
          </div>

          {pinError && (
            <p role="alert" className="text-xs text-[#BA1A1A] font-medium">
              Incorrect PIN. Try again.
            </p>
          )}

          {/* Numeric Keypad */}
          <div className="grid grid-cols-3 gap-2.5 w-full max-w-[240px]">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => handleDigitPress(digit)}
                className="min-h-[48px] rounded-2xl bg-[#F5F3F0] border border-[#C0C9BF] font-[family-name:var(--font-mono)] text-lg font-bold text-[#1B1C1A] hover:bg-[#E1F2E7] active:scale-95 transition-transform cursor-pointer"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={onSwitchToKidView}
              className="min-h-[48px] rounded-2xl bg-white border border-[#C0C9BF] text-xs font-medium text-[#404942] hover:bg-[#F5F3F0] active:scale-95 transition-transform cursor-pointer"
            >
              Kid Mode
            </button>
            <button
              type="button"
              onClick={() => handleDigitPress('0')}
              className="min-h-[48px] rounded-2xl bg-[#F5F3F0] border border-[#C0C9BF] font-[family-name:var(--font-mono)] text-lg font-bold text-[#1B1C1A] hover:bg-[#E1F2E7] active:scale-95 transition-transform cursor-pointer"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              aria-label="Delete digit"
              className="min-h-[48px] rounded-2xl bg-white border border-[#C0C9BF] text-xs font-medium text-[#404942] hover:bg-[#F5F3F0] active:scale-95 transition-transform cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    );
  }

  const allExercises = getCombinedExercises(EXERCISES, state.customExercises);
  const maxWeeklyMinutes = Math.max(60, ...state.weeklyActivity.map((d) => d.minutes));
  const insightMessage = buildParentInsightMessage(state);
  const curriculumStats = computeCurriculumStats(allExercises, state.completedExerciseIds);

  return (
    <div className="flex flex-col gap-5 pb-6">
      {/* Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="font-[family-name:var(--font-headline)] text-3xl text-[#1B1C1A] leading-tight">
            Parent Dashboard
          </h1>
          <div className="flex items-center gap-2">
            <MascotAvatar type="emma" className="w-7 h-7 rounded-full border border-[#286743]/30" />
            <span className="text-sm text-[#404942]">
              {state.childName}, Age {state.childAge} · {state.streakDays}-day streak
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            playTapSound(state.soundEnabled);
            onSwitchToKidView();
          }}
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white border border-[#C0C9BF] text-[#1B1C1A] text-xs font-medium shadow-sm hover:bg-[#F5F3F0] active:scale-95 transition-transform shrink-0 cursor-pointer"
        >
          <Baby className="w-4 h-4 text-[#286743]" aria-hidden="true" />
          <span className="whitespace-nowrap">Kid&apos;s View</span>
        </button>
      </header>

      {/* KPI Metrics Section */}
      <section aria-label="Learning Metrics" className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Total Learning Time */}
        <article className="rounded-3xl bg-white p-4 border border-[#C0C9BF]/50 shadow-sm flex items-center justify-between gap-3">
          <div>
            <span className="text-xs text-[#404942]">Total Learning Time</span>
            <div
              data-testid="parent-total-time"
              className="font-[family-name:var(--font-headline)] text-3xl text-[#1B1C1A] tabular-nums mt-0.5"
            >
              {formatLearningDuration(state.totalLearningMinutes)}
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E1F2E7] text-[#286743] text-xs font-medium tabular-nums shrink-0">
            <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>+18% wk</span>
          </span>
        </article>

        {/* Lessons & Stories Completed */}
        <article className="rounded-3xl bg-white p-4 border border-[#C0C9BF]/50 shadow-sm flex items-center justify-between gap-3">
          <div>
            <span className="text-xs text-[#404942]">Lessons Completed</span>
            <div
              data-testid="parent-lessons-completed"
              className="font-[family-name:var(--font-headline)] text-3xl text-[#1B1C1A] tabular-nums mt-0.5"
            >
              {state.lessonsCompleted}
            </div>
            <span className="text-[11px] text-[#404942] inline-flex items-center gap-1">
              <BookOpen className="w-3 h-3 text-[#286743]" aria-hidden="true" />
              Stories: {state.completedStoryIds.length}/{MINI_STORIES.length}
            </span>
          </div>
          <span className="w-10 h-10 rounded-full bg-[#E2F2FD] text-[#00628D] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </span>
        </article>

        {/* Stars Earned */}
        <article className="rounded-3xl bg-white p-4 border border-[#C0C9BF]/50 shadow-sm flex items-center justify-between gap-3">
          <div>
            <span className="text-xs text-[#404942]">Total Stars Earned</span>
            <div
              data-testid="parent-stars-earned"
              className="font-[family-name:var(--font-headline)] text-3xl text-[#1B1C1A] tabular-nums mt-0.5"
            >
              {state.totalStarsEarned}
            </div>
          </div>
          <span className="w-10 h-10 rounded-full bg-[#FFF4CC] text-[#4A3500] flex items-center justify-center shrink-0">
            <Star className="w-5 h-5 fill-[#F7C948]" aria-hidden="true" />
          </span>
        </article>
      </section>

      {/* Weekly Activity + Subject Progress & Daily Screen-Time Limit */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* Weekly Activity Bar Chart */}
        <section
          aria-labelledby="weekly-chart-title"
          className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/50 shadow-sm flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between">
            <h2
              id="weekly-chart-title"
              className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A]"
            >
              Weekly Activity
            </h2>
            <span className="text-xs text-[#404942]">Mins / Day</span>
          </div>

          <div className="grid grid-cols-7 gap-2 items-end h-40 pt-2">
            {state.weeklyActivity.map((point, idx) => {
              const barPx = Math.max(18, Math.round((point.minutes / maxWeeklyMinutes) * 100));
              const isToday = idx === state.weeklyActivity.length - 1;
              const isPeak = point.minutes >= 40;
              const barColor = isToday
                ? 'bg-[#994530]'
                : isPeak
                ? 'bg-[#286743]'
                : 'bg-[#E1F2E7]';

              return (
                <div
                  key={point.day}
                  className="flex flex-col items-center justify-end gap-1.5 h-full"
                >
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#404942] tabular-nums">
                    {point.minutes}
                  </span>
                  <div
                    className={`w-full rounded-t-lg transition-all duration-300 ${barColor}`}
                    style={{ height: `${barPx}px` }}
                    title={`${point.day}: ${point.minutes} minutes`}
                  />
                  <span
                    className={`text-xs ${
                      isToday ? 'font-bold text-[#994530]' : 'text-[#404942]'
                    }`}
                  >
                    {point.day}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Subject Progress & Daily Screen-Time Limit Manager */}
        <section
          aria-labelledby="subject-progress-title"
          className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/50 shadow-sm flex flex-col justify-between gap-4"
        >
          <h2
            id="subject-progress-title"
            className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A]"
          >
            Subject Progress &amp; Screen Limit
          </h2>

          <div className="flex flex-col gap-4">
            {/* English */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <MascotAvatar type="bear" className="w-8 h-8" />
                  <span className="text-sm font-medium text-[#1B1C1A]">English &amp; Phonics</span>
                </div>
                <span
                  data-testid="parent-english-progress"
                  className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#286743] tabular-nums"
                >
                  {state.englishProgress}%
                </span>
              </div>
              <div
                className="w-full h-3.5 rounded-full bg-[#E1F2E7] overflow-hidden"
                role="progressbar"
                aria-valuenow={state.englishProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`English progress ${state.englishProgress}%`}
              >
                <div
                  className="h-full rounded-full bg-[#286743] transition-all duration-300"
                  style={{ width: `${state.englishProgress}%` }}
                />
              </div>
            </div>

            {/* Pre-Math */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <MascotAvatar type="bunny" className="w-8 h-8" />
                  <span className="text-sm font-medium text-[#1B1C1A]">Pre-Math &amp; Counting</span>
                </div>
                <span
                  data-testid="parent-math-progress"
                  className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#00628D] tabular-nums"
                >
                  {state.mathProgress}%
                </span>
              </div>
              <div
                className="w-full h-3.5 rounded-full bg-[#E2F2FD] overflow-hidden"
                role="progressbar"
                aria-valuenow={state.mathProgress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Pre-Math progress ${state.mathProgress}%`}
              >
                <div
                  className="h-full rounded-full bg-[#00628D] transition-all duration-300"
                  style={{ width: `${state.mathProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Daily Screen-Time Limit Selector: 15, 20, 30, 45 mins */}
          <div className="pt-3 border-t border-[#EAE8E5] flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#1B1C1A]">
                Daily Goal / Screen-Time Limit
              </span>
              <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#286743] tabular-nums">
                Today: {state.todayMinutes} / {state.dailyGoalMinutes}m
              </span>
            </div>
            <div
              className="grid grid-cols-4 gap-1.5"
              role="group"
              aria-label="Daily screen-time limit minutes"
            >
              {[15, 20, 30, 45].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  data-testid={`limit-btn-${mins}`}
                  onClick={() => {
                    playTapSound(state.soundEnabled);
                    onUpdateDailyGoal(mins);
                  }}
                  aria-pressed={state.dailyGoalMinutes === mins}
                  className={`min-h-[40px] px-2 rounded-full text-xs font-[family-name:var(--font-mono)] font-bold tabular-nums transition-colors cursor-pointer ${
                    state.dailyGoalMinutes === mins
                      ? 'bg-[#286743] text-white shadow-sm'
                      : 'bg-[#F5F3F0] text-[#404942] hover:bg-[#EAE8E5]'
                  }`}
                >
                  {mins}m
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Custom Exercise Creator: Manage Lessons / Add Exercise */}
      <section
        aria-labelledby="custom-builder-title"
        className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/50 shadow-sm flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="custom-builder-title"
              className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A]"
            >
              Manage Lessons / Add Exercise
            </h2>
            <p className="text-xs text-[#404942]">
              Create custom vocabulary matching or counting questions saved for {state.childName}.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#E1F2E7] text-[#286743] font-[family-name:var(--font-mono)] text-xs font-bold tabular-nums">
            {state.customExercises.length} Custom
          </span>
        </div>

        {/* Builder Type Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F5F3F0] border border-[#C0C9BF]/40">
          <button
            type="button"
            onClick={() => {
              setBuilderKind('vocabulary');
              setBuilderError(null);
            }}
            className={`min-h-[44px] rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              builderKind === 'vocabulary'
                ? 'bg-[#286743] text-white shadow-sm'
                : 'text-[#404942] hover:text-[#1B1C1A]'
            }`}
          >
            Vocabulary Matching
          </button>
          <button
            type="button"
            onClick={() => {
              setBuilderKind('math');
              setBuilderError(null);
            }}
            className={`min-h-[44px] rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              builderKind === 'math'
                ? 'bg-[#00628D] text-white shadow-sm'
                : 'text-[#404942] hover:text-[#1B1C1A]'
            }`}
          >
            Counting &amp; Pre-Math
          </button>
        </div>

        <form onSubmit={handleSaveCustomExercise} className="flex flex-col gap-3">
          {/* Difficulty Selector for Custom Exercise */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#1B1C1A]">Age Level</span>
            <div className="grid grid-cols-2 gap-1.5">
              {(['easy', 'medium'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setBuilderDifficulty(level)}
                  className={`min-h-[34px] px-3 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    builderDifficulty === level
                      ? 'bg-[#286743] text-white'
                      : 'bg-[#F5F3F0] text-[#404942] hover:bg-[#EAE8E5]'
                  }`}
                >
                  {level === 'easy' ? 'Easy (4–5 yrs)' : 'Medium (6–8 yrs)'}
                </button>
              ))}
            </div>
          </div>

          {builderKind === 'vocabulary' ? (
            <>
              <div className="flex flex-col gap-1">
                <label htmlFor="custom-vocab-word" className="text-xs font-medium text-[#1B1C1A]">
                  English Word
                </label>
                <input
                  id="custom-vocab-word"
                  type="text"
                  maxLength={24}
                  value={vocabWord}
                  onChange={(e) => setVocabWord(e.target.value)}
                  placeholder="e.g. Strawberry"
                  className="min-h-[44px] px-3.5 rounded-2xl bg-[#FAF8F5] border border-[#C0C9BF] text-sm text-[#1B1C1A] focus:outline-none focus:border-[#286743]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#1B1C1A]">Pick Cute SVG Icon</span>
                <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5">
                  {ICON_CHOICES.map((icon) => {
                    const selected = vocabIcon === icon.id;
                    return (
                      <button
                        key={icon.id}
                        type="button"
                        onClick={() => setVocabIcon(icon.id)}
                        aria-label={`Choose ${icon.label} icon`}
                        aria-pressed={selected}
                        title={icon.label}
                        className={`h-11 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#E1F2E7] border-2 border-[#286743] scale-105'
                            : 'bg-[#FAF8F5] border-[#C0C9BF]/70 hover:border-[#286743]'
                        }`}
                      >
                        <PictureIllustration id={icon.id} className="w-7 h-7" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2 flex flex-col gap-1">
                  <label htmlFor="custom-math-prompt" className="text-xs font-medium text-[#1B1C1A]">
                    Question Prompt
                  </label>
                  <input
                    id="custom-math-prompt"
                    type="text"
                    maxLength={60}
                    value={mathPrompt}
                    onChange={(e) => setMathPrompt(e.target.value)}
                    placeholder="e.g. Count the cute ducks!"
                    className="min-h-[44px] px-3.5 rounded-2xl bg-[#FAF8F5] border border-[#C0C9BF] text-sm text-[#1B1C1A] focus:outline-none focus:border-[#00628D]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="custom-math-count" className="text-xs font-medium text-[#1B1C1A]">
                    Item Count (Answer)
                  </label>
                  <input
                    id="custom-math-count"
                    type="number"
                    min={1}
                    max={9}
                    value={mathCount}
                    onChange={(e) => handleMathCountChange(Number(e.target.value) || 1)}
                    className="min-h-[44px] px-3.5 rounded-2xl bg-[#FAF8F5] border border-[#C0C9BF] font-[family-name:var(--font-mono)] text-sm font-bold text-[#1B1C1A] focus:outline-none focus:border-[#00628D]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#1B1C1A]">Pick Visual Item Icon</span>
                <div className="grid grid-cols-6 sm:grid-cols-9 gap-1.5">
                  {ICON_CHOICES.map((icon) => {
                    const selected = mathIcon === icon.id;
                    return (
                      <button
                        key={icon.id}
                        type="button"
                        onClick={() => setMathIcon(icon.id)}
                        aria-label={`Choose ${icon.label} counting icon`}
                        aria-pressed={selected}
                        title={icon.label}
                        className={`h-11 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#E2F2FD] border-2 border-[#00628D] scale-105'
                            : 'bg-[#FAF8F5] border-[#C0C9BF]/70 hover:border-[#00628D]'
                        }`}
                      >
                        <PictureIllustration id={icon.id} className="w-7 h-7" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-medium text-[#1B1C1A]">4 Multiple-Choice Options</span>
                <div className="grid grid-cols-4 gap-2">
                  {mathOptions.map((opt, idx) => (
                    <input
                      key={idx}
                      type="number"
                      min={0}
                      max={20}
                      aria-label={`Choice ${idx + 1}`}
                      value={opt}
                      onChange={(e) => {
                        const next: [string, string, string, string] = [...mathOptions] as [
                          string,
                          string,
                          string,
                          string,
                        ];
                        next[idx] = e.target.value;
                        setMathOptions(next);
                      }}
                      className="min-h-[44px] px-2 text-center rounded-2xl bg-[#FAF8F5] border border-[#C0C9BF] font-[family-name:var(--font-mono)] text-sm font-bold text-[#1B1C1A]"
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {builderError && (
            <p role="alert" className="text-xs text-[#BA1A1A] font-medium">
              {builderError}
            </p>
          )}
          {builderSuccess && (
            <p
              role="status"
              data-testid="custom-builder-success"
              className="text-xs text-[#286743] font-medium"
            >
              {builderSuccess}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              data-testid="save-custom-exercise-btn"
              className="min-h-[44px] px-5 py-2 rounded-full bg-[#286743] text-white text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#215738] active:scale-95 transition-transform cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{editingExerciseId ? 'Save Changes' : 'Add Custom Exercise'}</span>
            </button>

            {editingExerciseId && (
              <button
                type="button"
                onClick={resetBuilderForm}
                className="min-h-[44px] px-4 py-2 rounded-full bg-[#F5F3F0] border border-[#C0C9BF] text-xs font-medium text-[#404942] cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        {/* Saved Custom Exercises List */}
        {state.customExercises.length > 0 && (
          <div className="pt-2 border-t border-[#EAE8E5] flex flex-col gap-2">
            <span className="text-xs font-medium text-[#404942]">Saved Custom Exercises</span>
            <ul className="flex flex-col gap-2" data-testid="custom-exercises-list">
              {state.customExercises.map((ex) => (
                <li
                  key={ex.id}
                  className="rounded-2xl bg-[#FAF8F5] border border-[#C0C9BF]/60 px-3.5 py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[#1B1C1A] truncate">{ex.title}</div>
                    <div className="text-[11px] text-[#404942]">
                      {ex.moduleTitle} · +{ex.starsReward} ★
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStartEditCustom(ex)}
                      aria-label={`Edit ${ex.title}`}
                      className="min-h-[38px] px-3 rounded-full bg-white border border-[#C0C9BF] text-xs font-medium text-[#1B1C1A] inline-flex items-center gap-1 hover:bg-[#E1F2E7] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playTapSound(state.soundEnabled);
                        if (editingExerciseId === ex.id) resetBuilderForm();
                        onDeleteCustomExercise(ex.id);
                      }}
                      aria-label={`Delete ${ex.title}`}
                      className="min-h-[38px] px-3 rounded-full bg-white border border-[#C0C9BF] text-xs font-medium text-[#994530] inline-flex items-center gap-1 hover:bg-[#FFE8E1] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Curriculum Mastery */}
      <section
        aria-labelledby="curriculum-mastery-title"
        className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/50 shadow-sm flex flex-col gap-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2
            id="curriculum-mastery-title"
            className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A]"
          >
            Curriculum Mastery
          </h2>
          <span
            data-testid="parent-curriculum-count"
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF4CC] text-[#4A3500] font-[family-name:var(--font-mono)] text-xs font-bold tabular-nums whitespace-nowrap shrink-0"
          >
            {curriculumStats.completedCount} / {curriculumStats.totalExercises} ({curriculumStats.percentComplete}%)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CURRICULUM_MODULES.map((mod) => {
            const modExercises = allExercises.filter((ex) => ex.moduleId === mod.id);
            const modStats = curriculumStats.byModule[mod.id];
            return (
              <div
                key={mod.id}
                className="rounded-2xl bg-[#F5F3F0] p-3 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#1B1C1A]">{mod.title}</span>
                  <span className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#286743] tabular-nums">
                    {modStats.completed}/{modStats.total}
                  </span>
                </div>
                <div
                  className={`grid gap-1.5 ${
                    mod.id === 'tracing' ? 'grid-cols-6 sm:grid-cols-9' : 'grid-cols-5'
                  }`}
                >
                  {modExercises.map((ex) => {
                    const done = state.completedExerciseIds.includes(ex.id);
                    return (
                      <div
                        key={ex.id}
                        title={`Exercise ${ex.number}: ${ex.title}${done ? ' (Completed)' : ''}`}
                        className={`h-7 rounded-lg text-[10px] font-[family-name:var(--font-mono)] font-bold flex items-center justify-center gap-0.5 ${
                          done
                            ? 'bg-[#F7C948] text-[#4A3500]'
                            : 'bg-white text-[#707971] border border-[#C0C9BF]/60'
                        }`}
                      >
                        {done && <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />}
                        <span>{ex.number}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Teacher Insight & PIN / Security Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        <article className="rounded-3xl bg-[#FFF4CC] p-4 sm:p-5 border border-[#F7C948]/50 shadow-sm flex items-start gap-3.5">
          <OwlTeacherIcon className="w-14 h-14 shrink-0" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-[#4A3500]">Teacher Owl Insight</span>
            <p className="text-sm text-[#1B1C1A] leading-relaxed">{insightMessage}</p>
          </div>
        </article>

        {/* Recent Activity Log + PIN Controls */}
        <section className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/50 shadow-sm flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-[family-name:var(--font-headline)] text-xl text-[#1B1C1A]">
              Recent Activity &amp; Security
            </h2>
          </div>

          <ul className="flex flex-col divide-y divide-[#EAE8E5]">
            {state.recentActivities.slice(0, 3).map((act) => (
              <li key={act.id} className="py-2 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="font-medium text-[#1B1C1A] truncate">{act.title}</div>
                  <div className="text-[#404942]">
                    {act.subject === 'english' ? 'English' : 'Pre-Math'} · {act.completedAtLabel}
                  </div>
                </div>
                <span className="font-[family-name:var(--font-mono)] font-bold text-[#286743] tabular-nums shrink-0">
                  +{act.starsEarned} ★
                </span>
              </li>
            ))}
          </ul>

          {/* Change 4-Digit PIN Form */}
          <form onSubmit={handleSaveNewPin} className="pt-2 border-t border-[#EAE8E5] flex flex-col gap-2">
            <label htmlFor="change-parent-pin" className="text-xs font-medium text-[#1B1C1A] flex items-center gap-1">
              <KeyRound className="w-3.5 h-3.5 text-[#286743]" aria-hidden="true" />
              <span>Change 4-Digit PIN (Current: {state.parentPin})</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                id="change-parent-pin"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={newPinValue}
                onChange={(e) => setNewPinValue(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="New 4-digit PIN"
                className="flex-1 min-h-[40px] px-3 rounded-full bg-[#FAF8F5] border border-[#C0C9BF] font-[family-name:var(--font-mono)] text-xs font-bold text-[#1B1C1A]"
              />
              <button
                type="submit"
                data-testid="save-new-pin-btn"
                className="min-h-[40px] px-4 rounded-full bg-[#286743] text-white text-xs font-medium whitespace-nowrap cursor-pointer"
              >
                Update PIN
              </button>
            </div>
            {pinChangeError && <p role="alert" className="text-xs text-[#BA1A1A]">{pinChangeError}</p>}
            {pinSavedMsg && <p role="status" className="text-xs text-[#286743] font-medium">{pinSavedMsg}</p>}
          </form>

          <div className="pt-2 border-t border-[#EAE8E5] flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={onTogglePinProtection}
              className="min-h-[40px] px-3 py-1.5 rounded-full bg-[#F5F3F0] border border-[#C0C9BF] text-xs font-medium text-[#1B1C1A] inline-flex items-center gap-1.5 hover:bg-[#EAE8E5] cursor-pointer"
            >
              {state.parentPinEnabled ? (
                <>
                  <Lock className="w-3.5 h-3.5 text-[#286743]" aria-hidden="true" />
                  <span>PIN Lock: On</span>
                </>
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5 text-[#404942]" aria-hidden="true" />
                  <span>PIN Lock: Off</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onResetProgress}
              className="min-h-[40px] px-3 py-1.5 rounded-full bg-white border border-[#C0C9BF] text-xs font-medium text-[#994530] inline-flex items-center gap-1.5 hover:bg-[#FFE8E1] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </section>
      </div>

      {/* Data Backup & Restore (JSON Export / Import) */}
      <section
        aria-labelledby="backup-restore-title"
        className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/50 shadow-sm flex flex-col gap-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="backup-restore-title"
              className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A]"
            >
              Data Backup &amp; Restore
            </h2>
            <p className="text-xs text-[#404942]">
              Save stars, stickers, custom lessons, and progress to a JSON file or restore anytime.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            data-testid="export-json-btn"
            onClick={handleExportBackup}
            className="min-h-[44px] px-4 py-2 rounded-full bg-[#E1F2E7] border border-[#286743]/30 text-[#286743] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#d1ebd9] active:scale-95 transition-transform cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export Progress (JSON)</span>
          </button>

          <button
            type="button"
            data-testid="import-json-btn"
            onClick={() => {
              playTapSound(state.soundEnabled);
              importInputRef.current?.click();
            }}
            className="min-h-[44px] px-4 py-2 rounded-full bg-[#E2F2FD] border border-[#00628D]/30 text-[#00628D] text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#cfe8fa] active:scale-95 transition-transform cursor-pointer"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Import Progress</span>
          </button>

          <input
            ref={importInputRef}
            type="file"
            accept=".json,application/json"
            data-testid="import-json-input"
            aria-label="Import WoodlandSprout JSON backup file"
            onChange={handleImportFileChange}
            className="hidden"
          />
        </div>

        {backupStatus && (
          <p role="status" data-testid="backup-status" className="text-xs font-medium text-[#286743]">
            {backupStatus}
          </p>
        )}
        {backupError && (
          <p role="alert" data-testid="backup-error" className="text-xs font-medium text-[#BA1A1A]">
            {backupError}
          </p>
        )}
      </section>
    </div>
  );
};

