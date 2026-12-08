import spellsUrl from "../../assets/audio/spells.mp3" with { type: "file" };
import conversion from "../../assets/audio/freedroid/Spell_ForceToEnergy_Sound_0.ogg" with { type: "file" };
import pulse from "../../assets/audio/freedroid/Single_Pulse.ogg" with { type: "file" };
import missile from "../../assets/audio/wesnoth/magic-missile-2-miss.ogg" with { type: "file" };
import chill from "../../assets/audio/wesnoth/magic-dark.ogg" with { type: "file" };
import lightning from "../../assets/audio/wesnoth/lightning.ogg" with { type: "file" };
import type { OriginalSpell } from "./spell-sounds";

export { spellsUrl };
export const originalFiles = {
  forceCast: { url: missile, game: "wesnoth" },
  frostCast: { url: chill, game: "wesnoth" },
  chainCast: { url: lightning, game: "wesnoth" },
  lightningCast: { url: conversion, game: "freedroid" },
  arcHit: { url: pulse, game: "freedroid" },
} as const satisfies Record<OriginalSpell, { url: string; game: string }>;
export const originalGain = 0.4;

/** Mixage commun à la table et aux pages d’écoute. */
export function combatOutput(context: BaseAudioContext) {
  const compressor = context.createDynamicsCompressor();
  compressor.threshold.value = -13;
  compressor.ratio.value = 4;
  const master = context.createGain();
  master.gain.value = 0.37;
  compressor.connect(master).connect(context.destination);
  return compressor;
}
