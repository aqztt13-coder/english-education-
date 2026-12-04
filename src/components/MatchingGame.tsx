import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Volume2, Check } from 'lucide-react';
import type { Exercise, LetterCaseItem, WordMatchItem } from '../data/lessonsData';
import { checkPairMatch } from '../utils/learningState';
import {
  getRandomEncouragementPhrase,
  getRandomTryAgainPhrase,
  playCelebrationFanfare,
  playMatchSuccessChime,
  playTapSound,
  playTryAgainBoop,
  speakText,
} from '../utils/audio';
import { CheerfulSquirrel, PictureIllustration } from './Mascots';

interface MatchingGameProps {
  exercise: Exercise;
  soundEnabled: boolean;
  onRoundComplete: (exercise: Exercise) => void;
  resetSignal: number;
}

interface LineCoord {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke: string;
}

const COLOR_STYLES = {
  sage: {
    card: 'bg-sage-soft border-light-primary',
    dot: 'bg-light-primary',
    stroke: '#286743',
    text: 'text-light-primary',
  },
  sky: {
    card: 'bg-sky-soft border-light-tertiary',
    dot: 'bg-light-tertiary',
    stroke: '#00628D',
    text: 'text-light-tertiary',
  },
  coral: {
    card: 'bg-coral-soft border-light-secondary',
    dot: 'bg-light-secondary',
    stroke: '#994530',
    text: 'text-light-secondary',
  },
};

