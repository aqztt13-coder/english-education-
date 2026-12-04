import React, { useEffect, useState } from 'react';
import { Volume2, Plus, Minus, Equal } from 'lucide-react';
import type { Exercise } from '../data/lessonsData';
import {
  getRandomEncouragementPhrase,
  getRandomTryAgainPhrase,
  playCelebrationFanfare,
  playTapSound,
  playTryAgainBoop,
  speakText,
} from '../utils/audio';
import { PictureIllustration } from './Mascots';

interface MathCountingGameProps {
  exercise: Exercise;
  soundEnabled: boolean;
  resetSignal: number;
  onRoundComplete: (exercise: Exercise) => void;
}

export const MathCountingGame: React.FC<MathCountingGameProps> = ({
  exercise,
  soundEnabled,
  resetSignal,
  onRoundComplete,
}) => {
  const question = exercise.mathData!;
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [wrongOption, setWrongOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string>('Count carefully and tap the right number!');

  useEffect(() => {
    setSelectedOption(null);
    setIsCorrect(false);
    setWrongOption(null);
    setFeedback('Count carefully and tap the right number!');
  }, [exercise.id, resetSignal]);

  const handleChooseOption = (num: number) => {
    if (isCorrect) return;
    setSelectedOption(num);

    if (num === question.answer) {
      const praise = getRandomEncouragementPhrase();
      setIsCorrect(true);
      setWrongOption(null);
      playCelebrationFanfare(soundEnabled);
      speakText(`${praise} ${question.answer} is right!`, soundEnabled);
      setFeedback(`${praise} ${question.answer} is right!`);
      onRoundComplete(exercise);
    } else {
      const hint = getRandomTryAgainPhrase();
      playTryAgainBoop(soundEnabled);
      setWrongOption(num);
      speakText(hint, soundEnabled);
      setFeedback(`${hint} Not ${num} — let's count again!`);
    }
  };

  const renderGroup = (count: number, keyPrefix: string, faded = false) => {
    const compact = count > 5;
    return (
      <div className="flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: count }).map((_, idx) => (
          <div
            key={`${keyPrefix}-${idx}`}
            className={`${
              compact ? 'w-11 h-11' : 'w-12 h-12'
            } rounded-2xl bg-white shadow-sm flex items-center justify-center transition-transform ${
              faded ? 'opacity-45 scale-90 line-through' : 'hover:scale-105'
            }`}
          >
            <PictureIllustration
              id={question.illustration}
              className={compact ? 'w-8 h-8' : 'w-9 h-9'}
            />
          </div>
        ))}
      </div>
    );
  };

  return (
    <section
      aria-label={exercise.title}
      className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/60 shadow-sm flex flex-col gap-4"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A] leading-tight">
            {question.prompt}
          </h2>
          <p className="text-sm text-[#404942] mt-0.5">{feedback}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            playTapSound(soundEnabled);
            speakText(question.speechPrompt, soundEnabled);
          }}
          aria-label="Hear math question"
          className="w-11 h-11 rounded-full bg-[#E2F2FD] text-[#00628D] flex items-center justify-center shrink-0 hover:bg-[#d0eafc] active:scale-95 transition-transform cursor-pointer"
        >
          <Volume2 className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Visual Counting / Equation Stage */}
      <div className="rounded-2xl bg-[#FFF4CC]/75 border border-[#F7C948]/50 p-4 flex flex-col items-center justify-center gap-3 min-h-[132px]">
        {question.kind === 'count' && renderGroup(question.leftCount, 'count')}

        {question.kind === 'add' && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {renderGroup(question.leftCount, 'left')}
            <span
              className="w-9 h-9 rounded-full bg-[#286743] text-white flex items-center justify-center shadow-sm"
              aria-label="plus"
            >
              <Plus className="w-5 h-5" />
            </span>
            {renderGroup(question.rightCount ?? 0, 'right')}
            <span
              className="w-9 h-9 rounded-full bg-[#00628D] text-white flex items-center justify-center shadow-sm"
              aria-label="equals"
            >
              <Equal className="w-5 h-5" />
            </span>
            <span className="w-11 h-11 rounded-2xl bg-white border-2 border-dashed border-[#00628D] font-[family-name:var(--font-mono)] text-xl font-bold text-[#00628D] flex items-center justify-center tabular-nums">
              {isCorrect ? question.answer : '?'}
            </span>
          </div>
        )}

        {question.kind === 'subtract' && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {renderGroup(question.leftCount, 'sub-left')}
            <span
              className="w-9 h-9 rounded-full bg-[#994530] text-white flex items-center justify-center shadow-sm"
              aria-label="minus"
            >
              <Minus className="w-5 h-5" />
            </span>
            {renderGroup(question.rightCount ?? 0, 'sub-right', true)}
            <span
              className="w-9 h-9 rounded-full bg-[#00628D] text-white flex items-center justify-center shadow-sm"
              aria-label="equals"
            >
              <Equal className="w-5 h-5" />
            </span>
            <span className="w-11 h-11 rounded-2xl bg-white border-2 border-dashed border-[#00628D] font-[family-name:var(--font-mono)] text-xl font-bold text-[#00628D] flex items-center justify-center tabular-nums">
              {isCorrect ? question.answer : '?'}
            </span>
          </div>
        )}
      </div>

      {/* Clickable Number Options */}
      <div className="grid grid-cols-4 gap-2.5" role="group" aria-label="Number answer choices">
        {question.options.map((num) => {
          const chosenCorrect = isCorrect && num === question.answer;
          const chosenWrong = wrongOption === num && selectedOption === num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => handleChooseOption(num)}
              aria-label={`Answer ${num}`}
              aria-pressed={selectedOption === num}
              className={`min-h-[54px] rounded-2xl font-[family-name:var(--font-mono)] text-2xl font-bold tabular-nums transition-all cursor-pointer active:scale-95 ${
                chosenCorrect
                  ? 'bg-[#E1F2E7] border-2 border-[#286743] text-[#286743] shadow-sm scale-[1.03]'
                  : chosenWrong
                  ? 'bg-[#FFDAD6] border-2 border-[#BA1A1A] text-[#93000A]'
                  : 'bg-[#F5F3F0] border border-[#C0C9BF] text-[#1B1C1A] hover:border-[#00628D] hover:bg-[#E2F2FD]/50'
              }`}
            >
              {num}
            </button>
          );
        })}
      </div>
    </section>
  );
};
