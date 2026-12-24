import type { MusicMood } from '../types/game';

interface MoodRecipe {
  tempoMs: number;
  chords: number[][];
  melody: (number | null)[];
  wave: OscillatorType;
  padVolume: number;
  arpVolume: number;
}

// MIDI note -> frequency helper
const mtof = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);

const MOOD_RECIPES: Record<MusicMood, MoodRecipe> = {
  // Nostalgic warm music-box waltz in F major / D minor
  menu: {
    tempoMs: 560,
    chords: [
      [53, 60, 64, 69], // Fmaj7
      [50, 57, 60, 64], // Dm7
      [58, 62, 65, 69], // Bbmaj7
      [48, 55, 60, 64], // C
    ],
    melody: [76, null, 72, 74, 77, null, 76, 72, 69, null, 72, 74, 72, null, 67, null],
    wave: 'triangle',
    padVolume: 0.045,
    arpVolume: 0.032,
  },
  // Breezy sunlit school morning in C major
  morning: {
    tempoMs: 470,
    chords: [
      [60, 64, 67, 71], // Cmaj7
      [57, 60, 64, 67], // Am7
      [53, 57, 60, 64], // Fmaj7
      [55, 59, 62, 67], // G6
    ],
    melody: [72, 74, 76, null, 79, 76, 74, null, 72, null, 69, 72, 74, null, null, null],
    wave: 'sine',
    padVolume: 0.038,
    arpVolume: 0.028,
  },
  // Golden-hour lo-fi jazz 7ths in Eb major
  sunset: {
    tempoMs: 620,
    chords: [
      [51, 58, 62, 67], // Ebmaj7
      [48, 55, 58, 62], // Cm7
      [56, 60, 63, 67], // Abmaj7
      [58, 62, 65, 68], // Bb7
    ],
    melody: [74, null, 70, null, 75, 74, 70, null, 67, null, 70, 72, 70, null, null, null],
    wave: 'triangle',
    padVolume: 0.042,
    arpVolume: 0.025,
  },
  // Sparse poignant suspense in A minor
  tension: {
    tempoMs: 680,
    chords: [
      [45, 52, 55, 59], // Am9
      [41, 48, 52, 55], // Fmaj7
      [43, 50, 53, 59], // G6
      [40, 47, 52, 55], // Em
    ],
    melody: [64, null, null, 67, 65, null, null, 62, 64, null, 59, null, null, null, null, null],
    wave: 'sine',
    padVolume: 0.046,
    arpVolume: 0.02,
  },
  // Lush intimate romance harp in Ab major
  romance: {
    tempoMs: 650,
    chords: [
      [56, 60, 63, 67], // Abmaj7
      [53, 56, 60, 63], // Fm7
      [49, 56, 60, 65], // Dbmaj7
      [51, 55, 58, 63], // Eb
    ],
    melody: [75, null, 72, 75, 79, null, 77, 75, 72, null, 68, 72, 75, null, 70, null],
    wave: 'sine',
    padVolume: 0.05,
    arpVolume: 0.032,
  },
  // Enchanted lantern festival pentatonic in D major
  festival: {
    tempoMs: 490,
    chords: [
      [50, 57, 61, 66], // Dmaj7
      [47, 54, 57, 62], // Bm7
      [55, 59, 62, 66], // Gmaj7
      [57, 61, 64, 67], // A7
    ],
    melody: [74, 78, 81, null, 78, 74, 71, null, 74, 76, 78, null, 81, null, 78, null],
    wave: 'triangle',
    padVolume: 0.044,
    arpVolume: 0.034,
  },
  // Warm bittersweet epilogue resolution
  ending: {
    tempoMs: 720,
    chords: [
      [53, 60, 64, 69], // Fmaj7
      [52, 59, 64, 67], // Em7
      [50, 57, 62, 65], // Dm7
      [48, 55, 60, 64], // Cmaj7
    ],
    melody: [77, null, 76, 72, 74, null, 72, 69, 72, null, 69, 67, 69, null, 72, null],
    wave: 'sine',
    padVolume: 0.052,
    arpVolume: 0.034,
  },
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private currentMood: MusicMood | null = null;
  private timer: number | null = null;
  private step = 0;
  private muted = false;
  private volume = 0.55;
  private unlocked = false;

  public isMuted(): boolean {
    return this.muted;
  }

  public getVolume(): number {
    return this.volume;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    this.unlocked = true;
    return this.ctx;
  }

  public unlockAndStart(mood: MusicMood): void {
    this.ensureContext();
    this.setMood(mood);
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(mute ? 0 : this.volume, this.ctx.currentTime, 0.08);
    }
    if (!mute && this.currentMood && !this.timer) {
      this.startLoop();
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public setMood(mood: MusicMood): void {
    if (this.currentMood === mood && this.timer !== null) return;
    this.currentMood = mood;
    this.step = 0;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.unlocked) {
      this.startLoop();
    }
  }

  private startLoop(): void {
    if (!this.currentMood) return;
    const recipe = MOOD_RECIPES[this.currentMood];
    this.playTick(recipe);
    this.timer = window.setInterval(() => {
      if (!this.currentMood || this.muted || !this.ctx || this.ctx.state !== 'running') return;
      this.playTick(MOOD_RECIPES[this.currentMood]);
    }, recipe.tempoMs);
  }

  private playTick(recipe: MoodRecipe): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const chordIdx = Math.floor(this.step / 4) % recipe.chords.length;
    const chord = recipe.chords[chordIdx];
    const beatInBar = this.step % 4;

    // Soft sustained chord pad on bar downbeat
    if (beatInBar === 0) {
      const duration = (recipe.tempoMs * 4.1) / 1000;
      chord.forEach((midi, idx) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        osc.type = idx === 0 ? 'sine' : recipe.wave;
        osc.frequency.setValueAtTime(mtof(midi), now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(idx === 0 ? 480 : 1100, now);

        const peak = recipe.padVolume * (idx === 0 ? 0.9 : 0.55);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peak, now + 0.18);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + duration + 0.05);
      });
    }

    // Gentle arpeggiated harmonic sparkle
    const arpNote = chord[(this.step + chordIdx) % chord.length] + 12;
    this.playBell(arpNote, recipe.arpVolume * 0.65, 0.95);

    // Melodic voice note
    const melodyNote = recipe.melody[this.step % recipe.melody.length];
    if (melodyNote !== null) {
      this.playBell(melodyNote, recipe.arpVolume * 1.35, 1.45);
    }

    this.step = (this.step + 1) % (recipe.chords.length * 4);
  }

  private playBell(midi: number, volume: number, duration: number): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    const freq = mtof(midi);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);

    const overGain = this.ctx.createGain();
    overGain.gain.setValueAtTime(0.14, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    overtone.connect(overGain);
    overGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.04);
    overtone.stop(now + duration + 0.04);
  }

  public playTextTick(pitch = 1): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const baseFreq = 260 * pitch + (Math.random() - 0.5) * 28;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.12, now + 0.022);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.014, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.038);
  }

  public playUiClick(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.playBell(76, 0.04, 0.22);
  }

  public playPageFlip(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.09);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.Q.setValueAtTime(1.2, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);
  }

  public playSfx(kind: 'chime' | 'heart' | 'tension' | 'page'): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (kind === 'page') {
      this.playPageFlip();
      return;
    }
    if (kind === 'heart') {
      this.playBell(72, 0.06, 0.65);
      window.setTimeout(() => this.playBell(76, 0.06, 0.8), 110);
      window.setTimeout(() => this.playBell(79, 0.07, 1.1), 220);
      return;
    }
    if (kind === 'chime') {
      this.playBell(79, 0.055, 0.9);
      window.setTimeout(() => this.playBell(84, 0.05, 1.1), 140);
      return;
    }
    if (kind === 'tension') {
      this.playBell(45, 0.08, 1.4);
      this.playBell(52, 0.05, 1.4);
    }
  }

  public stop(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }
}

export const soundEngine = new SoundEngine();
