import type { CoreCatalog } from "../../packages/game/src/catalogs/core";
import {
  attributes,
  skills,
  specializations,
  statuses,
  keywords,
  definition,
  fixed,
  type NumericValue,
} from "../../packages/game/src/shared";

const definitions: CoreCatalog["definitions"] = {};
for (const [id, name] of Object.entries(attributes))
  definitions[`attribute:${id}`] = {
    ...definition(`attribute:${id}`, name, {
      chapter: "attributs",
      section: "les-sept-attributs",
    }),
    type: "attribute",
    attributeId: id,
    initial: id === "magic" ? 0 : 1,
  };
for (const [id, skill] of Object.entries(skills))
  definitions[`skill:${id}`] = {
    ...definition(`skill:${id}`, skill.name, {
      chapter: "competences",
      section: "liste-des-competences",
    }),
    type: "skill",
    skillId: id,
    attributeIds: [...skill.attributeIds],
    combination: skill.combination,
  };
for (const [id, spec] of Object.entries(specializations))
  definitions[`specialization:${id}`] = {
    ...definition(`specialization:${id}`, spec.name, {
      chapter: "competences",
      section: "specialisations",
    }),
    type: "specialization",
    specializationId: id,
    skillId: spec.skillId,
  };

const statusRules: Record<keyof typeof statuses, string> = {
  stunned: "−1 point d’action au prochain tour",
  prone:
    "Dure jusqu’à ce qu’il se relève (1 action) ; +1 précision au corps à corps contre lui, −1 à distance",
  burning: "Au début de son tour : 2 dégâts par niveau, ignorant l’armure",
  bleeding: "Au début de son tour : −1 PV par niveau",
  blinded: "−1 précision ; n’attaque que les cases adjacentes",
  restrained:
    "Déplacement 0 ; dure jusqu’à ce qu’il se libère : 1 action, test de Muscle + Finesse dont la difficulté est la force de l’entrave (nombre de réussites de l’attaque qui l’a Entravé, ou valeur indiquée par l’effet)",
  slowed: "Déplacement divisé par 2",
  poisoned: "−1 dé, jusqu’à un soin",
  frightened:
    "Ne peut pas finir son déplacement plus près de la source ; −1 dé contre elle",
  "short-circuited":
    "Implants et armes électroniques inactifs ; ne peut pas pirater",
  disconnected:
    "Expulsé du réseau ; perd 1 action et subit de la fatigue. Voir Connexion",
  disarmed: "L’arme est subtilisée : inutilisable jusqu’à la fin du combat",
  marked: "+1 précision pour les attaquants",
  hidden: "Ne peut être ciblé qu’après un test de Perception réussi",
};
for (const [id, name] of Object.entries(statuses)) {
  const statusId = id as keyof typeof statuses;
  const duration =
    statusId === "prone"
      ? { type: "until" as const, eventId: "stand-up", subject: "target" }
      : statusId === "restrained"
        ? {
            type: "until" as const,
            eventId: "escape-restraint",
            subject: "target",
          }
        : statusId === "poisoned"
          ? { type: "until" as const, eventId: "healed", subject: "target" }
          : statusId === "disarmed"
            ? { type: "combat" as const }
            : statusId === "burning" || statusId === "bleeding"
              ? {
                  type: "while" as const,
                  conditionId: "positive-status-levels",
                  subject: "target",
                }
              : {
                  type: "until" as const,
                  eventId: "next-turn-end",
                  subject: "target",
                };
  definitions[`status:${id}`] = {
    ...definition(
      `status:${id}`,
      name,
      { chapter: "combat", section: "etats" },
      { rulesText: statusRules[statusId] },
    ),
    type: "status",
    statusId: id,
    stackable: ["burning", "bleeding"].includes(id),
    duration,
  };
}
const ref = (attributeId: string) => ({
  type: "attribute" as const,
  attributeId,
  subject: "self",
});
const formula = (
  base: number,
  terms: {
    source:
      | ReturnType<typeof ref>
      | { type: "skill"; skillId: string; subject: string }
      | { type: "specialization"; specializationId: string; subject: string }
      | { type: "stat"; statId: string; subject: string };
    coefficient: number;
  }[],
  extra: Partial<Extract<NumericValue, { type: "formula" }>> = {},
): NumericValue => ({
  type: "formula",
  base,
  terms,
  rounding: "floor",
  ...extra,
});
const derived: [
  string,
  string,
  NumericValue,
  { count: number; sides: number }?,
][] = [
  [
    "max-health",
    "Vie maximale",
    formula(12, [
      { source: ref("grit"), coefficient: 2 },
      { source: ref("will"), coefficient: 1 },
    ]),
  ],
  [
    "max-fatigue",
    "Fatigue maximale",
    formula(0, [
      { source: ref("will"), coefficient: 2 },
      { source: ref("grit"), coefficient: 1 },
    ]),
  ],
  [
    "dodge",
    "Esquive",
    formula(0, [{ source: ref("finesse"), coefficient: 1 }], { divisor: 3 }),
  ],
  // 3 + floor((Muscle + Finesse) / 6) = floor((18 + Muscle + Finesse) / 6).
  [
    "movement",
    "Déplacement",
    formula(
      18,
      [
        { source: ref("muscle"), coefficient: 1 },
        { source: ref("finesse"), coefficient: 1 },
      ],
      { divisor: 6 },
    ),
  ],
  [
    "initiative",
    "Initiative",
    formula(0, [
      { source: ref("finesse"), coefficient: 1 },
      { source: ref("cool"), coefficient: 1 },
    ]),
    { count: 2, sides: 6 },
  ],
  [
    "firewall",
    "Pare-feu",
    formula(
      0,
      [
        {
          source: { type: "skill", skillId: "hacking", subject: "self" },
          coefficient: 1,
        },
        {
          source: {
            type: "specialization",
            specializationId: "cyber-defense",
            subject: "self",
          },
          coefficient: 1,
        },
        {
          source: { type: "stat", statId: "metal", subject: "self" },
          coefficient: -1,
        },
      ],
      // Négatif, il s’arrondit vers zéro : −5 / 3 donne −1.
      { divisor: 3, rounding: "truncate" },
    ),
  ],
];
for (const [id, name, value, roll] of derived)
  definitions[`stat:${id}`] = {
    ...definition(`stat:${id}`, name, {
      chapter: "attributs",
      section: "statistiques-derivees",
    }),
    type: "stat",
    statId: id,
    formula: value,
    ...(roll ? { roll } : {}),
  };