export const MatchingGame: React.FC<MatchingGameProps> = ({
  exercise,
  soundEnabled,
  onRoundComplete,
  resetSignal,
}) => {
  const variant = exercise.type === 'word-match' ? 'pictures' : 'cases';
  const wordItems: WordMatchItem[] = exercise.wordMatchItems ?? [];
  const caseItems: LetterCaseItem[] = exercise.caseMatchItems ?? [];
  const items = variant === 'pictures' ? wordItems : caseItems;

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mismatchId, setMismatchId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>(
    variant === 'pictures'
      ? 'Tap a word on the left, then tap its matching picture!'
      : 'Tap a big letter on the left, then tap its little match!'
  );
  const [lines, setLines] = useState<LineCoord[]>([]);

  const boardRef = useRef<HTMLDivElement | null>(null);
  const leftDotRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const rightDotRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  // Deterministic right-hand shuffle per exercise so left & right aren't directly across
  const rightOrderIds = useMemo(() => {
    if (items.length === 3) {
      return exercise.number % 2 === 1
        ? [items[2].id, items[0].id, items[1].id]
        : [items[1].id, items[2].id, items[0].id];
    }
    return items.map((i) => i.id).reverse();
  }, [items, exercise.number]);

  // Reset board when exercise or resetSignal changes
  useEffect(() => {
    setSelectedLeftId(null);
    setMatchedIds([]);
    setMismatchId(null);
    setLines([]);
    setStatusMessage(
      variant === 'pictures'
        ? 'Tap a word on the left, then tap its matching picture!'
        : 'Tap a big letter on the left, then tap its little match!'
    );
  }, [exercise.id, variant, resetSignal]);

  // Recompute SVG connector lines whenever matchedIds or layout changes
  const computeLines = () => {
    const boardEl = boardRef.current;
    if (!boardEl) return;
    const boardRect = boardEl.getBoundingClientRect();

    const nextLines: LineCoord[] = [];
    for (const id of matchedIds) {
      const leftDot = leftDotRefs.current[id];
      const rightDot = rightDotRefs.current[id];
      const item = items.find((entry) => entry.id === id);
      if (!leftDot || !rightDot || !item) continue;

      const lRect = leftDot.getBoundingClientRect();
      const rRect = rightDot.getBoundingClientRect();

      nextLines.push({
        id,
        x1: lRect.left + lRect.width / 2 - boardRect.left,
        y1: lRect.top + lRect.height / 2 - boardRect.top,
        x2: rRect.left + rRect.width / 2 - boardRect.left,
        y2: rRect.top + rRect.height / 2 - boardRect.top,
        stroke: COLOR_STYLES[item.colorScheme].stroke,
      });
    }
    setLines(nextLines);
  };

  useLayoutEffect(() => {
    computeLines();
    const observer = new ResizeObserver(() => computeLines());
    if (boardRef.current) observer.observe(boardRef.current);
    window.addEventListener('resize', computeLines);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', computeLines);
    };
  }, [matchedIds, exercise.id]);

  const handleSelectLeft = (id: string) => {
    if (matchedIds.includes(id)) return;
    playTapSound(soundEnabled);
    setSelectedLeftId(id);
    setMismatchId(null);

    if (variant === 'pictures') {
      const item = wordItems.find((w) => w.id === id);
      if (item) {
        speakText(item.word, soundEnabled);
        setStatusMessage(`Now find the picture for "${item.word}"!`);
      }
    } else {
      const item = caseItems.find((c) => c.id === id);
      if (item) {
        speakText(`Big ${item.upper}`, soundEnabled);
        setStatusMessage(`Now find little "${item.lower}"!`);
      }
    }
  };

  const handleSelectRight = (rightId: string) => {
    if (matchedIds.includes(rightId)) return;
    if (!selectedLeftId) {
      playTapSound(soundEnabled);
      const msg =
        variant === 'pictures'
          ? 'First tap a word on the left side!'
          : 'First tap a big letter on the left side!';
      setStatusMessage(msg);
      speakText(msg, soundEnabled);
      return;
    }

    if (checkPairMatch(selectedLeftId, rightId)) {
      const nextMatched = [...matchedIds, rightId];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      setMismatchId(null);

      if (variant === 'pictures') {
        const item = wordItems.find((w) => w.id === rightId);
        if (item) {
          speakText(item.phonicsHint, soundEnabled);
        }
      } else {
        const item = caseItems.find((c) => c.id === rightId);
        if (item) {
          speakText(item.phonicsSpeech, soundEnabled);
        }
      }

      if (nextMatched.length === items.length) {
        const praise = getRandomEncouragementPhrase();
        playCelebrationFanfare(soundEnabled);
        setStatusMessage(`${praise} All pairs matched!`);
        speakText(`${praise} You matched them all!`, soundEnabled);
        onRoundComplete(exercise);
      } else {
        const praise = getRandomEncouragementPhrase();
        playMatchSuccessChime(soundEnabled);
        setStatusMessage(`${praise} Keep going!`);
      }
    } else {
      const hint = getRandomTryAgainPhrase();
      playTryAgainBoop(soundEnabled);
      setMismatchId(rightId);
      setStatusMessage(hint);
      speakText(hint, soundEnabled);
      setTimeout(() => setMismatchId(null), 500);
    }
  };

  const handleSpeakInstructions = () => {
    playTapSound(soundEnabled);
    if (variant === 'pictures') {
      speakText(
        `${exercise.title}. Tap a word on the left, then tap the matching picture on the right!`,
        soundEnabled
      );
    } else {
      speakText(
        `${exercise.title}. Match each big uppercase letter to its little lowercase letter!`,
        soundEnabled
      );
    }
  };

  return (
    <section
      aria-label={exercise.title}
      className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/60 shadow-sm flex flex-col gap-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A] leading-tight">
            {exercise.title}
          </h2>
          <p className="text-sm text-[#404942] mt-0.5">{statusMessage}</p>
        </div>
        <button
          type="button"
          onClick={handleSpeakInstructions}
          aria-label="Listen to instructions"
          className="w-11 h-11 rounded-full bg-[#E2F2FD] text-[#00628D] flex items-center justify-center shrink-0 hover:bg-[#cde8fb] active:scale-95 transition-transform cursor-pointer"
        >
          <Volume2 className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Matching Board */}
      <div
        ref={boardRef}
        className="no-select-touch relative grid grid-cols-[1fr_50px_1fr] sm:grid-cols-[1fr_80px_1fr] items-center gap-2 py-1"
      >
        {/* SVG Connecting Lines Layer */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full z-0"
          aria-hidden="true"
        >
          {lines.map((line) => {
            const dx = Math.abs(line.x2 - line.x1) * 0.45;
            const d = `M ${line.x1} ${line.y1} C ${line.x1 + dx} ${line.y1}, ${line.x2 - dx} ${line.y2}, ${line.x2} ${line.y2}`;
            return (
              <path
                key={line.id}
                d={d}
                fill="none"
                stroke={line.stroke}
                strokeWidth="4"
                strokeDasharray="7 6"
                strokeLinecap="round"
              />
            );
          })}
        </svg>

        {/* Left Column */}
        <div className="flex flex-col gap-3 z-10">
          {items.map((item) => {
            const style = COLOR_STYLES[item.colorScheme];
            const isSelected = selectedLeftId === item.id;
            const isMatched = matchedIds.includes(item.id);
            const labelText =
              variant === 'pictures'
                ? (item as WordMatchItem).word
                : (item as LetterCaseItem).upper;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectLeft(item.id)}
                disabled={isMatched}
                aria-pressed={isSelected}
                aria-label={
                  variant === 'pictures'
                    ? `Word ${labelText}${isMatched ? ', matched' : ''}`
                    : `Uppercase letter ${labelText}${isMatched ? ', matched' : ''}`
                }
                className={`no-select-touch min-h-[76px] rounded-2xl border-2 px-3 sm:px-4 flex items-center justify-between gap-1.5 shadow-sm transition-all cursor-pointer ${
                  style.card
                } ${
                  isSelected
                    ? 'ring-4 ring-[#F7C948] scale-[1.03]'
                    : isMatched
                    ? 'opacity-90'
                    : 'hover:-translate-y-0.5 active:scale-95'
                }`}
              >
                <span
                  className={`font-[family-name:var(--font-headline)] leading-tight ${
                    variant === 'pictures'
                      ? labelText.length > 7
                        ? 'text-lg sm:text-xl text-[#1B1C1A]'
                        : 'text-2xl text-[#1B1C1A]'
                      : `text-4xl ${style.text}`
                  }`}
                >
                  {labelText}
                </span>
                <span className="flex items-center gap-1 shrink-0">
                  {isMatched && <Check className="w-4 h-4 text-[#286743]" aria-hidden="true" />}
                  <span
                    ref={(el) => {
                      leftDotRefs.current[item.id] = el;
                    }}
                    className={`w-3.5 h-3.5 rounded-full ${style.dot} shrink-0`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {/* Center Spacer for Bezier Lines */}
        <div className="h-full" aria-hidden="true" />

        {/* Right Column */}
        <div className="flex flex-col gap-3 z-10">
          {rightOrderIds.map((id) => {
            const item = items.find((entry) => entry.id === id)!;
            const style = COLOR_STYLES[item.colorScheme];
            const isMatched = matchedIds.includes(item.id);
            const isMismatch = mismatchId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectRight(item.id)}
                disabled={isMatched}
                aria-label={
                  variant === 'pictures'
                    ? `Picture of ${(item as WordMatchItem).word}${isMatched ? ', matched' : ''}`
                    : `Lowercase letter ${(item as LetterCaseItem).lower}${isMatched ? ', matched' : ''}`
                }
                className={`no-select-touch min-h-[76px] rounded-2xl border-2 px-3 sm:px-4 flex items-center justify-between shadow-sm transition-all cursor-pointer ${
                  isMatched
                    ? `${style.card}`
                    : isMismatch
                    ? 'bg-[#FFDAD6] border-[#BA1A1A] -translate-x-1'
                    : 'bg-[#F5F3F0] border-[#C0C9BF] hover:border-[#286743] active:scale-95'
                }`}
              >
                <span
                  ref={(el) => {
                    rightDotRefs.current[item.id] = el;
                  }}
                  className={`w-3.5 h-3.5 rounded-full ${
                    isMatched ? style.dot : 'bg-[#707971]'
                  } shrink-0`}
                  aria-hidden="true"
                />
                {variant === 'pictures' ? (
                  <div className="mx-auto flex items-center justify-center">
                    <PictureIllustration
                      id={(item as WordMatchItem).illustration}
                      className="w-12 h-12"
                    />
                  </div>
                ) : (
                  <span
                    className={`mx-auto font-[family-name:var(--font-headline)] text-4xl ${
                      isMatched ? style.text : 'text-[#1B1C1A]'
                    }`}
                  >
                    {(item as LetterCaseItem).lower}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {matchedIds.length === items.length && (
        <div
          data-testid="matching-complete-banner"
          className="rounded-2xl bg-[#E1F2E7] border border-[#286743]/25 p-3.5 flex items-center gap-3 animate-gentle-pop"
        >
          <CheerfulSquirrel className="w-14 h-14 shrink-0" />
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-headline)] text-lg text-[#286743] leading-tight">
              All Pairs Matched!
            </span>
            <p className="text-xs text-[#404942]">
              Squirrel is cheering for you — tap Next Exercise to keep going!
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
