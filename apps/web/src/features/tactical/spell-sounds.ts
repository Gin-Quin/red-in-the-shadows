import type { spellClips } from "./spell-clips";

export type OriginalSpell =
  "forceCast" | "lightningCast" | "arcHit" | "frostCast" | "chainCast";
export type SpellSound = keyof typeof spellClips | OriginalSpell;
type AttackSounds = { cast: SpellSound; impact?: SpellSound };

const force = { cast: "forceCast" } as const;

const attacks: Record<string, AttackSounds> = {
  "force-bolt": force,
  spark: { cast: "emberCast", impact: "emberHit" },
  "frost-shard": { cast: "frostCast" },
  fireball: { cast: "fireCast", impact: "fireHit" },
  inferno: { cast: "infernoCast", impact: "fireHit" },
  "lightning-bolt": { cast: "lightningCast", impact: "arcHit" },
  "chain-lightning": { cast: "chainCast" },
  shockwave: { cast: "waveCast" },
  "gravity-well": { cast: "gravityCast" },
  "stone-prison": { cast: "stoneCast", impact: "stoneHit" },
};

export function spellAttackSounds(id: string): AttackSounds {
  return attacks[id] ?? force;
}

export function invocationSound(specialization?: string): SpellSound {
  if (specialization === "demons") return "demonArrival";
  if (specialization === "elementals") return "elementalArrival";
  return "spiritArrival";
}
