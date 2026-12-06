/** IDs et libellés issus du livre : l’encodage stocke les IDs comme chaînes. */
export const attributes = {
  muscle: "Muscle",
  finesse: "Finesse",
  grit: "Grit",
  mind: "Mind",
  will: "Will",
  cool: "Cool",
  magic: "Magic",
} as const;
export const skills = {
  melee: {
    name: "Melee",
    attributeIds: ["muscle", "finesse"],
    combination: "maximum",
  },
  ranged: { name: "Ranged", attributeIds: ["finesse"], combination: "sum" },
  stealth: { name: "Stealth", attributeIds: ["finesse"], combination: "sum" },
  perception: {
    name: "Perception",
    attributeIds: ["cool"],
    combination: "sum",
  },
  hacking: { name: "Hacking", attributeIds: ["mind"], combination: "sum" },
  sorcery: { name: "Sorcery", attributeIds: ["magic"], combination: "sum" },
  summoning: { name: "Summoning", attributeIds: ["magic"], combination: "sum" },
  athletics: {
    name: "Athletics",
    attributeIds: ["muscle"],
    combination: "sum",
  },
  influence: { name: "Influence", attributeIds: ["cool"], combination: "sum" },
  piloting: { name: "Piloting", attributeIds: ["finesse"], combination: "sum" },
} as const;
export const specializations = {
  blades: { name: "Blades", skillId: "melee" },
  whips: { name: "Whips", skillId: "melee" },
  impact: { name: "Impact", skillId: "melee" },
  unarmed: { name: "Unarmed", skillId: "melee" },
  pistols: { name: "Pistols", skillId: "ranged" },
  crossbows: { name: "Crossbows", skillId: "ranged" },
  snipers: { name: "Snipers", skillId: "ranged" },
  "assault-rifles": { name: "Assault Rifles", skillId: "ranged" },
  backdoor: { name: "Backdoor", skillId: "hacking" },
  "cyber-defense": { name: "Cyber Defense", skillId: "hacking" },
  "cyber-attack": { name: "Cyber Attack", skillId: "hacking" },
  destruction: { name: "Destruction", skillId: "sorcery" },
  illusion: { name: "Illusion", skillId: "sorcery" },
  restoration: { name: "Restoration", skillId: "sorcery" },
  alteration: { name: "Alteration", skillId: "sorcery" },
  spirits: { name: "Spirits", skillId: "summoning" },
  elementals: { name: "Elementals", skillId: "summoning" },
  demons: { name: "Demons", skillId: "summoning" },
} as const;
export const statuses = {
  stunned: "Sonné",
  prone: "À terre",
  burning: "En feu",
  bleeding: "Saignement",
  blinded: "Aveuglé",
  restrained: "Entravé",
  slowed: "Ralenti",
  poisoned: "Empoisonné",
  frightened: "Effrayé",
  "short-circuited": "Court-circuité",
  disconnected: "Déconnecté",
  disarmed: "Désarmé",
  marked: "Marqué",
  hidden: "Caché",
} as const;
export const stats = {
  health: "PV",
  "max-health": "PV maximum",
  fatigue: "Fatigue",
  "max-fatigue": "Fatigue maximale",
  armor: "Armure",
  dodge: "Esquive",
  movement: "Déplacement",
  initiative: "Initiative",
  firewall: "Pare-feu",
  metal: "Métal",
  precision: "Précision",
  "attack-dice": "Dés d’attaque",
  "effect-dice": "Dés d’effets",
  "power-dice": "Dés de pouvoir",
  damage: "Dégâts",
  piercing: "Perforant",
  "action-points": "Points d’action",
  "reaction-points": "Points de réaction",
} as const;
export const keywords = {
  piercing: "Perforant",
  heavy: "Lourde",
  concealable: "Dissimulable",
  silent: "Silencieuse",
  reach: "Allonge",
  burst: "Rafale",
  "automatic-fire": "Tir automatique",
  disarm: "Désarmement",
  "two-handed": "Deux mains",
  parry: "Parade",
  encumbering: "Encombrante",
  visible: "Visible",
  powerful: "Sort puissant",
} as const;
export type AttributeId = keyof typeof attributes;
export type SkillId = keyof typeof skills;
export type SpecializationId = keyof typeof specializations;
export type StatusId = keyof typeof statuses;
export type StatId = keyof typeof stats;
export type KeywordId = keyof typeof keywords;
export const catalogTypes = [
  "equipment",
  "spells",
  "techniques",
  "bestiary",
  "cyberware",
  "hacking",
  "metatypes",
  "vehicles",
  "core",
] as const;

export function assertRegistryId(
  registry: object,
  id: string,
  path: string,
): void {
  if (!Object.hasOwn(registry, id))
    throw new Error(`${path} : référence inconnue « ${id} »`);
}
export function idFromLabel(
  registry: Record<string, string | { name: string }>,
  label: string,
): string {
  const found = Object.entries(registry).find(
    ([, value]) => (typeof value === "string" ? value : value.name) === label,
  );
  if (!found) throw new Error(`Libellé sans identifiant : ${label}`);
  return found[0];
}
