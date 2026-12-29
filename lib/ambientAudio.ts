/**
 * Procedural Web Audio ambient sanctum drone (tanpura-inspired harmonics).
 * Strictly off by default; initialized only after an explicit user click.
 */
class AmbientSanctumAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private isPlaying = false;

  private init(): void {
    if (this.ctx || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0.0;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 1.2;

    // Gentle breath LFO modulating the lowpass filter cutoff
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.09;
    lfoGain.gain.value = 90;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // Warm resonant drone (C# / G# fifth harmony)
    const freqs: { f: number; type: OscillatorType; g: number }[] = [
      { f: 69.3, type: 'sine', g: 0.14 },
      { f: 103.83, type: 'triangle', g: 0.05 },
      { f: 138.59, type: 'sine', g: 0.07 },
      { f: 207.65, type: 'sine', g: 0.025 },
    ];

    freqs.forEach(({ f, type, g }) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = f;
      oscGain.gain.value = g;
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      this.oscillators.push(osc);
    });

    this.oscillators.push(lfo);
    filter.connect(master);
    master.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = master;
  }

  public setEnabled(enabled: boolean): void {
    if (enabled) {
      this.init();
      if (!this.ctx || !this.masterGain) return;
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.28, now, 0.35);
      this.isPlaying = true;
    } else if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0, now, 0.25);
      this.isPlaying = false;
    }
  }

  public getEnabled(): boolean {
    return this.isPlaying;
  }

  public dispose(): void {
    if (!this.ctx) return;
    try {
      this.oscillators.forEach((osc) => osc.stop());
      void this.ctx.close();
    } catch {
      // Ignore already closed audio contexts
    }
    this.oscillators = [];
    this.masterGain = null;
    this.ctx = null;
    this.isPlaying = false;
  }
}

export const sanctumAudio = new AmbientSanctumAudio();
