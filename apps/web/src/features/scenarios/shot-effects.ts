import {
  cameraSeconds,
  remainingSeconds,
  type Camera,
  type Framing,
  type Shot,
  type ShotEffect,
} from "../../../../../packages/game/src/scenario";

/*
 * Calculs purs des effets d’un plan, repris du rendu du clip « Municipales
 * 2170 » : tout dépend du temps `t` (secondes depuis le début du plan) et d’une
 * graine propre au plan. Une même image revient donc au même instant.
 */

const fract = (value: number) => value - Math.floor(value);
/** Pseudo-aléatoire déterministe, de 0 à 1 : même entrée, même valeur. */
export const hash = (n: number) =>
  fract(Math.sin(n * 127.1 + 311.7) * 43758.5453);

/** Graine d’un plan, tirée de son identifiant : chaque plan tremble à sa façon. */
export function seedOf(id: string) {
  let seed = 0;
  for (let i = 0; i < id.length; i++)
    seed = (seed * 31 + id.charCodeAt(i)) % 10_007;
  return seed;
}

/**
 * Courbe CSS `ease-in-out`, `cubic-bezier(0.42, 0, 0.58, 1)` : celle de la
 * caméra d’un plan sans effet, pour que les deux rendus suivent le même chemin.
 */
export function easeInOut(p: number) {
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  const curve = (s: number, a: number, b: number) =>
    3 * a * s * (1 - s) ** 2 + 3 * b * s * s * (1 - s) + s ** 3;
  // x(s) croît : dichotomie sur s.
  let low = 0;
  let high = 1;
  for (let i = 0; i < 30; i++) {
    const mid = (low + high) / 2;
    if (curve(mid, 0.42, 0.58) < p) low = mid;
    else high = mid;
  }
  return curve((low + high) / 2, 0, 1);
}

/** À la validation, effacer un temps peut valoir 0. Une saisie invalide reste distincte. */
export function readShotTime(
  input: {
    value: string;
    valueAsNumber: number;
    validity: { badInput: boolean };
  },
  emptyAsZero: boolean,
) {
  return emptyAsZero && input.value === "" && !input.validity.badInput
    ? 0
    : input.valueAsNumber;
}

/** Position en pourcentage de la marge disponible, saisie ou glissée. */
export const cameraPosition = (value: number, previous: number) =>
  Number.isFinite(value)
    ? Math.min(100, Math.max(0, Math.round(value)))
    : previous;

/** Résout le 0 du cadre Fin sans modifier les durées enregistrées. */
export function cameraForShot(camera: Camera, seconds: number): Camera {
  const last = camera.steps.at(-1);
  if (last?.seconds !== 0) return camera;
  const remaining = Math.max(
    0,
    remainingSeconds(seconds, cameraSeconds(camera)),
  );
  return {
    from: camera.from,
    steps: [...camera.steps.slice(0, -1), { ...last, seconds: remaining }],
  };
}

/** Cadrage de la caméra à `t` secondes : chaque étape part et arrive en douceur. */
export function framingAt(camera: Camera, t: number): Framing {
  let from = camera.from;
  let start = 0;
  for (const step of camera.steps) {
    if (t < start + step.seconds) {
      const p = easeInOut((t - start) / step.seconds);
      const mix = (a: number, b: number) => a + (b - a) * p;
      return {
        x: mix(from.x, step.x),
        y: mix(from.y, step.y),
        zoom: mix(from.zoom, step.zoom),
      };
    }
    from = step;
    start += step.seconds;
  }
  return { x: from.x, y: from.y, zoom: from.zoom };
}

/** Saccades : le temps n’avance que par `rate` sauts par seconde. */
export const stepped = (t: number, rate: number) =>
  // Marge : 0,5 × 12 tombe bien sur le saut 6, malgré l’arrondi des flottants.
  Math.floor(t * rate + 1e-9) / rate;

export type TimedEffect = ShotEffect & { duration: number };

/** Résout « Durée du plan » au lancement, sans figer la durée dans le scénario. */
export function effectsForShot(shot: Shot): TimedEffect[] {
  return (shot.effects ?? []).map((effect) => ({
    ...effect,
    duration: effect.duration ?? remainingSeconds(shot.seconds, effect.at),
  }));
}

