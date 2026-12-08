import { d6, lightningOf, successes } from "../../game/src/combat";

export const kinds = ["base", "effects", "power"] as const;
export type Kind = (typeof kinds)[number];
export type Pool = Record<Kind, number>;
export type Mark = "success" | "bolt" | "fatigue" | "blank";

export const names: Record<Kind, string> = {
  base: "Dés de base",
  effects: "Dés d’effets",
  power: "Dés de pouvoir",
};
export const faces = [3, 4, 1, 6, 2, 5] as const; // Ordre des matériaux Three.js : +X, −X, +Y, −Y, +Z, −Z.
export const maxDice = 24;
export function markings(
  kind: Kind,
  face: number,
  threshold: number,
): { mark: Mark; count: number } {
  if (kind === "power" && face === 1) return { mark: "fatigue", count: 1 };
  const count =
    kind === "base" ? successes([face], threshold) : lightningOf([face]);
  return {
    mark: count === 0 ? "blank" : kind === "base" ? "success" : "bolt",
    count,
  };
}
export function draw(pool: Pool, die = d6) {
  return kinds.flatMap((kind) =>
    Array.from({ length: pool[kind] }, () => ({ kind, face: die() })),
  );
}
export type Dice = ReturnType<typeof draw>;
export function totals(dice: Dice, threshold: number) {
  const result = { success: 0, bolt: 0, fatigue: 0 };
  for (const { kind, face } of dice) {
    const { mark, count } = markings(kind, face, threshold);
    if (mark !== "blank") result[mark] += count;
  }
  return result;
}
