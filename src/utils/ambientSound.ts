/**
 * Subtle client-side Web Audio winter ambiance generator.
 * Synthesizes soft alpine wind and distant delicate winter chime notes
 * with zero external audio files or broken network dependencies.
 */
class WinterSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private chimeTimer: number | null = null;
  private active = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private createSoftWind(ctx: AudioContext, destination: AudioNode) {
    const bufferSize = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);

    // Smooth brown-ish winter breeze noise
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.025 * white) / 1.025;
      lastOut = output[i];
      output[i] *= 1.4;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 340;
    filter.Q.value = 0.65;

    // Gentle LFO sweeping wind resonance
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 110;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const windGain = ctx.createGain();
    windGain.gain.value = 0.22;

    noiseSource.connect(filter);
    filter.connect(windGain);
    windGain.connect(destination);
    noiseSource.start();
  }

  private triggerChime() {
    if (!this.active || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Serene D major pentatonic celesta frequencies
    const notes = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66];
    const freq = notes[Math.floor(Math.random() * notes.length)];

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.055, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 4.3);
    overtone.stop(now + 4.3);
  }

  private scheduleNextChime() {
    if (!this.active) return;
    const delay = 3600 + Math.random() * 4400;
    this.chimeTimer = window.setTimeout(() => {
      this.triggerChime();
      this.scheduleNextChime();
    }, delay);
  }

  public async toggle(shouldPlay: boolean): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (shouldPlay) {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (!this.masterGain) {
        this.masterGain = ctx.createGain();
        this.masterGain.gain.value = 0.0001;
        this.masterGain.connect(ctx.destination);
        this.createSoftWind(ctx, this.masterGain);
      }

      this.active = true;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.42, now + 1.4);

      this.triggerChime();
      if (this.chimeTimer) window.clearTimeout(this.chimeTimer);
      this.scheduleNextChime();
      return true;
    } else {
      this.active = false;
      if (this.chimeTimer) {
        window.clearTimeout(this.chimeTimer);
        this.chimeTimer = null;
      }
      if (this.masterGain) {
        const now = ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      }
      return false;
    }
  }

  public playTransitionSwell() {
    if (!this.active || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const chord = [587.33, 739.99, 880.0, 1174.66];
    chord.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.12);
      gain.gain.setValueAtTime(0.0001, now + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.12 + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 2.8);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 2.9);
    });
  }

  public dispose() {
    this.active = false;
    if (this.chimeTimer) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const winterSound = new WinterSoundEngine();
