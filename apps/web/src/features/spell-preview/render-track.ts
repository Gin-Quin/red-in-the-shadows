import {
  combatOutput,
  originalFiles,
  originalGain,
  spellsUrl,
} from "../tactical/spell-audio";
import { spellClips } from "../tactical/spell-clips";
import { original, type Track } from "./library";

const files = new Map<string, Promise<AudioBuffer>>();
function decode(url: string, context: BaseAudioContext) {
  let promise = files.get(url);
  if (!promise) {
    promise = fetch(url)
      .then(async (response) => {
        if (!response.ok) throw new Error("Audio indisponible");
        return context.decodeAudioData(await response.arrayBuffer());
      })
      .catch((error) => {
        files.delete(url);
        throw error;
      });
    files.set(url, promise);
  }
  return promise;
}

/** Rendu centré et à hauteur fixe pour des comparaisons reproductibles. */
export async function renderTrack(track: Track): Promise<AudioBuffer> {
  const sampleRate = 44100;
  const decoder = new OfflineAudioContext(2, 1, sampleRate);
  const parts = await Promise.all(
    track.parts.map(async ({ sound, at }) => {
      if (original(sound)) {
        const buffer = await decode(originalFiles[sound].url, decoder);
        return {
          buffer,
          start: 0,
          duration: buffer.duration,
          at,
          level: originalGain,
        };
      }
      const buffer = await decode(spellsUrl, decoder);
      const [start, duration] = spellClips[sound][0];
      return { buffer, start, duration, at, level: 1 };
    }),
  );
  const duration = Math.max(...parts.map((p) => p.at + p.duration));
  const mix = new OfflineAudioContext(
    2,
    Math.ceil((duration + 0.015) * sampleRate),
    sampleRate,
  );
  const output = combatOutput(mix);
  for (const p of parts) {
    const source = mix.createBufferSource();
    source.buffer = p.buffer;
    const gain = mix.createGain();
    gain.gain.value = p.level;
    source.connect(gain).connect(output);
    source.start(p.at, p.start, p.duration);
  }
  return mix.startRendering();
}