const keywordRules: Record<
  string,
  { text: string; parameters: Record<string, NumericValue> }
> = {
  piercing: {
    text: "Ignore N points d’armure pour cette attaque",
    parameters: {},
  },
  heavy: {
    text: "Une seule attaque par tour avec cette arme",
    parameters: { "max-attacks-per-turn": fixed(1) },
  },
  concealable: { text: "Passe une fouille sommaire", parameters: {} },
  silent: {
    text: "Le tir n’alerte pas au-delà de quelques cases",
    parameters: {},
  },
  reach: {
    text: "Attaque au corps à corps jusqu’à 2 cases",
    parameters: { "range-cells": fixed(2) },
  },
  burst: {
    text: "+2 dés ; −1 précision cumulatif par rafale supplémentaire dans le tour",
    parameters: {
      "attack-dice": fixed(2),
      "precision-per-additional-burst": fixed(-1),
    },
  },
  "automatic-fire": {
    text: "2 actions, zone de 3 × 3 cases",
    parameters: {
      "action-points": fixed(2),
      "area-width": fixed(3),
      "area-height": fixed(3),
    },
  },
  disarm: {
    text: "L’attaque n’inflige aucun dégât ; la cible est Désarmée, sauf test de Muscle + Finesse contre les réussites de l’attaque",
    parameters: {},
  },
  "two-handed": { text: "Occupe tout un set d’armes", parameters: {} },
  parry: {
    text: "Réaction, −1 précision à l’attaque parée ; ne se cumule pas avec le sprint",
    parameters: {
      "reaction-points": fixed(1),
      "incoming-precision": fixed(-1),
    },
  },
  encumbering: { text: "−1 déplacement", parameters: { movement: fixed(-1) } },
  visible: { text: "Visible", parameters: {} },
  powerful: {
    text: "1 action, mais aucune autre action offensive dans le même tour",
    parameters: { "action-points": fixed(1) },
  },
};
for (const [id, name] of Object.entries(keywords)) {
  const data = keywordRules[id]!;
  definitions[`keyword:${id}`] = {
    ...definition(
      `keyword:${id}`,
      name,
      {
        chapter: id === "powerful" ? "magie" : "equipement",
        section: id === "powerful" ? "sorts-puissants" : "mots-cles",
      },
      { rulesText: data.text },
    ),
    type: "keyword",
    keywordId: id,
    parameters: data.parameters,
  };
}

