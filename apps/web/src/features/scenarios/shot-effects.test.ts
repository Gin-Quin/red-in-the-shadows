import { expect, test } from "bun:test";
import {
  shotDefaults,
  type Shot,
} from "../../../../../packages/game/src/scenario";
import {
  cameraForShot,
  cameraPosition,
  easeInOut,
  framingAt,
  glitchAt,
  lastPunch,
  motionAt,
  progress,
  readShotTime,
  seedOf,
  stepped,
  stepTime,
  effectsForShot,
  activeAt,
  type TimedEffect,
} from "./shot-effects";

test("la courbe suit ease-in-out : symétrique, lente aux bords", () => {
  expect(easeInOut(0)).toBe(0);
  expect(easeInOut(1)).toBe(1);
  expect(easeInOut(0.5)).toBeCloseTo(0.5, 6);
  expect(easeInOut(0.25) + easeInOut(0.75)).toBeCloseTo(1, 6);
  expect(easeInOut(0.1)).toBeLessThan(0.1);
});

test("effacer un temps vaut zéro seulement si ce réglage le permet", () => {
  const empty = {
    value: "",
    valueAsNumber: NaN,
    validity: { badInput: false },
  };
  expect(readShotTime(empty, true)).toBe(0);
  expect(readShotTime(empty, false)).toBeNaN();
  expect(
    readShotTime({ ...empty, validity: { badInput: true } }, true),
  ).toBeNaN();
  expect(
    readShotTime({ ...empty, value: "0.64", valueAsNumber: 0.64 }, true),
  ).toBe(0.64);
});

test("la caméra passe par chaque étape à sa durée décimale", () => {
  const camera = {
    from: { x: 0, y: 0, zoom: 100 },
    steps: [
      { x: 100, y: 50, zoom: 200, seconds: 1.35 },
      { x: 50, y: 50, zoom: 300, seconds: 0.65 },
    ],
  };
  expect(framingAt(camera, 0)).toEqual(camera.from);
  expect(framingAt(camera, 1.35)).toEqual({ x: 100, y: 50, zoom: 200 });
  expect(framingAt(camera, 0.675).zoom).toBeCloseTo(150, 6);
  expect(framingAt(camera, 2)).toEqual({ x: 50, y: 50, zoom: 300 });
  expect(framingAt(camera, 99)).toEqual({ x: 50, y: 50, zoom: 300 });
});

test("à 0 s, le cadre Fin suit la durée du plan après les étapes fixes", () => {
  const from = { x: 0, y: 50, zoom: 100 };
  const end = { x: 100, y: 50, zoom: 200 };
  const camera = { from, steps: [{ ...end, seconds: 0 }] };
  expect(framingAt(cameraForShot(camera, 4), 2).zoom).toBeCloseTo(150);
  expect(framingAt(cameraForShot(camera, 2), 2)).toEqual(end);
  camera.steps.unshift({ ...from, seconds: 1.235 });
  const resolved = cameraForShot(camera, 3.735);
  expect(resolved.steps.map((step) => step.seconds)).toEqual([1.235, 2.5]);
  expect(framingAt(resolved, 2.485).zoom).toBeCloseTo(150);
  expect(framingAt(resolved, 3.735)).toEqual(end);
  expect(cameraForShot(camera, 1).steps.at(-1)!.seconds).toBe(0);
  expect(camera.steps.at(-1)!.seconds).toBe(0);
  camera.steps.at(-1)!.seconds = 0.75;
  expect(cameraForShot(camera, 4)).toEqual(camera);
});

test("les saccades ne gardent que N instants par seconde", () => {
  expect(stepped(0.49, 2)).toBe(0);
  expect(stepped(0.5, 2)).toBe(0.5);
  expect(stepped(0.99, 2)).toBe(0.5);
  // 0,5 × 12 tombe sur le 6ᵉ saut malgré les flottants.
  expect(stepped(0.5, 12)).toBeCloseTo(0.5, 9);
  const times = new Set(
    Array.from({ length: 600 }, (_, i) => stepped(i / 600, 12)),
  );
  expect(times.size).toBe(12);
  const camera = {
    from: { x: 0, y: 50, zoom: 100 },
    steps: [{ x: 100, y: 50, zoom: 100, seconds: 1 }],
  };
  // Mouvement haché : la caméra tient sa place entre deux sauts.
  expect(framingAt(camera, stepped(0.3, 4))).toEqual(
    framingAt(camera, stepped(0.49, 4)),
  );
  const effects: TimedEffect[] = [
    { id: "a", kind: "steps", rate: 2, at: 0.15, duration: 1 },
    { id: "b", kind: "steps", rate: 4, at: 1.15, duration: 1 },
  ];
  expect(stepTime(effects, 0.149)).toBeUndefined();
  expect(stepTime(effects, 0.6)).toBe(0.15);
  expect(stepTime(effects, 0.65)).toBe(0.65);
  expect(stepTime(effects, 1.15)).toBe(1.15);
  expect(stepTime(effects, 2.15)).toBeUndefined();
});

