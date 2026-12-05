import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

class AudioManager {
  private isMuted: boolean = false;
  private audioCtx: AudioContext | null = null;
  private preferredVoice: SpeechSynthesisVoice | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.loadWebVoices();
      window.speechSynthesis.onvoiceschanged = () => this.loadWebVoices();
    }
  }

  private loadWebVoices() {
    const voices = window.speechSynthesis.getVoices();
    this.preferredVoice =
      voices.find((v) => v.lang === 'en-US' && (v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Samantha'))) ||
      voices.find((v) => v.lang.startsWith('en')) ||
      null;
  }

  private initAudioContext() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stopSpeech();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public async stopSpeech(): Promise<void> {
    try {
      if (Capacitor.isNativePlatform()) {
        await TextToSpeech.stop();
      } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore stop errors if no speech is active
    }
  }

  /**
   * Speak text clearly in English using Native Android TTS on APK,
   * with automatic fallback to browser SpeechSynthesis on Web.
   */
  public async speak(text: string, rate: number = 0.85, onEnd?: () => void): Promise<void> {
    if (!text) return;
    this.initAudioContext();

    await this.stopSpeech();

    if (Capacitor.isNativePlatform()) {
      try {
        await TextToSpeech.speak({
          text,
          lang: 'en-US',
          rate,
          pitch: 1.0,
          volume: 1.0,
          category: 'ambient',
        });
        if (onEnd) onEnd();
        return;
      } catch (err) {
        console.warn('Native TTS failed, falling back to Web Speech API:', err);
      }
    }

    // Fallback for Web / Desktop Browser
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.05;
      if (this.preferredVoice) {
        utterance.voice = this.preferredVoice;
      }
      if (onEnd) {
        utterance.onend = () => onEnd();
        utterance.onerror = () => onEnd();
      }
      window.speechSynthesis.speak(utterance);
    } else if (onEnd) {
      onEnd();
    }
  }

  /**
   * Play pleasant synthesized sound effects (success, wrong, click, fanfare)
   */
  public playSound(type: 'success' | 'wrong' | 'click' | 'fanfare' | 'pop' = 'click') {
    if (this.isMuted) return;
    this.initAudioContext();
    if (!this.audioCtx) return;

    const now = this.audioCtx.currentTime;

    if (type === 'click' || type === 'pop') {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(type === 'pop' ? 520 : 400, now);
      osc.frequency.exponentialRampToValueAtTime(type === 'pop' ? 780 : 600, now + 0.08);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } else if (type === 'success') {
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
      notes.forEach((freq, idx) => {
        if (!this.audioCtx) return;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.09);
        gain.gain.setValueAtTime(0.2, now + idx * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.25);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now + idx * 0.09);
        osc.stop(now + idx * 0.09 + 0.26);
      });
    } else if (type === 'wrong') {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.linearRampToValueAtTime(180, now + 0.25);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.27);
    } else if (type === 'fanfare') {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        if (!this.audioCtx) return;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.12);
        gain.gain.setValueAtTime(0.22, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.4);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.42);
      });
    }
  }
}

export const audioManager = new AudioManager();
export const speakText = (text: string, rate?: number, onEnd?: () => void) => audioManager.speak(text, rate, onEnd);
export const playSoundEffect = (type?: 'success' | 'wrong' | 'click' | 'fanfare' | 'pop') => audioManager.playSound(type);
export default audioManager;
