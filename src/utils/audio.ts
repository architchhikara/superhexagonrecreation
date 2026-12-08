/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file audio.ts
 * @description Web Audio API synthesizer for sound effects, polyphonic chiptune music loops,
 * and Speech API arcade voice announcers.
 * 
 * ==========================================
 * WHERE TO MAKE CHANGES:
 * - To adjust background music notes or BPM, modify `startMusic()`.
 * - To modify speech voice pitch or speed, adjust `utterance.pitch` and `utterance.rate` in `speak()`.
 * ==========================================
 */

class AudioManager {
  private ctx: AudioContext | null = null;
  private musicInterval: any = null;
  private step = 0;

  public init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playBeep(freq: number, type: OscillatorType = 'sine', duration = 0.1, gainVal = 0.08, soundEnabled = true) {
    if (!soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  }

  public playChord(freqs: number[], duration = 0.3, soundEnabled = true) {
    if (!soundEnabled) return;
    freqs.forEach(f => this.playBeep(f, 'square', duration, 0.05, soundEnabled));
  }

  public speak(text: string, soundEnabled = true) {
    if (!soundEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.35;
      utterance.pitch = 1.25;
      utterance.volume = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  }

  public startMusic(track: 'courtesy' | 'focus' | 'distortion', musicEnabled: boolean, onBeat?: () => void) {
    this.stopMusic();
    if (!musicEnabled) return;

    this.init();
    this.step = 0;

    let bassNotes: number[] = [];
    let melodyNotes: number[] = [];
    let arpNotes: number[] = [];
    let bpm = 110;

    if (track === 'courtesy') {
      bassNotes = [65.41, 65.41, 82.41, 98.00, 110.00, 98.00, 82.41, 73.42];
      melodyNotes = [261.63, 329.63, 392.00, 523.25, 587.33, 523.25, 392.00, 329.63];
      arpNotes = [130.81, 196.00, 261.63, 392.00, 164.81, 246.94, 329.63, 493.88];
      bpm = 100;
    } else if (track === 'focus') {
      bassNotes = [73.42, 73.42, 73.42, 87.31, 98.00, 87.31, 73.42, 65.41];
      melodyNotes = [293.66, 349.23, 440.00, 523.25, 440.00, 349.23, 293.66, 220.00];
      arpNotes = [146.83, 220.00, 293.66, 440.00, 174.61, 261.63, 349.23, 523.25];
      bpm = 92;
    } else {
      bassNotes = [55.00, 55.00, 65.41, 73.42, 82.41, 73.42, 65.41, 55.00];
      melodyNotes = [220.00, 261.63, 329.63, 392.00, 440.00, 523.25, 392.00, 329.63];
      arpNotes = [110.00, 164.81, 220.00, 329.63, 130.81, 196.00, 261.63, 392.00];
      bpm = 85;
    }

    this.musicInterval = setInterval(() => {
      const step = this.step;
      const bFreq = bassNotes[Math.floor(step / 2) % bassNotes.length];
      this.playBeep(bFreq, track === 'distortion' ? 'sawtooth' : 'triangle', 0.12, 0.09, true);

      const arpFreq = arpNotes[step % arpNotes.length];
      this.playBeep(arpFreq, 'square', 0.08, 0.05, true);

      if (step % 4 === 0) {
        const mFreq = melodyNotes[(step / 4) % melodyNotes.length];
        this.playBeep(mFreq, 'sine', 0.22, 0.07, true);
        if (onBeat) onBeat();
      }

      if (step % 8 === 4 || step % 8 === 7) {
        this.playBeep(track === 'distortion' ? 90 : 140, 'sawtooth', 0.06, 0.05, true);
      }

      this.step = (step + 1) % 64;
    }, bpm);
  }

  public stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}

export const audioManager = new AudioManager();
