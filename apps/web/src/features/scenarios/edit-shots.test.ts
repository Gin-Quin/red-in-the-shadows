import { expect, test } from "bun:test";
import {
  setShotSeconds,
  shotDefaults,
  shotSeconds,
  shotStarts,
  type Shot,
} from "../../../../../packages/game/src/scenario";
import {
  applyVideoLength,
  insertShot,
  relocateShot,
  replaceShotImage,
  resizeShot,
  setShotStart,
} from "./edit-shots";

const image = { id: "ville", type: "image/png" };
const video = { id: "clip", type: "video/mp4" };

test("ajouter à la fin prolonge la scène, même vide", () => {
  const shots: Shot[] = [];
  expect(shotStarts(shots)).toEqual([0]);
  insertShot(shots, image);
  resizeShot(shots, 0, 2.125);
  const last = insertShot(shots, video)!;
  expect(last.seconds).toBe(shotSeconds);
  expect(applyVideoLength(shots, last, 0.875)).toBe(true);
  expect(shotStarts(shots)).toEqual([0, 2.125, 3]);
  resizeShot(shots, 0, 3.375);
  resizeShot(shots, 1, 4);
  expect(shotStarts(shots)).toEqual([0, 2.125, 6.125]);
});

test("insérer un plan partage le précédent au millième et conserve tous les débuts et la fin", () => {
  const shots: Shot[] = [];
  const first = insertShot(shots, image)!;
  first.seconds = 2.125;
  first.effects = [
    { id: "flash", kind: "signalLoss", at: 1.75, duration: 0.25 },
  ];
  const next = insertShot(shots, image)!;
  const last = insertShot(shots, image)!;
  const middle = insertShot(shots, video, next.id)!;
  expect(shots).toEqual([first, middle, next, last]);
  expect(new Set(shots.map(({ id }) => id)).size).toBe(4);
  expect(middle).toMatchObject({
    ...shotDefaults,
    kind: "video",
    asset: video.id,
    seconds: 1.062,
    sound: true,
  });
  expect(first.effects[0]).toMatchObject({ at: 1.053, duration: 0.01 });
  expect(shotStarts(shots)).toEqual([0, 1.063, 2.125, 7.125, 12.125]);
  insertShot(shots, image, next.id);
  expect(shotStarts(shots)).toEqual([0, 1.063, 1.594, 2.125, 7.125, 12.125]);
});

test("aucune insertion avant 0 ou sans place pour deux plans de 10 ms", () => {
  const shots: Shot[] = [];
  const first = insertShot(shots, image)!;
  const last = insertShot(shots, image)!;
  first.seconds = 0.019;
  const before = structuredClone(shots);
  expect(insertShot(shots, image, first.id)).toBeUndefined();
  expect(insertShot(shots, video, last.id)).toBeUndefined();
  expect(shots).toEqual(before);
  first.seconds = 0.02;
  expect(insertShot(shots, image, last.id)?.seconds).toBe(0.01);
  expect(shotStarts(shots)).toEqual([0, 0.01, 0.02, 5.02]);
});

test("les métadonnées tardives d’une vidéo ne décalent jamais un autre plan", () => {
  const shots: Shot[] = [];
  const clip = insertShot(shots, video)!;
  const second = insertShot(shots, image)!;
  expect(applyVideoLength(shots, clip, 10)).toBe(false);
  expect(shotStarts(shots)).toEqual([0, 5, 10]);
  second.seconds = 10;
  const last = insertShot(shots, video)!;
  const middle = insertShot(shots, video, last.id)!;
  expect(applyVideoLength(shots, middle, 30)).toBe(false);
  setShotSeconds(last, 2);
  expect(applyVideoLength(shots, last, 30)).toBe(false);
  expect(shotStarts(shots)).toEqual([0, 5, 10, 15, 17]);
});

