/**
 * Ancient Fog — Procedural Web Audio Wind Soundscape
 * Project by Md Arman Alam (@Fog0verGraves) — Copyright (c) 2026 All Rights Reserved
 */
import type { StateStore } from "./state.js";

export function initAmbientAudio(store: StateStore): void {
  const toggleBtnEl = document.getElementById("toggleAudioBtn");
  if (!toggleBtnEl) return;
  const toggleBtn = toggleBtnEl;

  let ctx: AudioContext | null = null;
  let masterGain: GainNode | null = null;

  function ensureAudioGraph(): void {
    if (ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    ctx = new AudioCtx();
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Soft pink/brown wind texture
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 2.2;
    }

    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 340;
    filter.Q.value = 0.7;

    // Gentle LFO breathing on the wind filter
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 110;
    lfo.connect(filter.frequency);
    lfo.start();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    source.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);
    source.start();
  }

  function updateAudioState(enabled: boolean): void {
    toggleBtn.setAttribute("aria-pressed", String(enabled));
    toggleBtn.textContent = enabled ? "Audio: On" : "Audio: Off";

    if (enabled) {
      ensureAudioGraph();
      if (ctx && masterGain) {
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(0.09, now, 0.45);
      }
    } else if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }
  }

  toggleBtn.addEventListener("click", () => {
    const next = !store.getState().ambientEnabled;
    store.setAmbientEnabled(next);
  });

  store.subscribe((state) => {
    updateAudioState(state.ambientEnabled);
  });

  updateAudioState(store.getState().ambientEnabled);
}
