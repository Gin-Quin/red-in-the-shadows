import { $ } from "@gin-quin/voby";
import bankUrl from "../../assets/audio/combat.mp3" with { type: "file" };
import {
  combatOutput,
  originalGain,
  originalFiles,
  spellsUrl,
} from "./spell-audio";
import type { OriginalSpell } from "./spell-sounds";
import { spellClips } from "./spell-clips";
import { clips } from "./sound-clips";

export const muted = $(false);
const allClips = { ...clips, ...spellClips };
type Sound = keyof typeof allClips | OriginalSpell;

function isClip(sound: Sound): sound is keyof typeof allClips {
  return Object.hasOwn(allClips, sound);
}

function sampleBank(url: string) {
  let buffer: AudioBuffer | undefined;
  let loading: Promise<void> | undefined;
  return {
    get buffer() {
      return buffer;
    },
    load(ctx: AudioContext) {
      return (loading ??= fetch(url)
        .then(async (response) => {
          if (!response.ok) throw Error();
          buffer = await ctx.decodeAudioData(await response.arrayBuffer());
        })
        .catch(() => {
          loading = undefined;
        }));
    },
  };
}

export function combatAudio() {
  let context: AudioContext | undefined;
  let output: DynamicsCompressorNode;
  const combat = sampleBank(bankUrl);
  const spells = sampleBank(spellsUrl);
  const assets: Partial<Record<Sound, ReturnType<typeof sampleBank>>> =
    Object.fromEntries(
      Object.entries(originalFiles).map(([sound, { url }]) => [
        sound,
        sampleBank(url),
      ]),
    );
  let originalLevel: GainNode;
  let disposed = false;
  let generation = 0;
  const active = new Set<AudioBufferSourceNode>();
  const last = new Map<Sound, number>();

  function prepare() {
    if (disposed || muted() || !window.AudioContext) return;
    if (!context) {
      try {
        context = new AudioContext({ latencyHint: "interactive" });
      } catch {
        return;
      }
      output = combatOutput(context);
      originalLevel = context.createGain();
      originalLevel.gain.value = originalGain;
      originalLevel.connect(output);
    }
    void combat.load(context);
    void spells.load(context);
    for (const asset of Object.values(assets)) void asset.load(context);
  }
  function unlock() {
    prepare();
    if (context?.state === "suspended") void context.resume().catch(() => {});
  }
  function play(sound: Sound, at = 0, pan = 0) {
    if (muted() || disposed) return;
    unlock();
    if (!context) return;
    const bank =
      assets[sound] ?? (Object.hasOwn(spellClips, sound) ? spells : combat);
    if (bank.buffer && context.state === "running") {
      schedule(context, bank.buffer, sound, at, pan);
      return;
    }
    const ctx = context;
    const due = performance.now() + at;
    const current = generation;
    // Un premier geste peut arriver pendant le décodage ou la reprise du contexte.
    void Promise.all([bank.load(ctx), ctx.resume()])
      .then(() => {
        const remaining = due - performance.now();
        if (
          bank.buffer &&
          !disposed &&
          !muted() &&
          current === generation &&
          remaining > -80
        )
          schedule(ctx, bank.buffer, sound, Math.max(0, remaining), pan);
      })
      .catch(() => {});
  }
  function schedule(
    ctx: AudioContext,
    buffer: AudioBuffer,
    sound: Sound,
    at: number,
    pan: number,
  ) {
    let start = 0;
    let duration = buffer.duration;
    if (isClip(sound)) {
      const variants = allClips[sound];
      const next = ((last.get(sound) ?? -1) + 1) % variants.length;
      last.set(sound, next);
      [start, duration] = variants[next]!;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = 0.98 + Math.random() * 0.04;
    const stereo = ctx.createStereoPanner();
    stereo.pan.value = Math.max(-1, Math.min(1, pan)) * 0.55;
    source.connect(stereo).connect(assets[sound] ? originalLevel : output);
    active.add(source);
    source.onended = () => {
      active.delete(source);
      source.disconnect();
      stereo.disconnect();
    };
    source.start(ctx.currentTime + at / 1000, start, duration);
  }
  function silence() {
    generation++;
    for (const source of active) source.stop();
    active.clear();
  }
  return {
    prepare,
    unlock,
    play,
    silence,
    dispose() {
      disposed = true;
      silence();
      if (context) void context.close().catch(() => {});
    },
  };
}
