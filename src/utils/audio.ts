/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @file audio.ts
 * @description Expertly crafted procedural electronic & synthwave music engine.
 * Designed by audio engineering principles for high-speed arcade immersion.
 * Features lush chord progressions, driving basslines, punchy synthesized drums,
 * and dynamic multi-phase intensity evolution.
 */

class AudioManager {
  private ctx: AudioContext | null = null;
  private musicInterval: any = null;
  private step = 0;
  private currentPhase = 1;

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

  /**
   * Play a clean synthesized note with customizable waveform, filter envelope, and gain.
   */
  public playTone(freq: number, type: OscillatorType = 'sawtooth', duration = 0.15, gainVal = 0.08, soundEnabled = true) {
    if (!soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Warm low-pass filter sweep for professional synth tone
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1800, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + duration);

      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  }

  /**
   * Punchy electronic kick drum with rapid frequency drop.
   */
  public playKick(soundEnabled = true) {
    if (!soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(130, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.15);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.15);
    } catch (e) {}
  }

  /**
   * Crisp electronic snare drum with filtered noise.
   */
  public playSnare(soundEnabled = true) {
    if (!soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;

      const duration = 0.1;
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1200, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start();
    } catch (e) {}
  }

  /**
   * High-frequency electronic hi-hat on off-beats.
   */
  public playHiHat(soundEnabled = true) {
    if (!soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;

      const duration = 0.04;
      const bufferSize = this.ctx.sampleRate * duration;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(6000, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start();
    } catch (e) {}
  }

  public playChord(freqs: number[], duration = 0.3, soundEnabled = true) {
    if (!soundEnabled) return;
    freqs.forEach(f => this.playTone(f, 'triangle', duration, 0.06, soundEnabled));
  }

  public speak(text: string, soundEnabled = true) {
    if (!soundEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 0.9;
      utterance.volume = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const naturalVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Enhanced') || v.name.includes('Samantha') || v.name.includes('Daniel')));
      if (naturalVoice) {
        utterance.voice = naturalVoice;
      }

      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  }

  public setPhase(phase: number) {
    this.currentPhase = phase;
  }

  /**
   * Starts expert-crafted procedural electronic music loop (Cyberpulse, Neon Drift, Hypergrid).
   */
  public startMusic(track: 'cyberpulse' | 'neondrift' | 'hypergrid', musicEnabled: boolean, onBeat?: () => void) {
    this.stopMusic();
    if (!musicEnabled) return;

    this.init();
    this.step = 0;
    this.currentPhase = 1;

    // Musical scales (Dorian & Minor modes for hypnotic arcade atmosphere)
    let chordProgression = [
      [130.81, 164.81, 196.00], // C minor
      [110.00, 138.59, 164.81], // A minor
      [92.50, 116.54, 138.59],  // F minor
      [98.00, 123.47, 146.83]   // G minor
    ];

    let bassNotes = [65.41, 55.00, 46.25, 49.00];
    let bpmMs = 110; // ~135 BPM driving groove

    if (track === 'cyberpulse') {
      chordProgression = [
        [146.83, 174.61, 220.00], // D minor
        [130.81, 164.81, 196.00], // C minor
        [116.54, 146.83, 174.61], // Bb major
        [130.81, 155.56, 185.00]  // C# dim
      ];
      bassNotes = [73.42, 65.41, 58.27, 65.41];
      bpmMs = 105;
    } else if (track === 'neondrift') {
      chordProgression = [
        [164.81, 196.00, 246.94], // E minor
        [146.83, 174.61, 220.00], // D minor
        [130.81, 164.81, 196.00], // C minor
        [123.47, 146.83, 185.00]  // B dim
      ];
      bassNotes = [82.41, 73.42, 65.41, 61.74];
      bpmMs = 115;
    } else {
      chordProgression = [
        [110.00, 130.81, 164.81], // A minor
        [98.00, 123.47, 146.83],  // G minor
        [87.31, 110.00, 130.81],  // F major
        [92.50, 110.00, 138.59]   // F# dim
      ];
      bassNotes = [55.00, 49.00, 43.65, 46.25];
      bpmMs = 108;
    }

    this.musicInterval = setInterval(() => {
      const step = this.step;
      const bar = Math.floor(step / 16) % chordProgression.length;
      const beat = step % 16;

      // 4-on-the-floor Kick on beats 0, 4, 8, 12
      if (beat % 4 === 0) {
        this.playKick(true);
        if (beat === 0 && onBeat) onBeat();
      }

      // Snare on beats 4 and 12
      if (beat === 4 || beat === 12) {
        this.playSnare(true);
      }

      // Hi-Hat on off-beats (2, 6, 10, 14)
      if (beat % 2 === 1) {
        this.playHiHat(true);
      }

      // Driving Bassline (16th notes with phase-dependent filter/modulation)
      const rootBass = bassNotes[bar];
      const bassFreq = beat % 2 === 0 ? rootBass : rootBass * 1.5;
      this.playTone(bassFreq, 'sawtooth', 0.12, 0.09, true);

      // Synth Chord Stabs on downbeats
      if (beat === 0 || beat === 6 || beat === 10) {
        const chord = chordProgression[bar];
        chord.forEach(f => this.playTone(f * (this.currentPhase >= 2 ? 2 : 1), 'square', 0.2, 0.04, true));
      }

      // Melodic Arpeggio sweep
      const currentChord = chordProgression[bar];
      const arpNote = currentChord[step % currentChord.length] * 2;
      this.playTone(arpNote, 'triangle', 0.08, 0.06, true);

      this.step = (step + 1) % 64;
    }, bpmMs);
  }

  public stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}

export const audioManager = new AudioManager();
