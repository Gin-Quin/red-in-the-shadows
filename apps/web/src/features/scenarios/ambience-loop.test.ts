import { expect, test } from "bun:test";
import { joinAmbienceLoop } from "./ambience-loop";

function buffer(channels: Float32Array<ArrayBuffer>[], sampleRate: number) {
  const length = channels[0]!.length;
  return {
    length,
    sampleRate,
    duration: length / sampleRate,
    numberOfChannels: channels.length,
    getChannelData: (channel: number) => channels[channel]!,
  };
}

test("le raccord relie chaque canal avant le silence de fin", () => {
  const channels = [0.2, -0.3].map((level) => {
    const samples = new Float32Array(1000).fill(level);
    samples.fill(0, 950);
    return samples;
  });
  const end = joinAmbienceLoop(buffer(channels, 1000));
  expect(end).toBe(0.85);
  for (const samples of channels) {
    expect(samples[0]).toBe(samples[849]!);
    expect(samples[149]).toBe(samples[150]!);
    expect(samples.slice(0, 850).every((s) => Math.abs(s) > 0.1)).toBe(true);
  }
});

test("une ambiance très courte garde une boucle de durée positive", () => {
  for (const length of [1, 4, 8, 320]) {
    const samples = new Float32Array(length).fill(0.25);
    const end = joinAmbienceLoop(buffer([samples], 1000)) * 1000;
    expect(end).toBeGreaterThanOrEqual(length * 0.75);
    expect(end).toBeLessThanOrEqual(length);
    expect(samples.every(Number.isFinite)).toBe(true);
  }
});
