import type { StickerSoundId } from '../data/curriculum';

let sharedAudioCtx: AudioContext | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let voiceListenerAttached = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    try {
      sharedAudioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playTone(
  frequency: number,
  startOffsetSec: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  peakGain = 0.14
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + startOffsetSec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  } catch {
    // Gracefully ignore audio scheduling failures in restricted WebViews
  }
}

/**
 * Pleasant synthesized chime fallback when TTS is unavailable or delayed in Android WebView.
 */
export function playGentleSpeechFallback(enabled = true): void {
  if (!enabled) return;
  playTone(587.33, 0, 0.11, 'sine', 0.09); // D5
  playTone(783.99, 0.07, 0.14, 'triangle', 0.1); // G5
}

export function playTapSound(enabled = true): void {
  if (!enabled) return;
  playTone(520, 0, 0.07, 'sine', 0.08);
}

export function playMatchSuccessChime(enabled = true): void {
  if (!enabled) return;
  playTone(523.25, 0, 0.16, 'triangle', 0.14); // C5
  playTone(659.25, 0.08, 0.22, 'triangle', 0.15); // E5
}

export function playTryAgainBoop(enabled = true): void {
  if (!enabled) return;
  playTone(310, 0, 0.12, 'sine', 0.1);
  playTone(250, 0.1, 0.16, 'sine', 0.09);
}

export function playCelebrationFanfare(enabled = true): void {
  if (!enabled) return;
  playTone(523.25, 0, 0.15, 'triangle', 0.15); // C5
  playTone(659.25, 0.1, 0.15, 'triangle', 0.15); // E5
  playTone(783.99, 0.2, 0.18, 'triangle', 0.16); // G5
  playTone(1046.5, 0.32, 0.34, 'sine', 0.17); // C6
}

export function playModuleCelebrationFanfare(enabled = true): void {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  notes.forEach((freq, idx) => {
    playTone(freq, idx * 0.09, idx === notes.length - 1 ? 0.45 : 0.16, 'triangle', 0.17);
  });
}

export function playRewardUnlockChime(enabled = true): void {
  if (!enabled) return;
  playTone(587.33, 0, 0.14, 'triangle', 0.14); // D5
  playTone(739.99, 0.09, 0.14, 'triangle', 0.14); // F#5
  playTone(880, 0.18, 0.28, 'sine', 0.16); // A5
}

export function playStickerSound(soundId: StickerSoundId, enabled = true): void {
  if (!enabled) return;
  switch (soundId) {
    case 'lion-roar':
      playTone(392.0, 0, 0.14, 'sawtooth', 0.08);
      playTone(523.25, 0.1, 0.2, 'triangle', 0.15);
      playTone(659.25, 0.22, 0.24, 'triangle', 0.15);
      break;
    case 'space-bleep':
      playTone(740, 0, 0.09, 'sine', 0.13);
      playTone(987.77, 0.08, 0.09, 'sine', 0.13);
      playTone(1318.51, 0.16, 0.22, 'sine', 0.14);
      break;
    case 'magic-chime':
      playTone(880, 0, 0.12, 'triangle', 0.12);
      playTone(1046.5, 0.07, 0.12, 'triangle', 0.13);
      playTone(1318.51, 0.14, 0.14, 'sine', 0.14);
      playTone(1567.98, 0.21, 0.28, 'sine', 0.13);
      break;
    case 'rainbow-harp':
      [523.25, 587.33, 659.25, 783.99, 987.77].forEach((freq, i) =>
        playTone(freq, i * 0.055, 0.2, 'sine', 0.12)
      );
      break;
    case 'hero-fanfare':
      playTone(440, 0, 0.12, 'triangle', 0.14);
      playTone(554.37, 0.1, 0.12, 'triangle', 0.14);
      playTone(659.25, 0.2, 0.14, 'triangle', 0.15);
      playTone(880, 0.32, 0.3, 'triangle', 0.16);
      break;
    case 'dragon-spark':
      playTone(587.33, 0, 0.1, 'triangle', 0.14);
      playTone(880, 0.08, 0.12, 'sine', 0.14);
      playTone(1174.66, 0.17, 0.3, 'sine', 0.15);
      break;
  }
}

export const ENCOURAGEMENT_PHRASES = [
  'Great job!',
  'Awesome!',
  "You're a superstar!",
  'Way to go!',
] as const;

export const TRY_AGAIN_PHRASES = [
  'Almost! Try again!',
  'You can do it!',
  "Nice try! Let's look again!",
] as const;

export function getRandomEncouragementPhrase(rng: () => number = Math.random): string {
  const idx = Math.floor(rng() * ENCOURAGEMENT_PHRASES.length);
  return ENCOURAGEMENT_PHRASES[Math.min(idx, ENCOURAGEMENT_PHRASES.length - 1)];
}

