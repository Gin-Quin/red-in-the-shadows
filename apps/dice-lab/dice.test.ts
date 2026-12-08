import { expect, test } from "bun:test";
import { draw, faces, markings, maxDice, totals } from "@red/dice-3d/rules";
import {
  frameRate,
  layout,
  normals,
  simulate,
  size,
  topIndex,
} from "@red/dice-3d/simulation";

test("les six gravures suivent le seuil, les éclairs et le contrecoup", () => {
  for (let threshold = 1; threshold <= 6; threshold++) {
    for (const face of faces) {
      const count = face === 6 ? 2 : Number(face >= threshold);
      expect(markings("base", face, threshold)).toEqual({
        mark: count ? "success" : "blank",
        count,
      });
      const bolts = [0, 0, 0, 1, 1, 2][face - 1]!;
      const effect = { mark: bolts ? "bolt" : "blank", count: bolts } as const;
      expect(markings("effects", face, threshold)).toEqual(effect);
      expect(markings("power", face, threshold)).toEqual(
        face === 1 ? { mark: "fatigue", count: 1 } : effect,
      );
    }
  }
});
test("le total conserve les éclairs obtenus et la fatigue même sans succès", () => {
  const results = [3, 6, 1, 5];
  const dice = draw({ base: 1, effects: 1, power: 2 }, () => results.shift()!);
  expect(totals(dice, 4)).toEqual({ success: 0, bolt: 3, fatigue: 1 });
  expect(totals(dice, 3)).toEqual({ success: 1, bolt: 3, fatigue: 1 });
  expect(draw({ base: 0, effects: 0, power: 0 })).toEqual([]);
});
test("les dés chutent à la verticale avant le premier impact", () => {
  const { positions, width, height } = layout(6, 2);
  const frames = simulate(positions, width - 0.5, height - 0.5, () => 0.5);
  positions.forEach((point, i) => {
    const start = frames[0]![i]!.position;
    const falling = frames[frameRate / 4]![i]!.position;
    expect(start.y).toBeGreaterThan(point.y + 3 * size);
    expect(falling.y).toBeLessThan(start.y - size);
    for (const pose of [start, falling]) {
      expect(pose.x).toBeCloseTo(point.x);
      expect(pose.z).toBeCloseTo(point.z);
    }
  });
});
test("une réserve complète retombe dans le plateau, une face lisible vers le haut", () => {
  let seed = 5;
  const random = () =>
    (seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296;
  for (const aspect of [1.35, 2.55]) {
    const { width, height, positions } = layout(maxDice, aspect);
    const frames = simulate(positions, width - 0.5, height - 0.5, random);
    expect(frames.length).toBeGreaterThan(30);
    const last = frames.at(-1)!;
    expect(last).toHaveLength(maxDice);
    for (const { position, rotation } of last) {
      expect(Math.abs(position.x)).toBeLessThan(width / 2);
      expect(Math.abs(position.z)).toBeLessThan(height / 2);
      expect(position.y).toBeCloseTo(size / 2, 1);
      expect(rotation.vmult(normals[topIndex(rotation)]!).y).toBeGreaterThan(
        0.997,
      );
    }
  }
});
