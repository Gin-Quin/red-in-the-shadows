import { expect, test } from "bun:test";
import { spellsCatalog } from "../../../../../content/catalogs";
import { invocationSound, spellAttackSounds } from "./spell-sounds";
import { strikePath } from "./combat-fx";
import {
  contactSound,
  contactTime,
  departures,
  strikeDuration,
} from "./combat-cues";

test("un tir raté frôle le portrait avant de continuer au-delà de sa case", () => {
  for (const distance of [0.75, 1, 6, 40]) {
    for (const seed of [1, 2]) {
      const aim = -Math.PI / 3;
      const path = strikePath(aim, distance, false, false, 0, seed);
      const angle = path.angle - aim;
      // Distance minimale de la droite au centre du portrait (rayon de 0,45 case).
      expect(Math.abs(distance * Math.sin(angle))).toBeGreaterThan(0.45);
      expect(path.length * Math.cos(angle)).toBeGreaterThan(distance);
    }
  }
});

test("la rafale atteint le jeton trois fois pendant la durée de l’animation", () => {
  const shots = departures("rifle");
  expect(shots).toHaveLength(3);
  for (const [round, start] of shots.entries()) {
    const path = strikePath(0, 4, true, false, round, 42);
    expect(path.length * Math.cos(path.angle)).toBeCloseTo(4);
    expect(Math.abs(path.length * Math.sin(path.angle))).toBeLessThan(0.45);
    expect(start + contactTime.rifle).toBeLessThan(
      shots[round + 1] ?? strikeDuration,
    );
  }
  expect(departures("pistol")).toEqual([0]);
  expect(departures("sniper")).toEqual([0]);
});

test("le son au contact dépend du projectile et de l’issue du jet", () => {
  expect(contactSound("rifle", false)).toBe("flyby");
  expect(contactSound("blade", false)).toBeUndefined();
  expect(contactSound("pistol", true, "armor")).toBe("vest");
  expect(contactSound("sniper", true, "metal")).toBe("metal");
  expect(contactSound("pistol", true, "body")).toBe("contact");
  expect(contactSound("spell", true)).toBeUndefined();
});

test("chaque sort d’attaque du catalogue possède un départ distinct, avec un contact facultatif", () => {
  const casts = Object.values(spellsCatalog.definitions)
    .filter((spell) => spell.resolution === "attack")
    .map((spell) => spellAttackSounds(spell.id).cast);
  expect(new Set(casts).size).toBe(casts.length);
  expect(spellAttackSounds("spark").impact).toBe("emberHit");
  expect(spellAttackSounds("lightning-bolt").impact).toBe("arcHit");
  for (const id of [
    "force-bolt",
    "shockwave",
    "gravity-well",
    "frost-shard",
    "chain-lightning",
    "unknown",
  ])
    expect(spellAttackSounds(id).impact).toBeUndefined();
  expect(["spirits", "elementals", "demons"].map(invocationSound)).toEqual([
    "spiritArrival",
    "elementalArrival",
    "demonArrival",
  ]);
});