test("retoucher le début absolu, relatif ou la durée ne déplace que le plan inséré", () => {
  const shots: Shot[] = [];
  insertShot(shots, image)!.seconds = 80.1;
  insertShot(shots, image)!.seconds = 5.1;
  const next = insertShot(shots, image)!;
  next.seconds = 2.14;
  insertShot(shots, image, next.id);
  setShotStart(shots, 2, 82.6, false);
  expect(shotStarts(shots)).toEqual([0, 80.1, 82.6, 85.2, 87.34]);
  setShotStart(shots, 2, 3.001, true);
  expect(shotStarts(shots)).toEqual([0, 80.1, 83.101, 85.2, 87.34]);
  resizeShot(shots, 2, 2.6);
  expect(shotStarts(shots)).toEqual([0, 80.1, 82.6, 85.2, 87.34]);
  resizeShot(shots, 2, 600);
  expect(shotStarts(shots)).toEqual([0, 80.1, 80.11, 85.2, 87.34]);
});

test("déplacer puis retirer un plan conserve chaque autre début dans les deux sens", () => {
  for (const from of [1, 2, 3, 4]) {
    for (const to of [1, 2, 3, 4, undefined]) {
      const shots: Shot[] = [];
      for (const seconds of [2.125, 3.141, 0.02, 0.125, 4.25])
        insertShot(shots, image)!.seconds = seconds;
      const starts = shotStarts(shots);
      const initial = new Map(shots.map((shot, i) => [shot.id, starts[i]]));
      const moved = shots[from]!;
      expect(relocateShot(shots, from, to)).toBeUndefined();
      expect(shots.indexOf(moved)).toBe(to ?? -1);
      const after = shotStarts(shots);
      shots.forEach((shot, i) => {
        if (shot !== moved) expect(after[i]).toBe(initial.get(shot.id));
      });
    }
  }
});

test("un déplacement impossible ne modifie aucun plan", () => {
  const shots: Shot[] = [];
  for (const seconds of [599, 3, 0.019, 1])
    insertShot(shots, image)!.seconds = seconds;
  const before = structuredClone(shots);
  expect(relocateShot(shots, 0)).toBeString();
  expect(relocateShot(shots, 2, 0)).toBeString();
  expect(relocateShot(shots, 1)).toBeString();
  expect(relocateShot(shots, 1, 2)).toBeString();
  expect(shots).toEqual(before);
});

test("une insertion suit le plan déplacé et s’annule si ce plan a disparu", () => {
  const shots: Shot[] = [];
  const first = insertShot(shots, image)!;
  const last = insertShot(shots, video)!;
  shots.reverse();
  const added = insertShot(shots, image, first.id)!;
  expect(shots).toEqual([last, added, first]);
  shots.pop();
  expect(insertShot(shots, image, first.id)).toBeUndefined();
  expect(shots).toEqual([last, added]);
});

test("remplacer une image conserve le plan, son cadrage, ses effets et ses fondus", () => {
  const shot: Shot = {
    ...shotDefaults,
    id: "plan",
    kind: "image",
    asset: image.id,
    seconds: 3.125,
    fadeIn: 350,
    crossfade: true,
    vignette: false,
    camera: {
      from: { x: 50, y: 50, zoom: 100 },
      steps: [{ x: 30, y: 40, zoom: 170, seconds: 0 }],
    },
    effects: [{ id: "signal", kind: "signalLoss", at: 1, duration: 0.5 }],
  };
  const before = structuredClone(shot);
  expect(replaceShotImage(shot, { id: "nuit", type: "image/avif" })).toBe(true);
  expect(shot).toEqual({ ...before, asset: "nuit" });
});

test("le remplacement ignore la même image et refuse les vidéos", () => {
  const shots: Shot[] = [];
  const still = insertShot(shots, image)!;
  const clip = insertShot(shots, video)!;
  const before = structuredClone(shots);
  expect(replaceShotImage(still, image)).toBe(false);
  expect(replaceShotImage(still, video)).toBe(false);
  expect(replaceShotImage(clip, image)).toBe(false);
  expect(shots).toEqual(before);
});