/** Départ inclus, fin exclue, même pour 0,1 + 0,2 s. */
export const activeAt = (effect: TimedEffect, t: number) =>
  t >= effect.at && t - effect.at < effect.duration - 1e-9;

/** Temps de l’image retenue par les premières saccades actives, sinon lecture fluide. */
export function stepTime(effects: readonly TimedEffect[], t: number) {
  for (const effect of effects)
    if (effect.kind === "steps" && activeAt(effect, t))
      return effect.at + stepped(t - effect.at, effect.rate);
}

/**
 * Avancement d’un effet ponctuel, de 0 à 1 pendant sa durée ; `undefined`
 * avant. Après la fin, au-delà de 1 : la perte de signal et l’extinction
 * restent au noir.
 */
export function progress(
  effect: { at: number; duration: number },
  t: number,
): number | undefined {
  if (t < effect.at) return undefined;
  return (t - effect.at) / effect.duration;
}

/** Instant du dernier coup de zoom à `t`, ou `undefined` avant le premier. */
export function lastPunch(
  { at, every }: { at: number; every: number },
  t: number,
) {
  if (t < at) return undefined;
  return every > 0 ? at + Math.floor((t - at) / every + 1e-9) * every : at;
}

/**
 * Déplacement de l’image à `t`, appliqué au centre de l’écran : décalage en
 * fraction de la largeur, rotation en radians, zoom multiplicatif. Le
 * tremblement et la secousse zooment un peu pour cacher les bords.
 */
export interface Motion {
  dx: number;
  dy: number;
  rotate: number;
  zoom: number;
}

/** Les amplitudes du clip sont en pixels sur 1 920 de large. */
const px = (pixels: number) => pixels / 1920;
/** Pulsation principale du tremblement du clip, en radians par seconde. */
const shakePulse = 7.1;

export function motionAt(
  effects: readonly TimedEffect[],
  t: number,
  seed: number,
): Motion {
  const motion: Motion = { dx: 0, dy: 0, rotate: 0, zoom: 1 };
  for (const effect of effects) {
    if (!activeAt(effect, t)) continue;
    if (effect.kind === "shake") {
      // 50 % : la caméra à l’épaule du clip ; `frequency` en Hz.
      const a = effect.intensity / 50;
      const s = ((t - effect.at) * effect.frequency * 2 * Math.PI) / shakePulse;
      const ph = seed * 1.7;
      motion.dx +=
        a *
        px(
          11 * Math.sin(s * 7.1 + ph) +
            6 * Math.sin(s * 13.3 + ph * 2) +
            3 * Math.sin(s * 23.7),
        );
      motion.dy +=
        a *
        px(
          9 * Math.sin(s * 6.3 + ph * 3) +
            5 * Math.sin(s * 15.1 + ph) +
            3 * Math.sin(s * 27.1),
        );
      motion.rotate += a * 0.006 * Math.sin(s * 4.3 + ph);
      motion.zoom *= 1 + 0.04 * a;
    } else if (effect.kind === "quake") {
      const p = progress(effect, t);
      if (p === undefined || p >= 1) continue;
      // 50 % : la secousse du clip, qui s’amortit jusqu’à la fin.
      const amplitude = px(34 * (effect.intensity / 50) * (1 - p) ** 2);
      const local = t - effect.at;
      motion.dx += amplitude * Math.sin(local * 61);
      motion.dy += amplitude * Math.sin(local * 47 + 1);
      motion.zoom *= 1 + 2 * amplitude;
    } else if (effect.kind === "punch") {
      const hit = lastPunch(effect, t);
      if (hit === undefined) continue;
      motion.zoom *= 1 + (effect.strength / 100) * Math.exp(-(t - hit) * 8);
    }
  }
  return motion;
}

/**
 * Parasite de télévision en cours à `t` : un par période de `1 / frequency`
 * seconde, placé au hasard dans sa période. Avancement de 0 à 1, sinon
 * `undefined`.
 */
export function glitchAt(t: number, frequency: number, seed: number) {
  const period = 1 / frequency;
  const length = Math.min(0.22, period * 0.6);
  const k = Math.floor(t * frequency);
  const start = k * period + hash(k * 3.7 + seed) * (period - length);
  const local = t - start;
  return local >= 0 && local < length ? local / length : undefined;
}
