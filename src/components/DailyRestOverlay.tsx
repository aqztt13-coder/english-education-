import React, { useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import { SleepyWoodlandBear } from './Mascots';
import { verifyParentPin } from '../utils/learningState';
import { playCelebrationFanfare, playTapSound, playTryAgainBoop } from '../utils/audio';

interface DailyRestOverlayProps {
  todayMinutes: number;
  dailyGoalMinutes: number;
  parentPin: string;
  soundEnabled: boolean;
  onOverrideSuccess: () => void;
  onOpenParentDashboard: () => void;
}

export const DailyRestOverlay: React.FC<DailyRestOverlayProps> = ({
  todayMinutes,
  dailyGoalMinutes,
  parentPin,
  soundEnabled,
  onOverrideSuccess,
  onOpenParentDashboard,
}) => {
  const [showPinPad, setShowPinPad] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const handleDigit = (digit: string) => {
    playTapSound(soundEnabled);
    setPinError(false);
    const next = (pinInput + digit).slice(0, 4);
    setPinInput(next);
    if (next.length === 4) {
      if (verifyParentPin(next, parentPin)) {
        playCelebrationFanfare(soundEnabled);
        setPinInput('');
        onOverrideSuccess();
      } else {
        playTryAgainBoop(soundEnabled);
        setPinError(true);
        setTimeout(() => setPinInput(''), 450);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-rest-heading"
      data-testid="daily-rest-overlay"
      className="fixed inset-0 z-50 bg-[#1B1C1A]/55 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="w-full max-w-sm rounded-3xl bg-[#FAF8F5] border-2 border-[#286743]/25 p-6 shadow-xl flex flex-col items-center text-center gap-4">
        <SleepyWoodlandBear className="w-36 h-32" />

        <div>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#E1F2E7] text-[#286743] font-[family-name:var(--font-mono)] text-xs font-bold tabular-nums mb-2">
            {todayMinutes} / {dailyGoalMinutes} mins complete
          </span>
          <h2
            id="daily-rest-heading"
            className="font-[family-name:var(--font-headline)] text-3xl text-[#1B1C1A] leading-tight"
          >
            Time&apos;s up for today! Great job!
          </h2>
          <p className="text-sm text-[#404942] mt-1.5">
            You worked super hard today! Time to rest your eyes and play outside.
          </p>
        </div>

        {!showPinPad ? (
          <div className="w-full flex flex-col gap-2.5 pt-1">
            <button
              type="button"
              data-testid="rest-override-toggle"
              onClick={() => {
                playTapSound(soundEnabled);
                setShowPinPad(true);
              }}
              className="w-full min-h-[48px] px-4 py-2 rounded-full bg-[#286743] text-white text-sm font-medium inline-flex items-center justify-center gap-2 shadow-sm hover:bg-[#215738] active:scale-95 transition-transform cursor-pointer"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Parent PIN Override</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playTapSound(soundEnabled);
                onOpenParentDashboard();
              }}
              className="w-full min-h-[44px] px-4 py-2 rounded-full bg-white border border-[#C0C9BF] text-xs font-medium text-[#1B1C1A] inline-flex items-center justify-center gap-1.5 hover:bg-[#F5F3F0] cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#286743]" aria-hidden="true" />
              <span>Open Parent Controls</span>
            </button>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center gap-3 pt-1">
            <p className="text-xs text-[#404942]">
              Enter 4-digit Parent PIN to grant extra playtime today:
            </p>
            <div className="flex items-center justify-center gap-2.5">
              {[0, 1, 2, 3].map((idx) => (
                <span
                  key={idx}
                  className={`w-3.5 h-3.5 rounded-full border-2 ${
                    pinError
                      ? 'bg-[#BA1A1A] border-[#BA1A1A]'
                      : idx < pinInput.length
                      ? 'bg-[#286743] border-[#286743]'
                      : 'bg-white border-[#C0C9BF]'
                  }`}
                />
              ))}
            </div>
            {pinError && (
              <p role="alert" className="text-xs text-[#BA1A1A] font-medium">
                Incorrect PIN. Try again.
              </p>
            )}
            <div className="grid grid-cols-3 gap-2 w-full max-w-[230px]">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleDigit(digit)}
                  className="min-h-[44px] rounded-2xl bg-white border border-[#C0C9BF] font-[family-name:var(--font-mono)] text-base font-bold text-[#1B1C1A] hover:bg-[#E1F2E7] cursor-pointer"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setShowPinPad(false);
                  setPinInput('');
                  setPinError(false);
                }}
                className="min-h-[44px] rounded-2xl bg-[#F5F3F0] border border-[#C0C9BF] text-xs font-medium text-[#404942] cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => handleDigit('0')}
                className="min-h-[44px] rounded-2xl bg-white border border-[#C0C9BF] font-[family-name:var(--font-mono)] text-base font-bold text-[#1B1C1A] hover:bg-[#E1F2E7] cursor-pointer"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => {
                  setPinError(false);
                  setPinInput((p) => p.slice(0, -1));
                }}
                className="min-h-[44px] rounded-2xl bg-[#F5F3F0] border border-[#C0C9BF] text-xs font-medium text-[#404942] cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
