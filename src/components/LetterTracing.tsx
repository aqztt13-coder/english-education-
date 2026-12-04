import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Eraser, CheckCircle2, Check } from 'lucide-react';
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

interface LetterTracingProps {
  exercise: Exercise;
  moduleExercises: Exercise[];
  completedExerciseIds: string[];
  soundEnabled: boolean;
  onRoundComplete: (exercise: Exercise) => void;
  onSelectExercise: (exerciseId: string) => void;
  resetSignal: number;
}

const PEN_COLORS = [
  { id: 'sage', label: 'Sage Green', hex: '#286743', swatchClass: 'bg-[#286743]' },
  { id: 'sky', label: 'Sky Blue', hex: '#00628D', swatchClass: 'bg-[#00628D]' },
  { id: 'coral', label: 'Coral Red', hex: '#994530', swatchClass: 'bg-[#994530]' },
];

export const LetterTracing: React.FC<LetterTracingProps> = ({
  exercise,
  moduleExercises,
  completedExerciseIds,
  soundEnabled,
  onRoundComplete,
  onSelectExercise,
  resetSignal,
}) => {
  const challenge = exercise.tracingData!;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [penColor, setPenColor] = useState<string>(PEN_COLORS[0].hex);
  const [strokePointsCount, setStrokePointsCount] = useState<number>(0);
  const [completedThisLetter, setCompletedThisLetter] = useState<boolean>(false);
  const [hintText, setHintText] = useState<string>(
    `Trace "${challenge.character}" along the numbered stroke guides!`
  );

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokePointsCount(0);
    setCompletedThisLetter(false);
    setHintText(`Trace "${challenge.character}" along the numbered stroke guides!`);
  };

  useEffect(() => {
    clearCanvas();
  }, [exercise.id, resetSignal]);

  const getRelativePoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // ignore pointer capture failure in synthetic/restricted WebViews
    }
    const point = getRelativePoint(e);
    isDrawingRef.current = true;
    lastPointRef.current = point;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = penColor;
    ctx.beginPath();
    ctx.arc(point.x, point.y, 7, 0, Math.PI * 2);
    ctx.fill();
    setStrokePointsCount((c) => c + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const point = getRelativePoint(e);
    const prev = lastPointRef.current ?? point;

    ctx.strokeStyle = penColor;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPointRef.current = point;
    setStrokePointsCount((c) => c + 1);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    try {
      canvasRef.current?.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if not captured
    }
  };

  const handleSpeakPhonics = () => {
    playTapSound(soundEnabled);
    speakText(challenge.speechText, soundEnabled, 0.88);
  };

  const handleFinishTracing = () => {
    if (strokePointsCount < 4) {
      playTryAgainBoop(soundEnabled);
      const hint = getRandomTryAgainPhrase();
      const msg = `${hint} Draw on "${challenge.character}" first!`;
      setHintText(msg);
      speakText(msg, soundEnabled);
      return;
    }
    if (!completedThisLetter) {
      const praise = getRandomEncouragementPhrase();
      setCompletedThisLetter(true);
      playCelebrationFanfare(soundEnabled);
      speakText(`${praise} ${challenge.speechText}!`, soundEnabled);
      setHintText(`${praise} You traced ${challenge.character} for ${challenge.word}!`);
      onRoundComplete(exercise);
    }
  };

  return (
    <section
      aria-label={`Trace ${challenge.character}`}
      className="rounded-3xl bg-white p-4 sm:p-5 border border-[#C0C9BF]/60 shadow-sm flex flex-col gap-4"
    >
      {/* Top Row: Character Title & Phonics Audio */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-[#FFF4CC] flex items-center justify-center shrink-0">
            <PictureIllustration id={challenge.illustration} className="w-8 h-8" />
          </div>
          <div className="min-w-0">
            <h2 className="font-[family-name:var(--font-headline)] text-2xl text-[#1B1C1A] leading-tight">
              Trace {challenge.character} — {challenge.word}
            </h2>
            <p className="text-xs text-[#404942]">{hintText}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSpeakPhonics}
          aria-label={`Hear ${challenge.speechText}`}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-full bg-[#E2F2FD] text-[#00628D] text-xs font-medium hover:bg-[#d0eafc] active:scale-95 transition-transform shrink-0 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" aria-hidden="true" />
          <span>{challenge.speechText}</span>
        </button>
      </div>

      {/* Character Selector Pills (A–Z) with Golden Checkmark Badges */}
      <div className="flex flex-col gap-2.5">
        <div
          className="grid grid-cols-7 sm:grid-cols-9 gap-1.5"
          role="group"
          aria-label="Choose letter to trace"
        >
          {moduleExercises.map((item) => {
            const letter = item.tracingData?.character ?? '';
            const word = item.tracingData?.word ?? '';
            const active = item.id === exercise.id;
            const isDone = completedExerciseIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`exercise-level-btn-${item.id}`}
                onClick={() => {
                  playTapSound(soundEnabled);
                  onSelectExercise(item.id);
                }}
                aria-label={`Select ${letter} for ${word}${isDone ? ', completed' : ''}`}
                aria-pressed={active}
                className={`no-select-touch relative min-h-[40px] rounded-xl font-[family-name:var(--font-headline)] text-lg flex items-center justify-center border transition-transform cursor-pointer ${
                  active
                    ? 'bg-[#286743] text-white border-[#286743] shadow-sm'
                    : 'bg-[#F5F3F0] text-[#1B1C1A] border-[#C0C9BF] hover:border-[#286743]'
                }`}
              >
                {letter}
                {isDone && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#F7C948] border border-white text-[#4A3500] flex items-center justify-center shadow-sm"
                  >
                    <Check className="w-2 h-2 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Pen Color Swatches */}
        <div className="flex items-center gap-1.5" role="group" aria-label="Pen color">
          {PEN_COLORS.map((color) => {
            const active = penColor === color.hex;
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => setPenColor(color.hex)}
                aria-label={`Use ${color.label} crayon`}
                aria-pressed={active}
                className={`w-8 h-8 rounded-full ${color.swatchClass} transition-transform cursor-pointer ${
                  active ? 'ring-3 ring-[#F7C948] scale-110' : 'opacity-75 hover:opacity-100'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Tracing Canvas Stage */}
      <div className="touch-canvas relative mx-auto w-full max-w-[280px] aspect-[11/10] rounded-2xl bg-[#F5F3F0] border-2 border-dashed border-[#C0C9BF] overflow-hidden flex items-center justify-center">
        {/* Dotted SVG Guide underneath Canvas */}
        <svg
          viewBox="0 0 220 200"
          className="pointer-events-none absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {/* Baseline rule */}
          <line x1="20" y1="172" x2="200" y2="172" stroke="#DCE5DB" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="20" y1="100" x2="200" y2="100" stroke="#DCE5DB" strokeWidth="2" strokeDasharray="4 4" />
          {challenge.strokes.map((stroke) => (
            <g key={stroke.stepNumber}>
              {stroke.type === 'line' ? (
                <line
                  x1={stroke.x1}
                  y1={stroke.y1}
                  x2={stroke.x2}
                  y2={stroke.y2}
                  stroke={stroke.colorClass}
                  strokeWidth="8"
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                  opacity="0.45"
                />
              ) : (
                <path
                  d={stroke.d}
                  fill="none"
                  stroke={stroke.colorClass}
                  strokeWidth="8"
                  strokeDasharray="10 10"
                  strokeLinecap="round"
                  opacity="0.45"
                />
              )}
              <circle cx={stroke.badgeX} cy={stroke.badgeY} r="12" fill={stroke.colorClass} />
              <text
                x={stroke.badgeX}
                y={stroke.badgeY + 4}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="12"
                fontFamily="Space Mono, monospace"
                fontWeight="700"
              >
                {stroke.stepNumber}
              </text>
            </g>
          ))}
        </svg>

        {/* Drawing HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          width={440}
          height={400}
          data-testid="letter-tracing-canvas"
          aria-label={`Drawing canvas for tracing ${challenge.character}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="touch-canvas relative z-10 w-full h-full touch-none cursor-crosshair"
        />
      </div>

      {/* Controls: Clear & Complete */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={() => {
            playTapSound(soundEnabled);
            clearCanvas();
          }}
          className="col-span-1 min-h-[48px] rounded-full bg-[#F5F3F0] border border-[#C0C9BF] text-[#1B1C1A] text-sm font-medium inline-flex items-center justify-center gap-1.5 hover:bg-[#EAE8E5] active:scale-95 transition-transform cursor-pointer"
        >
          <Eraser className="w-4 h-4" aria-hidden="true" />
          <span>Clear</span>
        </button>

        <button
          type="button"
          onClick={handleFinishTracing}
          className={`col-span-2 min-h-[48px] rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all cursor-pointer ${
            completedThisLetter
              ? 'bg-[#E1F2E7] text-[#286743] border-2 border-[#286743]'
              : 'bg-[#286743] text-white hover:bg-[#215738]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>{completedThisLetter ? 'Traced! +10 Stars Earned' : 'Done Tracing (+10 ★)'}</span>
        </button>
      </div>
    </section>
  );
};