const values: [string, string, number, string, string][] = [
  [
    "creation-budget",
    "Points de création",
    100,
    "creation",
    "points-de-creation",
  ],
  ["initial-metal", "Métal sans implant", 0, "attributs", "metal"],
  [
    "maximum-purchased-attribute",
    "Rang d’attribut acheté maximal",
    6,
    "creation",
    "points-de-creation",
  ],
  [
    "first-magic-rank-cost",
    "Coût du premier point de Magic",
    6,
    "creation",
    "magie",
  ],
  [
    "attribute-rank-cost-multiplier",
    "Coût d’attribut par rang visé",
    2,
    "creation",
    "couts",
  ],
  [
    "skill-rank-cost-multiplier",
    "Coût de compétence par rang visé",
    1,
    "creation",
    "couts",
  ],
  [
    "specialization-rank-cost-multiplier",
    "Coût de spécialisation par rang visé",
    2,
    "creation",
    "couts",
  ],
  [
    "base-success-threshold",
    "Seuil de base",
    4,
    "competences",
    "faire-un-test",
  ],
  ["minimum-test-dice", "Réserve minimale", 1, "competences", "faire-un-test"],
  [
    "maximum-success-threshold",
    "Seuil maximal",
    6,
    "competences",
    "faire-un-test",
  ],
  ["turn-action-points", "Points d’action par tour", 2, "combat", "le-tour"],
  [
    "turn-reaction-points",
    "Points de réaction par tour",
    1,
    "combat",
    "le-tour",
  ],
  [
    "grid-cell-meters",
    "Taille d’une case en mètres",
    2,
    "equipement",
    "caracteristiques-des-armes",
  ],
  ["weapon-sets", "Sets d’armes", 2, "equipement", "sets-d-armes"],
  [
    "weapon-set-switch-cost",
    "Coût du changement de set",
    1,
    "equipement",
    "sets-d-armes",
  ],
  ["armor-slots", "Armure portée", 1, "equipement", "emplacements"],
  ["helmet-slots", "Casque porté", 1, "equipement", "emplacements"],
  ["boots-slots", "Paires de bottes portées", 1, "equipement", "emplacements"],
  ["ring-slots", "Anneaux portés", 1, "equipement", "emplacements"],
  ["necklace-slots", "Colliers portés", 1, "equipement", "emplacements"],
  ["consumable-slots", "Consommables portés", 3, "equipement", "emplacements"],
  ["backpack-capacity", "Objets du sac à dos", 9, "equipement", "sac-a-dos"],
];
for (const [id, name, value, chapter, section] of values)
  definitions[`rule:${id}`] = {
    ...definition(`rule:${id}`, name, { chapter, section }),
    type: "rule",
    value: fixed(value),
  };

export const coreCatalog: CoreCatalog = {
  catalogType: "core",
  schemaVersion: 1,
  catalogId: "base-core",
  contentRevision: 4,
  definitions,
};
