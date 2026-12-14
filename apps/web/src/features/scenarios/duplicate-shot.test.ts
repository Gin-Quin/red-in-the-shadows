import { expect, test } from "bun:test";
import {
  shotDefaults,
  shotStarts,
  type Shot,
} from "../../../../../packages/game/src/scenario";
import { splitDurations, duplicateShot } from "./duplicate-shot";

test("la copie d’un plan garde le média et possède sa caméra et ses effets", () => {
  const shot: Shot = {
    ...shotDefaults,
    id: "original",
    kind: "image",
    asset: "ville",
    seconds: 2.125,
    camera: {
      from: { x: 50, y: 50, zoom: 100 },
      steps: [{ x: 10, y: 90, zoom: 175, seconds: 1.75 }],
    },
    effects: [{ id: "signal", kind: "signalLoss", at: 1.76, duration: 1.1 }],
  };
  const copy = duplicateShot(shot);
  expect(copy.id).not.toBe(shot.id);
  expect(copy.effects![0]!.id).not.toBe(shot.effects![0]!.id);
  expect(copy).toEqual({
    ...shot,
    id: copy.id,
    effects: [{ ...shot.effects![0]!, id: copy.effects![0]!.id }],
  });
  if (copy.kind !== "image") throw new Error("Image attendue");
  copy.camera!.steps[0]!.zoom = 300;
  copy.effects!.pop();
  expect(shot.camera!.steps[0]!.zoom).toBe(175);
  expect(shot.effects).toHaveLength(1);
});

test("la copie d’une vidéo conserve le son désactivé et les fondus", () => {
  const shot: Shot = {
    ...shotDefaults,
    id: "original",
    kind: "video",
    asset: "clip",
    seconds: 3.5,
    sound: false,
    crossfade: true,
    fadeIn: 125,
    fadeOut: 0,
  };
  const copy = duplicateShot(shot);
  expect(copy.id).not.toBe(shot.id);
  expect(copy).toEqual({ ...shot, id: copy.id });
});

test("la copie démarre à mi-plan sans décaler les suivants ni la fin", () => {
  const shot: Shot = {
    ...shotDefaults,
    id: "original",
    kind: "image",
    asset: "ville",
    seconds: 2.125,
  };
  const before = { ...shot, id: "avant", seconds: 4 };
  const after = { ...shot, id: "après", seconds: 3 };
  const starts = shotStarts([before, shot, after]);
  const durations = splitDurations(shot.seconds)!;
  const copy = duplicateShot(shot);
  shot.seconds = durations.first;
  copy.seconds = durations.second;
  expect(shotStarts([before, shot, copy, after])).toEqual([
    0,
    4,
    5.063,
    starts[2]!,
    starts[3]!,
  ]);
  expect(shotStarts([before, shot, copy])).toEqual([0, 4, 5.063, starts[2]!]);
});

test("chaque moitié doit durer au moins dix millisecondes", () => {
  expect(splitDurations(0.019)).toBeUndefined();
  expect(splitDurations(0.02)).toEqual({
    first: 0.01,
    second: 0.01,
  });
});