test("le tremblement est déterministe, propre au plan et proportionné", () => {
  const shake = (intensity: number, frequency = 1): TimedEffect[] => [
    { id: "x", kind: "shake", at: 0, duration: 10, intensity, frequency },
  ];
  const seed = seedOf("10000000-0000-4000-8000-000000000001");
  expect(seedOf("10000000-0000-4000-8000-000000000001")).toBe(seed);
  expect(motionAt(shake(50), 1.234, seed)).toEqual(
    motionAt(shake(50), 1.234, seed),
  );
  expect(motionAt(shake(50), 1.234, seed)).not.toEqual(
    motionAt(shake(50), 1.234, seed + 1),
  );
  const half = motionAt(shake(50), 0.7, seed);
  const full = motionAt(shake(100), 0.7, seed);
  expect(full.dx).toBeCloseTo(half.dx * 2, 9);
  expect(full.dy).toBeCloseTo(half.dy * 2, 9);
  // Le zoom couvre les bords que le tremblement découvre.
  expect(full.zoom).toBeCloseTo(1.08, 9);
  // Deux fois plus rapide : à mi-temps, la même position.
  expect(motionAt(shake(50, 2), 0.35, seed).dx).toBeCloseTo(half.dx, 9);
  // Au plus quelques pour cent de l’écran.
  for (let t = 0; t < 10; t += 0.01) {
    const { dx, dy } = motionAt(shake(100, 3), t, seed);
    expect(Math.abs(dx)).toBeLessThan(0.022);
    expect(Math.abs(dy)).toBeLessThan(0.019);
  }
});

test("secousses et coups de zoom ne jouent qu’à leur moment", () => {
  const quake: TimedEffect = {
    id: "q",
    kind: "quake",
    at: 1.25,
    duration: 0.5,
    intensity: 50,
  };
  expect(motionAt([quake], 1.2, 0)).toEqual({
    dx: 0,
    dy: 0,
    rotate: 0,
    zoom: 1,
  });
  expect(motionAt([quake], 1.3, 0).dx).not.toBe(0);
  expect(motionAt([quake], 1.75, 0).dx).toBe(0);

  const punch = { at: 0.5, every: 0.545 };
  expect(lastPunch(punch, 0.4)).toBeUndefined();
  expect(lastPunch(punch, 0.5)).toBe(0.5);
  expect(lastPunch(punch, 1.044)).toBe(0.5);
  expect(lastPunch(punch, 1.045)).toBeCloseTo(1.045, 9);
  expect(lastPunch({ at: 0.5, every: 0 }, 30)).toBe(0.5);
  const zoom = (t: number) =>
    motionAt(
      [{ id: "p", kind: "punch", ...punch, duration: 1, strength: 10 }],
      t,
      0,
    ).zoom;
  expect(zoom(1.5)).toBe(1);
  expect(zoom(0.5)).toBeCloseTo(1.1, 9);
  expect(zoom(0.7)).toBeLessThan(zoom(0.6));
  expect(zoom(1.045)).toBeCloseTo(1.1, 6);

  expect(progress({ at: 1, duration: 0.5 }, 0.9)).toBeUndefined();
  expect(progress({ at: 1, duration: 0.5 }, 1.25)).toBe(0.5);
  expect(progress({ at: 1, duration: 0.5 }, 2)).toBe(2);
});

test("les parasites tombent à la fréquence demandée, toujours aux mêmes instants", () => {
  for (const frequency of [0.5, 2, 7.5]) {
    let bursts = 0;
    let previous: number | undefined;
    for (let t = 0; t < 20; t += 0.001) {
      const p = glitchAt(t, frequency, 42);
      if (p !== undefined && previous === undefined) bursts++;
      previous = p;
    }
    expect(Math.abs(bursts - frequency * 20)).toBeLessThanOrEqual(1);
  }
  expect(glitchAt(3.21, 2, 42)).toBe(glitchAt(3.21, 2, 42));
});

test("la position d’un cadre reste entière entre les deux bords et résiste à une saisie vide", () => {
  expect(cameraPosition(-1, 50)).toBe(0);
  expect(cameraPosition(49.6, 20)).toBe(50);
  expect(cameraPosition(101, 50)).toBe(100);
  expect(cameraPosition(NaN, 32)).toBe(32);
});

test("les parasites et le tremblement suivent leur départ et la fin du plan", () => {
  const shot: Shot = {
    ...shotDefaults,
    id: "plan",
    asset: "image",
    kind: "image",
    seconds: 0.3,
    effects: [
      { id: "tv", kind: "tv", at: 0.1, frequency: 1, intensity: 50 },
      {
        id: "shake",
        kind: "shake",
        at: 0.1,
        duration: 0.2,
        frequency: 1,
        intensity: 50,
      },
    ],
  };
  const effects = effectsForShot(shot);
  expect(activeAt(effects[0]!, 0.099)).toBe(false);
  expect(activeAt(effects[0]!, 0.1)).toBe(true);
  expect(activeAt(effects[0]!, 0.299)).toBe(true);
  expect(activeAt(effects[0]!, 0.3)).toBe(false);
  expect(motionAt(effects, 0.099, 1).zoom).toBe(1);
  expect(motionAt(effects, 0.1, 1).zoom).toBeGreaterThan(1);
  expect(motionAt(effects, 0.3, 1).zoom).toBe(1);
  shot.seconds = 2;
  const longer = effectsForShot(shot);
  expect(longer.map((effect) => effect.duration)).toEqual([1.9, 0.2]);
});
