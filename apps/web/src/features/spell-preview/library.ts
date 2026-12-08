import { contactTime } from "../tactical/combat-cues";
import { originalFiles } from "../tactical/spell-audio";
import {
  spellAttackSounds,
  type SpellSound,
  type OriginalSpell,
} from "../tactical/spell-sounds";

export const gameIds = ["flare", "freedroid", "wesnoth"] as const;
export type Game = (typeof gameIds)[number];
export interface Track {
  name: string;
  art: string;
  parts: { sound: SpellSound; at: number }[];
}

export function original(sound: SpellSound): sound is OriginalSpell {
  return Object.hasOwn(originalFiles, sound);
}
export function sourceGame(sound: SpellSound): Game {
  return original(sound) ? originalFiles[sound].game : "flare";
}
export const games = {
  flare: "Flare",
  freedroid: "FreedroidRPG",
  wesnoth: "The Battle for Wesnoth",
} as const;

const cueNames: Record<SpellSound, string> = {
  forceCast: "Projectile magique",
  emberCast: "Étincelle · départ",
  emberHit: "Étincelle · contact",
  fireCast: "Boule de feu · départ",
  fireHit: "Explosion de feu",
  infernoCast: "Brasier · départ",
  frostCast: "Vague de froid",
  lightningCast: "Conversion d’énergie",
  chainCast: "Décharge de foudre",
  arcHit: "Contact électrique",
  waveCast: "Onde de choc · départ",
  gravityCast: "Pesanteur · départ",
  stoneCast: "Prison de pierre · départ",
  stoneHit: "Impact de pierre",
  restoreCast: "Soin · amorce",
  mend: "Soin · guérison",
  spiritArrival: "Souffle de l’esprit",
  elementalArrival: "Arrivée de l’élémentaire",
  demonArrival: "Grognement du démon",
};
const attackNames = [
  ["fireball", "Boule de feu"],
  ["force-bolt", "Trait de force"],
  ["frost-shard", "Éclat de givre"],
  ["lightning-bolt", "Foudre"],
  ["spark", "Étincelle"],
  ["chain-lightning", "Éclair en chaîne"],
  ["inferno", "Brasier"],
  ["shockwave", "Onde de choc"],
  ["gravity-well", "Pesanteur"],
  ["stone-prison", "Prison de pierre"],
] as const;
const tracks: Track[] = attackNames.map(([art, name]) => {
  const { cast, impact } = spellAttackSounds(art);
  const parts: Track["parts"] = [{ sound: cast, at: 0 }];
  if (impact) parts.push({ sound: impact, at: contactTime.spell / 1000 });
  return { art, name, parts };
});
tracks.push(
  {
    art: "minor-heal",
    name: "Soins mineurs",
    parts: [
      { sound: "restoreCast", at: 0 },
      { sound: "mend", at: 0.12 },
    ],
  },
  {
    art: "rat-spirit",
    name: "Invocation d’un esprit",
    parts: [{ sound: "spiritArrival", at: 0 }],
  },
  {
    art: "cinder-wisp",
    name: "Invocation d’un élémentaire",
    parts: [{ sound: "elementalArrival", at: 0 }],
  },
  {
    art: "debt-collector",
    name: "Invocation d’un démon",
    parts: [{ sound: "demonArrival", at: 0 }],
  },
);

export function library(game: Game) {
  const belongs = (sound: SpellSound) => sourceGame(sound) === game;
  const complete = tracks.filter((track) =>
    track.parts.some((p) => belongs(p.sound)),
  );
  const single = new Map<SpellSound, Track>();
  for (const track of complete)
    for (const { sound } of track.parts)
      if (belongs(sound) && !single.has(sound))
        single.set(sound, {
          name: cueNames[sound],
          art: track.art,
          parts: [{ sound, at: 0 }],
        });
  return { complete, isolated: [...single.values()] };
}
