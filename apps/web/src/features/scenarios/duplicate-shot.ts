import {
  minShotSeconds,
  type Shot,
} from "../../../../../packages/game/src/scenario";

/** Une insertion ou une copie partage le temps disponible, même en mode
 * relatif. La première moitié reçoit l’éventuelle milliseconde impaire. */
export function splitDurations(seconds: number) {
  const total = Math.round(seconds * 1000);
  if (total < 2 * minShotSeconds * 1000) return;
  const first = Math.round(total / 2);
  return { first: first / 1000, second: (total - first) / 1000 };
}

/** Même média, avec des réglages indépendants. */
export function duplicateShot(shot: Shot): Shot {
  const copy = structuredClone(shot);
  copy.id = crypto.randomUUID();
  for (const effect of copy.effects ?? []) effect.id = crypto.randomUUID();
  return copy;
}