export function getRandomTryAgainPhrase(rng: () => number = Math.random): string {
  const idx = Math.floor(rng() * TRY_AGAIN_PHRASES.length);
  return TRY_AGAIN_PHRASES[Math.min(idx, TRY_AGAIN_PHRASES.length - 1)];
}

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  try {
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      cachedVoices = list;
    }
    return cachedVoices;
  } catch {
    return [];
  }
}

/**
 * Registers Android WebView `onvoiceschanged` listener and attempts initial voice warm-up.
 */
export function initAudioVoices(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  refreshVoices();
  if (!voiceListenerAttached) {
    voiceListenerAttached = true;
    try {
      const synth = window.speechSynthesis;
      const handleChanged = () => {
        refreshVoices();
      };
      if (typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', handleChanged);
      } else {
        synth.onvoiceschanged = handleChanged;
      }
    } catch {
      // Ignore if speechSynthesis event listener is restricted
    }
  }
}

function selectEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  return (
    voices.find(
      (v) =>
        v.lang.toLowerCase().startsWith('en-us') &&
        (v.name.includes('Google') || v.name.includes('Samantha') || v.default)
    ) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('en-us')) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('en'))
  );
}

export function isTtsAvailable(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * Safe speech manager for Web & Android WebView/Capacitor:
 * - Retries voice loading when voices array is initially empty.
 * - Enforces clear en-US pronunciation at rate 0.85 by default.
 * - Falls back smoothly to Web Audio chimes if TTS is unavailable or errors out.
 */
export function speakText(text: string, enabled = true, rate = 0.85): void {
  if (!enabled) return;
  if (!isTtsAvailable()) {
    playGentleSpeechFallback(enabled);
    return;
  }

  initAudioVoices();

  const dispatchSpeak = (attempt = 0) => {
    try {
      const synth = window.speechSynthesis;
      const voices = refreshVoices();

      // Android WebView often loads TTS voices asynchronously right after initialization
      if (voices.length === 0 && attempt < 1) {
        setTimeout(() => dispatchSpeak(attempt + 1), 160);
        return;
      }

      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.06;

      const preferredVoice = selectEnglishVoice(voices);
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onerror = () => {
        playGentleSpeechFallback(enabled);
      };

      synth.speak(utterance);
    } catch {
      playGentleSpeechFallback(enabled);
    }
  };

  dispatchSpeak(0);
}

export interface KaraokeOptions {
  rate?: number;
  onWordIndex: (index: number | null) => void;
  onEnd?: () => void;
}

export function speakSentenceWithKaraoke(
  sentence: string,
  enabled: boolean,
  { rate = 0.85, onWordIndex, onEnd }: KaraokeOptions
): () => void {
  const words = sentence.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    onWordIndex(null);
    onEnd?.();
    return () => {};
  }

  // Precompute character start offsets for SpeechSynthesisUtterance.onboundary
  const wordOffsets: number[] = [];
  let cursor = 0;
  for (const w of words) {
    const pos = sentence.indexOf(w, cursor);
    wordOffsets.push(pos >= 0 ? pos : cursor);
    cursor = (pos >= 0 ? pos : cursor) + w.length;
  }

  let cancelled = false;
  let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
  let boundaryActive = false;
  let currentIdx = 0;

  const clearFallback = () => {
    if (fallbackTimer) {
      clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
  };

  const finish = () => {
    if (cancelled) return;
    cancelled = true;
    clearFallback();
    onWordIndex(null);
    onEnd?.();
  };

  const scheduleNextFallback = (idx: number) => {
    if (cancelled || boundaryActive) return;
    onWordIndex(idx);
    const wordDurationMs = Math.max(250, Math.min(540, words[idx].length * 54 + 180));
    fallbackTimer = setTimeout(() => {
      if (cancelled || boundaryActive) return;
      const next = idx + 1;
      if (next < words.length) {
        currentIdx = next;
        scheduleNextFallback(next);
      } else {
        finish();
      }
    }, wordDurationMs);
  };

  onWordIndex(0);
  scheduleNextFallback(0);

  if (enabled && isTtsAvailable()) {
    initAudioVoices();
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(sentence);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.06;

      const preferredVoice = selectEnglishVoice(refreshVoices());
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onboundary = (event) => {
        if (cancelled) return;
        boundaryActive = true;
        clearFallback();
        const charIdx = event.charIndex ?? 0;
        let matched = 0;
        for (let i = 0; i < wordOffsets.length; i += 1) {
          if (wordOffsets[i] <= charIdx) {
            matched = i;
          } else {
            break;
          }
        }
        currentIdx = matched;
        onWordIndex(matched);
      };

      utterance.onend = () => {
        if (cancelled) return;
        if (!boundaryActive && currentIdx < words.length - 1) {
          return;
        }
        finish();
      };

      utterance.onerror = () => {
        playGentleSpeechFallback(enabled);
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      playGentleSpeechFallback(enabled);
    }
  } else if (enabled) {
    playGentleSpeechFallback(enabled);
  }

  return () => {
    cancelled = true;
    clearFallback();
    onWordIndex(null);
    if (isTtsAvailable()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  };
}
