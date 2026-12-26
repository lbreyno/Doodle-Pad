import {ToolId} from '../types';

// Pentatonic C-major scale frequencies (C5..G6) — every random note sounds happy!
const PENTATONIC = [
  523.25, 587.33, 659.25, 783.99, 880.0,
  1046.5, 1174.66, 1318.51, 1567.98,
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private noteIndex = 0;
  private lastStrokeSound = 0;

  // Continuous nodes for scratchy / smooth active drawing
  private activeLoopGain: GainNode | null = null;
  private activeLoopSource: AudioNode | null = null;
  private activeFilter: BiquadFilterNode | null = null;

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (!val) {
      this.stopStroke();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public unlock() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext: typeof AudioContext})
          .webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.createNoiseBuffer();
    }
    if (this.ctx.state === 'suspended') {
      try {
        const res = this.ctx.resume();
        if (res && typeof (res as Promise<void>).catch === 'function') {
          (res as Promise<void>).catch(() => {});
        }
      } catch {
        // ignore audio unlock errors
      }
    }
  }

  private createNoiseBuffer() {
    if (!this.ctx) return;
    const sampleRate = this.ctx.sampleRate;
    const length = sampleRate * 1.5;
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      // Soft pink-ish noise so crayon & spray sound warm, not harsh
      data[i] = (lastOut + 0.08 * white) / 1.08;
      lastOut = data[i];
      data[i] *= 2.4;
    }
    this.noiseBuffer = buffer;
  }

  private ready(): AudioContext | null {
    if (!this.enabled) return null;
    this.unlock();
    if (!this.ctx || this.ctx.state !== 'running') return null;
    return this.ctx;
  }

  public startStroke(tool: ToolId) {
    const ctx = this.ready();
    if (!ctx) return;
    this.stopStroke();

    if (tool === 'crayon' || tool === 'paint' || tool === 'spray' || tool === 'eraser' || tool === 'marker') {
      if (!this.noiseBuffer) return;
      const source = ctx.createBufferSource();
      source.buffer = this.noiseBuffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);

      if (tool === 'crayon') {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1600, ctx.currentTime);
        filter.Q.setValueAtTime(1.4, ctx.currentTime);
      } else if (tool === 'marker') {
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2400, ctx.currentTime);
        filter.Q.setValueAtTime(4.2, ctx.currentTime);
      } else if (tool === 'paint') {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(700, ctx.currentTime);
        filter.Q.setValueAtTime(0.9, ctx.currentTime);
      } else if (tool === 'spray') {
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(2600, ctx.currentTime);
        filter.Q.setValueAtTime(0.7, ctx.currentTime);
      } else {
        // eraser
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(520, ctx.currentTime);
        filter.Q.setValueAtTime(1.2, ctx.currentTime);
      }

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();

      this.activeLoopSource = source;
      this.activeFilter = filter;
      this.activeLoopGain = gain;
    }
  }

  public updateStroke(tool: ToolId, speed: number) {
    const ctx = this.ready();
    if (!ctx) return;

    const now = ctx.currentTime;
    const clampedSpeed = Math.min(Math.max(speed, 0), 40);
    const norm = clampedSpeed / 40;

    if (this.activeLoopGain && this.activeFilter) {
      if (tool === 'crayon') {
        const targetGain = 0.02 + norm * 0.095;
        this.activeLoopGain.gain.setTargetAtTime(
          clampedSpeed > 0.6 ? targetGain : 0.0001,
          now,
          0.03
        );
        this.activeFilter.frequency.setTargetAtTime(1350 + norm * 1100, now, 0.04);
      } else if (tool === 'marker') {
        this.activeLoopGain.gain.setTargetAtTime(
          clampedSpeed > 0.6 ? 0.014 + norm * 0.028 : 0.0001,
          now,
          0.04
        );
        this.activeFilter.frequency.setTargetAtTime(2000 + norm * 1400, now, 0.05);
      } else if (tool === 'paint') {
        this.activeLoopGain.gain.setTargetAtTime(
          clampedSpeed > 0.6 ? 0.025 + norm * 0.08 : 0.0001,
          now,
          0.05
        );
        this.activeFilter.frequency.setTargetAtTime(500 + norm * 650, now, 0.06);
      } else if (tool === 'spray') {
        this.activeLoopGain.gain.setTargetAtTime(0.038 + norm * 0.035, now, 0.03);
        this.activeFilter.frequency.setTargetAtTime(2200 + norm * 1600, now, 0.04);
      } else if (tool === 'eraser') {
        this.activeLoopGain.gain.setTargetAtTime(
          clampedSpeed > 0.6 ? 0.03 + norm * 0.075 : 0.0001,
          now,
          0.035
        );
        this.activeFilter.frequency.setTargetAtTime(420 + norm * 450, now, 0.04);
      }
      return;
    }

    // Melodic twinkling tools
    if (tool === 'rainbow') {
      if (now - this.lastStrokeSound > 0.095 && clampedSpeed > 1.2) {
        this.lastStrokeSound = now;
        const freq = PENTATONIC[this.noteIndex % PENTATONIC.length];
        this.noteIndex = (this.noteIndex + 1) % PENTATONIC.length;
        this.playTone(freq, 0.16, 'triangle', 0.065);
      }
    } else if (tool === 'glitter') {
      if (now - this.lastStrokeSound > 0.075 && clampedSpeed > 0.8) {
        this.lastStrokeSound = now;
        const freq =
          PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)] * 2;
        this.playTone(freq, 0.22, 'sine', 0.042);
      }
    }
  }

  public stopStroke() {
    if (this.activeLoopGain && this.ctx) {
      try {
        const now = this.ctx.currentTime;
        this.activeLoopGain.gain.cancelScheduledValues(now);
        this.activeLoopGain.gain.setTargetAtTime(0.0001, now, 0.025);
        const src = this.activeLoopSource as AudioBufferSourceNode | null;
        if (src) {
          setTimeout(() => {
            try {
              src.stop();
              src.disconnect();
            } catch {
              // ignore already stopped
            }
          }, 90);
        }
      } catch {
        // ignore cleanup errors
      }
    }
    this.activeLoopGain = null;
    this.activeLoopSource = null;
    this.activeFilter = null;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    delay = 0,
    endFreq?: number
  ) {
    const ctx = this.ready();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    }
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  public playTap() {
    this.playTone(620, 0.075, 'sine', 0.07, 0, 820);
  }

  public playColorPick(index: number) {
    const freq = PENTATONIC[index % PENTATONIC.length];
    this.playTone(freq, 0.14, 'triangle', 0.075);
  }

  public playSplash() {
    // Cheerful bubbly paint-bucket splash
    this.playTone(280, 0.12, 'sine', 0.12, 0, 620);
    this.playTone(440, 0.15, 'sine', 0.09, 0.04, 920);
    this.playTone(760, 0.14, 'triangle', 0.06, 0.09, 1180);
  }

  public playStickerPop() {
    this.playTone(340, 0.11, 'sine', 0.12, 0, 760);
    this.playTone(880, 0.12, 'triangle', 0.05, 0.055, 1100);
  }

  public playStamp() {
    this.playTone(220, 0.11, 'triangle', 0.14, 0, 95);
    this.playTone(1046.5, 0.14, 'sine', 0.05, 0.03);
  }

  public playUndo() {
    this.playTone(540, 0.1, 'sine', 0.08, 0, 340);
  }

  public playRedo() {
    this.playTone(360, 0.1, 'sine', 0.08, 0, 560);
  }

  public playClear() {
    // Magical descending-then-ascending whoosh
    const notes = [880, 783.99, 659.25, 523.25];
    notes.forEach((f, i) => {
      this.playTone(f, 0.12, 'sine', 0.06, i * 0.045);
    });
  }

  public playTrashSticker() {
    this.playTone(420, 0.13, 'triangle', 0.08, 0, 140);
  }

  public playCameraShutter() {
    const ctx = this.ready();
    if (!ctx) return;
    // Soft click burst + happy victory chord
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1800, ctx.currentTime);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
      src.stop(ctx.currentTime + 0.08);
    }
    // Celebratory chime arpeggio
    const fanfare = [523.25, 659.25, 783.99, 1046.5];
    fanfare.forEach((freq, i) => {
      this.playTone(freq, 0.36, 'triangle', 0.08, 0.1 + i * 0.075);
    });
  }
}

export const soundEngine = new SoundEngine();
