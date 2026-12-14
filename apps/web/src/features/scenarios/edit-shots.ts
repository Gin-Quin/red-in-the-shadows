import {
  maxShotSeconds,
  minShotSeconds,
  setShotSeconds,
  shotDefaults,
  shotSeconds,
  shotStarts,
  type Shot,
} from "../../../../../packages/game/src/scenario";
import type { Media } from "./MediaCatalog";
import { splitDurations } from "./duplicate-shot";
import { acceptedTypes } from "./media-drop";

type ShotMedia = Pick<Media, "id" | "type">;

/** Retrouve le plan repère au choix du média, même si la liste a bougé. */
export function insertShot(shots: Shot[], item: ShotMedia, beforeId?: string) {
  const index =
    beforeId === undefined
      ? shots.length
      : shots.findIndex((shot) => shot.id === beforeId);
  if (index < 0 || !acceptedTypes.plans.includes(item.type)) return;
  const base = {
    id: crypto.randomUUID(),
    asset: item.id,
    seconds: shotSeconds,
    ...shotDefaults,
  };
  if (beforeId !== undefined) {
    const previous = shots[index - 1];
    if (!previous) return;
    const split = splitDurations(previous.seconds);
    if (!split) return;
    setShotSeconds(previous, split.first);
    base.seconds = split.second;
  }
  shots.splice(
    index,
    0,
    item.type.startsWith("video/")
      ? { kind: "video", sound: true, ...base }
      : { kind: "image", ...base },
  );
  return shots[index];
}

/** Retrait ou déplacement : combler le temps libéré avant de partager
 * l’intervalle d’arrivée. Vérifier les deux emplacements avant toute mutation. */
export function relocateShot(shots: Shot[], from: number, to?: number) {
  const shot = shots[from];
  if (!shot || from === to) return;
  const previous = shots[from - 1];
  const last = shots.length - 1;
  if ((from < last && !previous) || to === 0)
    return "Le premier plan commence à 0 s. Cette action décalerait les autres plans.";
  const merged =
    previous && from < last
      ? Math.round((previous.seconds + shot.seconds) * 1000) / 1000
      : undefined;
  if (merged !== undefined && merged > maxShotSeconds)
    return "Le plan précédent dépasserait la durée maximale de 600 s.";
  const target =
    to !== undefined && to < last ? shots[to < from ? to - 1 : to] : undefined;
  const split = target && splitDurations(target.seconds);
  if (target && !split)
    return "Le plan à cet emplacement est trop court pour être partagé.";
  if (previous && merged !== undefined) setShotSeconds(previous, merged);
  shots.splice(from, 1);
  if (to !== undefined) {
    if (target && split) {
      setShotSeconds(target, split.first);
      setShotSeconds(shot, split.second);
    }
    shots.splice(to, 0, shot);
  }
}

/** Les métadonnées peuvent arriver après l’ajout d’un autre plan. */
export function applyVideoLength(shots: Shot[], shot: Shot, seconds: number) {
  if (shots.at(-1)?.id !== shot.id || shot.seconds !== shotSeconds)
    return false;
  setShotSeconds(shot, seconds);
  return true;
}

/** Déplacer uniquement la coupe entre deux plans, en millisecondes entières.
 * Les deux débuts voisins (ou la fin de la scène) restent fixes. */
export function setShotStart(
  shots: Shot[],
  index: number,
  value: number,
  relative: boolean,
) {
  const previous = shots[index - 1];
  const shot = shots[index];
  if (!previous || !shot) return;
  const from = relative ? 0 : shotStarts(shots)[index - 1]!;
  const total =
    Math.round(previous.seconds * 1000) + Math.round(shot.seconds * 1000);
  const min = minShotSeconds * 1000;
  const max = maxShotSeconds * 1000;
  const first = Math.min(
    max,
    total - min,
    Math.max(min, total - max, Math.round((value - from) * 1000)),
  );
  setShotSeconds(previous, first / 1000);
  setShotSeconds(shot, (total - first) / 1000);
}

/** Seul le dernier plan peut modifier la fin de la cinématique. */
export function resizeShot(shots: Shot[], index: number, seconds: number) {
  const shot = shots[index];
  if (!shot) return;
  if (index === shots.length - 1) return setShotSeconds(shot, seconds);
  const previous = shots[index - 1];
  if (previous)
    setShotStart(shots, index, previous.seconds + shot.seconds - seconds, true);
}

export function replaceShotImage(shot: Shot, item: ShotMedia) {
  if (
    shot.kind !== "image" ||
    !acceptedTypes.shotImage.includes(item.type) ||
    shot.asset === item.id
  )
    return false;
  shot.asset = item.id;
  return true;
}
