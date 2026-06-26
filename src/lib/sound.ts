import { getSoundEnabled } from "./storage";

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!getSoundEnabled()) return null;
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  volume = 0.08,
  attack = 0.01,
  decay = 0.15
): void {
  const ctx = getCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime);

  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + attack);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + decay);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + decay + 0.05);
}

function playNoise(duration: number, volume = 0.04): void {
  const ctx = getCtx();
  if (!ctx) return;

  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }

  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  source.buffer = buffer;
  filter.type = "highpass";
  filter.frequency.value = 2000;

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  source.start();
}

export const sounds = {
  /** 轻微 pencil tap */
  tap(): void {
    playTone(800, 0.08, "triangle", 0.06, 0.005, 0.08);
    playNoise(0.03, 0.02);
  },

  /** thinking 结束 pop */
  pop(): void {
    const ctx = getCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(300, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  },

  /** 保存成功 soft chime */
  chime(): void {
    playTone(523, 0.3, "sine", 0.06, 0.01, 0.3);
    setTimeout(() => playTone(659, 0.3, "sine", 0.05, 0.01, 0.3), 80);
    setTimeout(() => playTone(784, 0.4, "sine", 0.04, 0.01, 0.4), 160);
  },

  /** 换一家 paper flip */
  flip(): void {
    playNoise(0.12, 0.05);
    playTone(200, 0.15, "sawtooth", 0.03, 0.01, 0.12);
  },

  /** 打字机 tick */
  type(): void {
    playTone(1200, 0.03, "square", 0.02, 0.001, 0.03);
  },
};
