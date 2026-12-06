import type { BestiaryCatalog } from "../../packages/game/src/catalogs/bestiary";

/** Explicit source definitions; no runtime Markdown parsing and no live state. */
export const bestiaryCatalog: BestiaryCatalog = {
  catalogType: "bestiary",
  schemaVersion: 2,
  catalogId: "base-bestiary",
  contentRevision: 3,
  definitions: {
    civilian: {
      id: "civilian",
      revision: 1,
      name: "Passant",
      description:
        "Témoin, employé, client de bar, habitant du quartier. Il fuit le danger et peut devenir un otage, un indic ou une gêne.",
      rulesText:
        "au premier tour de combat, se met à couvert ou fuit. Pour un docker ou un videur, passer Muscle et Grit à 3.",
      source: {
        chapter: "bestiaire",
        section: "Civils et contacts",
      },
      references: [
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "special-adjudication",
          rulesText:
            "au premier tour de combat, se met à couvert ou fuit. Pour un docker ou un videur, passer Muscle et Grit à 3.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "au premier tour de combat, se met à couvert ou fuit. Pour un docker ou un videur, passer Muscle et Grit à 3.",
                parameters: {
                  "variant-muscle": {
                    type: "number",
                    value: 3,
                  },
                  "variant-grit": {
                    type: "number",
                    value: 3,
                  },
                  "combat-turn": {
                    type: "number",
                    value: 1,
                  },
                },
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "au premier tour de combat, se met à couvert ou fuit. Pour un docker ou un videur, passer Muscle et Grit à 3.",
      ],
      tier: 1,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 2,
        grit: 2,
        mind: 2,
        will: 2,
        cool: 2,
        magic: 0,
      },
      profile: {
        health: 18,
        armor: 0,
        dodge: 0,
        movement: 3,
        initiative: 4,
        fatigue: 6,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "perception",
          rank: 1,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-01-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    fixer: {
      id: "fixer",
      revision: 1,
      name: "Intermédiaire",
      description:
        "Elle trouve les contrats, les acheteurs et les gens qui savent se taire. Elle ne se bat jamais elle-même.",
      rulesText:
        "vision nocturne. Toujours accompagnée de deux gardes (`corp-guard` ou `street-bruiser`) ; elle quitte les lieux dès le premier tour de combat.",
      source: {
        chapter: "bestiaire",
        section: "Civils et contacts",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "armored-coat",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "light-pistol",
          revision: 1,
        },
        {
          catalogType: "bestiary",
          definitionId: "corp-guard",
          revision: 1,
        },
        {
          catalogType: "bestiary",
          definitionId: "street-bruiser",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "elf",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-night",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-night",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "night",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText:
            "Toujours accompagnée de deux gardes (`corp-guard` ou `street-bruiser`) ; elle quitte les lieux dès le premier tour de combat.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "Toujours accompagnée de deux gardes (`corp-guard` ou `street-bruiser`) ; elle quitte les lieux dès le premier tour de combat.",
                parameters: {
                  "guard-count": {
                    type: "number",
                    value: 2,
                  },
                  "combat-turn": {
                    type: "number",
                    value: 1,
                  },
                },
                references: [
                  {
                    catalogType: "bestiary",
                    definitionId: "corp-guard",
                    revision: 1,
                  },
                  {
                    catalogType: "bestiary",
                    definitionId: "street-bruiser",
                    revision: 1,
                  },
                ],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "Toujours accompagnée de deux gardes (`corp-guard` ou `street-bruiser`) ; elle quitte les lieux dès le premier tour de combat.",
      ],
      tier: 1,
      creatureType: "person",
      metatype: "Elfe",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 3,
        grit: 2,
        mind: 3,
        will: 3,
        cool: 5,
        magic: 0,
      },
      profile: {
        health: 19,
        armor: 2,
        dodge: 1,
        movement: 3,
        initiative: 8,
        fatigue: 8,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "influence",
          rank: 4,
        },
        {
          skillId: "perception",
          rank: 3,
        },
        {
          skillId: "ranged",
          rank: 1,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "pistols",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "armored-coat",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "light-pistol",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [],
      attacks: [
        {
          id: "light-pistol",
          name: "Pistolet léger",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; ⚡ +1 dégât",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-01-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "elf",
        revision: 1,
      },
    },
    "street-doc": {
      id: "street-doc",
      revision: 1,
      name: "Charcudoc",
      description:
        "Chirurgien sans licence, installé dans une arrière-boutique. Il pose des implants à bas prix et soigne sans poser de questions.",
      rulesText:
        "vision thermique ; Empoisonné prend fin au bout de 3 tours, même sans soin. Pose et retire des implants aux conditions du [charcudoc](cyberware#installation-et-retrait).",
      source: {
        chapter: "bestiaire",
        section: "Civils et contacts",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "combat-knife",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "medic-pouch",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "med-patch",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "dwarf",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-thermal",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-thermal",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "thermal",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText:
            "Pose et retire des implants aux conditions du [charcudoc](cyberware#installation-et-retrait).",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "Pose et retire des implants aux conditions du [charcudoc](cyberware#installation-et-retrait).",
                parameters: {},
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "poison-duration-cap",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "poison-duration-cap",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "poisoned-maximum-turns",
                amount: {
                  type: "fixed",
                  value: 3,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "Pose et retire des implants aux conditions du [charcudoc](cyberware#installation-et-retrait).",
      ],
      tier: 1,
      creatureType: "person",
      metatype: "Nain",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 3,
        grit: 4,
        mind: 4,
        will: 3,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 25,
        armor: 0,
        dodge: 1,
        movement: 3,
        initiative: 6,
        fatigue: 10,
        metal: 0,
        firewall: 1,
      },
      skills: [
        {
          skillId: "hacking",
          rank: 3,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "blades",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "combat-knife",
            revision: 1,
          },
          count: 1,
          annotation: "(scalpel)",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "medic-pouch",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "med-patch",
            revision: 1,
          },
          count: 3,
          annotation: "",
        },
      ],
      capabilities: [],
      attacks: [
        {
          id: "scalpel",
          name: "Scalpel",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-01-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "dwarf",
        revision: 1,
      },
    },
    "corp-executive": {
      id: "corp-executive",
      revision: 1,
      name: "Cadre corporatiste",
      description:
        "Costume impeccable, implants discrets, gardes du corps à proximité. Il négocie, ment et enregistre tout.",
      rulesText:
        "+2 dés en Perception pour déceler un mensonge dans une voix. Ce qu’il voit est enregistré et peut être transmis en direct. Souvent protégé par un `cyber-bodyguard`.",
      source: {
        chapter: "bestiaire",
        section: "Civils et contacts",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "armored-coat",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "light-pistol",
          revision: 1,
        },
        {
          catalogType: "cyberware",
          definitionId: "recorder-eye",
          revision: 1,
        },
        {
          catalogType: "bestiary",
          definitionId: "cyber-bodyguard",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "special-adjudication",
          rulesText:
            "Ce qu’il voit est enregistré et peut être transmis en direct. Souvent protégé par un `cyber-bodyguard`.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "Ce qu’il voit est enregistré et peut être transmis en direct. Souvent protégé par un `cyber-bodyguard`.",
                parameters: {},
                references: [
                  {
                    catalogType: "bestiary",
                    definitionId: "cyber-bodyguard",
                    revision: 1,
                  },
                ],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "detect-voice-lie",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "detect-voice-lie",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "detect-lie-in-voice",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "skill-modifier",
                skillId: "perception",
                amount: {
                  type: "fixed",
                  value: 2,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "Ce qu’il voit est enregistré et peut être transmis en direct. Souvent protégé par un `cyber-bodyguard`.",
      ],
      tier: 1,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 2,
        grit: 2,
        mind: 4,
        will: 4,
        cool: 4,
        magic: 0,
      },
      profile: {
        health: 20,
        armor: 2,
        dodge: 0,
        movement: 3,
        initiative: 6,
        fatigue: 10,
        metal: 1,
        firewall: 0,
      },
      skills: [
        {
          skillId: "influence",
          rank: 4,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 1,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "pistols",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "armored-coat",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "light-pistol",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "cyberware",
            definitionId: "recorder-eye",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [],
      attacks: [
        {
          id: "light-pistol",
          name: "Pistolet léger",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; ⚡ +1 dégât",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-01-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    ganger: {
      id: "ganger",
      revision: 1,
      name: "Ganger",
      description:
        "Jeune membre d’un gang de quartier, armé de ce qu’il a pu voler ou bricoler. Courageux en groupe, beaucoup moins seul.",
      rulesText:
        "en blessure grave, il fuit si aucun `gang-boss` n’est en vue.",
      source: {
        chapter: "bestiaire",
        section: "Rue et gangs",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "reinforced-jacket",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "scrap-smg",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "telescopic-baton",
          revision: 1,
        },
        {
          catalogType: "bestiary",
          definitionId: "gang-boss",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "special-adjudication",
          rulesText:
            "en blessure grave, il fuit si aucun `gang-boss` n’est en vue.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "en blessure grave, il fuit si aucun `gang-boss` n’est en vue.",
                parameters: {},
                references: [
                  {
                    catalogType: "bestiary",
                    definitionId: "gang-boss",
                    revision: 1,
                  },
                ],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "en blessure grave, il fuit si aucun `gang-boss` n’est en vue.",
      ],
      tier: 1,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 3,
        finesse: 3,
        grit: 2,
        mind: 1,
        will: 2,
        cool: 2,
        magic: 0,
      },
      profile: {
        health: 18,
        armor: 1,
        dodge: 1,
        movement: 4,
        initiative: 5,
        fatigue: 6,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 1,
        },
        {
          skillId: "stealth",
          rank: 1,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "impact",
          rank: 1,
        },
        {
          specializationId: "pistols",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "reinforced-jacket",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "scrap-smg",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "telescopic-baton",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [],
      attacks: [
        {
          id: "scrap-smg",
          name: "Pistolet mitrailleur artisanal",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 6,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "burst",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [],
          rulesText: "Rafale",
        },
        {
          id: "telescopic-baton",
          name: "Matraque télescopique",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-02-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "street-bruiser": {
      id: "street-bruiser",
      revision: 1,
      name: "Cogneur ork",
      description:
        "Videur, homme de main ou collecteur de dettes. Il préfère frapper au visage et plaquer au sol.",
      rulesText: "vision nocturne ; l’action Souffler lui rend aussi 1 PV.",
      source: {
        chapter: "bestiaire",
        section: "Rue et gangs",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "reinforced-jacket",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "brass-knuckles",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "grapple",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "low-blow",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "ork",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-night",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-night",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "night",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "catch-breath-heal",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "catch-breath-used",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "catch-breath-heal",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "heal",
                resourceId: "health",
                amount: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "person",
      metatype: "Ork",
      summoned: false,
      attributes: {
        muscle: 4,
        finesse: 2,
        grit: 4,
        mind: 1,
        will: 2,
        cool: 2,
        magic: 0,
      },
      profile: {
        health: 22,
        armor: 1,
        dodge: 0,
        movement: 4,
        initiative: 4,
        fatigue: 8,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "athletics",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "unarmed",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "reinforced-jacket",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "brass-knuckles",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "grapple",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "low-blow",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "brass-knuckles",
          name: "Poing américain",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-stunned",
              rulesText: "Sonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "stunned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "stunned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Sonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-02-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "ork",
        revision: 1,
      },
    },
    scavenger: {
      id: "scavenger",
      revision: 1,
      name: "Ferrailleur nain",
      description:
        "Récupérateur des friches industrielles. Il connaît les tunnels, les épaves et les pièges, et défend son butin à l’arbalète.",
      rulesText:
        "vision thermique ; Empoisonné prend fin au bout de 3 tours, même sans soin.",
      source: {
        chapter: "bestiaire",
        section: "Rue et gangs",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "fireproof-suit",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "hand-crossbow",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "weighted-chain",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "dwarf",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-thermal",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-thermal",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "thermal",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "poison-duration-cap",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "poison-duration-cap",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "poisoned-maximum-turns",
                amount: {
                  type: "fixed",
                  value: 3,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "person",
      metatype: "Nain",
      summoned: false,
      attributes: {
        muscle: 3,
        finesse: 2,
        grit: 4,
        mind: 3,
        will: 2,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 24,
        armor: 1,
        dodge: 0,
        movement: 3,
        initiative: 5,
        fatigue: 8,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "hacking",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 1,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "crossbows",
          rank: 1,
        },
        {
          specializationId: "whips",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "fireproof-suit",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "hand-crossbow",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "weighted-chain",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [],
      attacks: [
        {
          id: "hand-crossbow",
          name: "Arbalète de poing",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
            {
              keywordId: "silent",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; Silencieuse ; ⚡ Saignement 1",
        },
        {
          id: "weighted-chain",
          name: "Chaîne lestée",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-restrained",
              rulesText: "Entravé",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "restrained",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "restrained",
                    strength: {
                      type: "reference",
                      source: {
                        type: "context",
                        key: "attack-successes",
                      },
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Allonge ; ⚡ +1 dégât ; ⚡⚡ Entravé",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-02-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "dwarf",
        revision: 1,
      },
    },
    "gang-boss": {
      id: "gang-boss",
      revision: 1,
      name: "Chef de gang",
      description:
        "Il a gagné sa place à la lame et la garde au pistolet. Ses gangers tiennent tant qu’il est debout.",
      rulesText:
        "vision nocturne ; l’action Souffler lui rend aussi 1 PV. Tant qu’il est conscient, les `ganger` en vue ne fuient pas.",
      source: {
        chapter: "bestiaire",
        section: "Rue et gangs",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "armored-coat",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "katana",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "heavy-pistol",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "deep-cut",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "shoulder-charge",
          revision: 1,
        },
        {
          catalogType: "bestiary",
          definitionId: "ganger",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "ork",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-night",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-night",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "night",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText:
            "Tant qu’il est conscient, les `ganger` en vue ne fuient pas.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "Tant qu’il est conscient, les `ganger` en vue ne fuient pas.",
                parameters: {},
                references: [
                  {
                    catalogType: "bestiary",
                    definitionId: "ganger",
                    revision: 1,
                  },
                ],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "catch-breath-heal",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "catch-breath-used",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "catch-breath-heal",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "heal",
                resourceId: "health",
                amount: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "Tant qu’il est conscient, les `ganger` en vue ne fuient pas.",
      ],
      tier: 2,
      creatureType: "person",
      metatype: "Ork",
      summoned: false,
      attributes: {
        muscle: 4,
        finesse: 3,
        grit: 4,
        mind: 2,
        will: 3,
        cool: 4,
        magic: 0,
      },
      profile: {
        health: 23,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 7,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "influence",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 1,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "blades",
          rank: 1,
        },
        {
          specializationId: "pistols",
          rank: 2,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "armored-coat",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "katana",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "heavy-pistol",
            revision: 1,
          },
          count: 1,
          annotation: "(un seul set, style Deux armes)",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "deep-cut",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "shoulder-charge",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "katana",
          name: "Katana",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ Saignement 1",
        },
        {
          id: "heavy-pistol",
          name: "Pistolet lourd",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-02-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "ork",
        revision: 1,
      },
    },
    "bounty-hunter": {
      id: "bounty-hunter",
      revision: 1,
      name: "Chasseur de primes",
      description:
        "Il ramène les gens vivants, parce que c’est mieux payé. Il ralentit, entrave, puis traîne sa cible.",
      rulesText:
        "vision nocturne et vision thermique. Il n’attaque pas une cible inconsciente : il l’emporte.",
      source: {
        chapter: "bestiaire",
        section: "Rue et gangs",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "armored-coat",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "tactical-xbow",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "shock-whip",
          revision: 1,
        },
        {
          catalogType: "cyberware",
          definitionId: "broad-spectrum-eyes",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "pinning-bolt",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "lash-pull",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "spot-target",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-night",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-night",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "night",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "vision-thermal",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-thermal",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "thermal",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText: "Il n’attaque pas une cible inconsciente : il l’emporte.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "Il n’attaque pas une cible inconsciente : il l’emporte.",
                parameters: {},
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: ["Il n’attaque pas une cible inconsciente : il l’emporte."],
      tier: 2,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 3,
        finesse: 4,
        grit: 3,
        mind: 3,
        will: 3,
        cool: 4,
        magic: 0,
      },
      profile: {
        health: 21,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 8,
        fatigue: 9,
        metal: 2,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "stealth",
          rank: 1,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "crossbows",
          rank: 2,
        },
        {
          specializationId: "whips",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "armored-coat",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "tactical-xbow",
            revision: 1,
          },
          count: 1,
          annotation: "(set 1)",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "shock-whip",
            revision: 1,
          },
          count: 1,
          annotation: "(set 2)",
        },
        {
          reference: {
            catalogType: "cyberware",
            definitionId: "broad-spectrum-eyes",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "pinning-bolt",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "lash-pull",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "spot-target",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "tactical-xbow",
          name: "Arbalète tactique",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 15,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 15,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "two-handed",
            },
            {
              keywordId: "silent",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-piercing",
              rulesText: "Perforant 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "piercing",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "piercing",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "Deux mains ; Silencieuse ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Saignement 1",
        },
        {
          id: "shock-whip",
          name: "Fouet électrique",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-slowed",
              rulesText: "Ralenti",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "slowed",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "slowed",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-stunned",
              rulesText: "Sonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "stunned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "stunned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Allonge ; ⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ Sonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-03-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    enforcer: {
      id: "enforcer",
      revision: 1,
      name: "Exécuteur troll",
      description:
        "Montagne de muscles en armure lourde, armée d’un marteau à piston. Peu de technique, mais chaque coup peut finir un combat.",
      rulesText:
        "vision thermique ; grande taille. Son armure tactique lui retire 1 en déplacement (déjà compté).",
      source: {
        chapter: "bestiaire",
        section: "Rue et gangs",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "tactical-armor",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "piston-hammer",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "shoulder-charge",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "troll",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-thermal",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-thermal",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "thermal",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "large-size",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "large-size",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "large-size",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "Son armure tactique lui retire 1 en déplacement (déjà compté).",
      ],
      tier: 3,
      creatureType: "person",
      metatype: "Troll",
      summoned: false,
      attributes: {
        muscle: 6,
        finesse: 3,
        grit: 7,
        mind: 1,
        will: 3,
        cool: 2,
        magic: 0,
      },
      profile: {
        health: 32,
        armor: 3,
        dodge: 1,
        movement: 3,
        initiative: 5,
        fatigue: 13,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "athletics",
          rank: 2,
        },
        {
          skillId: "influence",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "impact",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "tactical-armor",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "piston-hammer",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "shoulder-charge",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "piston-hammer",
          name: "Marteau à piston",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 6,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [
            {
              keywordId: "two-handed",
            },
            {
              keywordId: "heavy",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+3 dégâts",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 3,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone-push",
              rulesText: "À terre et repoussé de 2 cases",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
                {
                  id: "push",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "movement",
                    kind: "forced",
                    distance: {
                      type: "fixed",
                      value: 2,
                    },
                    direction: "away-from-source",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "Deux mains ; Lourde ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ À terre et repoussé de 2 cases",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-03-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "troll",
        revision: 1,
      },
    },
    "rent-a-cop": {
      id: "rent-a-cop",
      revision: 1,
      name: "Vigile",
      description:
        "Agent de sécurité privé, mal payé, pas prêt à mourir pour son employeur.",
      rulesText:
        "à son premier tour, il donne l’alerte par radio. En blessure grave, il se rend. Souvent accompagné d’un `guard-dog`.",
      source: {
        chapter: "bestiaire",
        section: "Ordre et sécurité",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "reinforced-jacket",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "stun-baton",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "light-pistol",
          revision: 1,
        },
        {
          catalogType: "bestiary",
          definitionId: "guard-dog",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "special-adjudication",
          rulesText:
            "à son premier tour, il donne l’alerte par radio. En blessure grave, il se rend. Souvent accompagné d’un `guard-dog`.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "à son premier tour, il donne l’alerte par radio. En blessure grave, il se rend. Souvent accompagné d’un `guard-dog`.",
                parameters: {
                  "combat-turn": {
                    type: "number",
                    value: 1,
                  },
                },
                references: [
                  {
                    catalogType: "bestiary",
                    definitionId: "guard-dog",
                    revision: 1,
                  },
                ],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "à son premier tour, il donne l’alerte par radio. En blessure grave, il se rend. Souvent accompagné d’un `guard-dog`.",
      ],
      tier: 1,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 3,
        finesse: 3,
        grit: 3,
        mind: 2,
        will: 2,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 20,
        armor: 1,
        dodge: 1,
        movement: 4,
        initiative: 6,
        fatigue: 7,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 1,
        },
        {
          skillId: "perception",
          rank: 1,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "impact",
          rank: 1,
        },
        {
          specializationId: "pistols",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "reinforced-jacket",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "stun-baton",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "light-pistol",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [],
      attacks: [
        {
          id: "stun-baton",
          name: "Matraque électrique",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-stunned",
              rulesText: "Sonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "stunned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "stunned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Sonné",
        },
        {
          id: "light-pistol",
          name: "Pistolet léger",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; ⚡ +1 dégât",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-03-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "patrol-officer": {
      id: "patrol-officer",
      revision: 1,
      name: "Patrouilleur",
      description:
        "Policier de rue, en binôme. Il veut rentrer chez lui ce soir, mais il a des renforts.",
      rulesText:
        "patrouille toujours à deux. Le délai d’arrivée des renforts est fixé par le MJ.",
      source: {
        chapter: "bestiaire",
        section: "Ordre et sécurité",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "ballistic-vest",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "heavy-pistol",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "stun-baton",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "point-blank-shot",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "special-adjudication",
          rulesText:
            "patrouille toujours à deux. Le délai d’arrivée des renforts est fixé par le MJ.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "patrouille toujours à deux. Le délai d’arrivée des renforts est fixé par le MJ.",
                parameters: {
                  "patrol-count": {
                    type: "number",
                    value: 2,
                  },
                },
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "patrouille toujours à deux. Le délai d’arrivée des renforts est fixé par le MJ.",
      ],
      tier: 1,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 3,
        finesse: 3,
        grit: 3,
        mind: 2,
        will: 3,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 21,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 6,
        fatigue: 9,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "influence",
          rank: 1,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "pistols",
          rank: 1,
        },
        {
          specializationId: "impact",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "ballistic-vest",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "heavy-pistol",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "stun-baton",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "point-blank-shot",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "heavy-pistol",
          name: "Pistolet lourd",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ À terre",
        },
        {
          id: "stun-baton",
          name: "Matraque électrique",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-stunned",
              rulesText: "Sonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "stunned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "stunned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Sonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-03-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "corp-guard": {
      id: "corp-guard",
      revision: 1,
      name: "Garde corporatiste",
      description:
        "Sécurité professionnelle d’une corporation : entraîné, équipé, discipliné. Il tient sa position et arrose.",
      rulesText: "l’Initiative inclut le +1 du déclencheur réflexe.",
      source: {
        chapter: "bestiaire",
        section: "Ordre et sécurité",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "ballistic-vest",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "assault-rifle",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "stun-baton",
          revision: 1,
        },
        {
          catalogType: "cyberware",
          definitionId: "reflex-trigger",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "controlled-burst",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: ["l’Initiative inclut le +1 du déclencheur réflexe."],
      tier: 2,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 3,
        finesse: 4,
        grit: 3,
        mind: 2,
        will: 3,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 21,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 8,
        fatigue: 9,
        metal: 1,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "assault-rifles",
          rank: 2,
        },
        {
          specializationId: "impact",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "ballistic-vest",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "assault-rifle",
            revision: 1,
          },
          count: 1,
          annotation: "(set 1)",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "stun-baton",
            revision: 1,
          },
          count: 1,
          annotation: "(set 2)",
        },
        {
          reference: {
            catalogType: "cyberware",
            definitionId: "reflex-trigger",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "controlled-burst",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "assault-rifle",
          name: "Fusil d’assaut",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 20,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 20,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "two-handed",
            },
            {
              keywordId: "burst",
            },
            {
              keywordId: "automatic-fire",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Deux mains ; Rafale ; Tir automatique ; ⚡ +1 dégât",
        },
        {
          id: "stun-baton",
          name: "Matraque électrique",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-stunned",
              rulesText: "Sonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "stunned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "stunned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Sonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-04-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "riot-trooper": {
      id: "riot-trooper",
      revision: 1,
      name: "Agent anti-émeute",
      description:
        "Bouclier en avant, matraque prête. Il protège la ligne et avance à couvert.",
      rulesText:
        "Parade contre toute attaque ; si l’attaque parée rate, l’attaquant au contact est repoussé d’1 case.",
      source: {
        chapter: "bestiaire",
        section: "Ordre et sécurité",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "ballistic-vest",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "stun-baton",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "riot-shield",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "flash-charge",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "shield-bash",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "interpose",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "shielded-advance",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "parry-any-attack",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "parry-any-attack",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "parry-any-attack",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "parry-push",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "parried-attack-missed",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "parry-push",
              target: {
                type: "event-source",
              },
              duration: {
                type: "immediate",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "event-source-in-contact",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "movement",
                kind: "forced",
                distance: {
                  type: "fixed",
                  value: 1,
                },
                direction: "away-from-source",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 4,
        finesse: 3,
        grit: 4,
        mind: 2,
        will: 3,
        cool: 2,
        magic: 0,
      },
      profile: {
        health: 23,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 5,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "impact",
          rank: 2,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "ballistic-vest",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "stun-baton",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "riot-shield",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "flash-charge",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "shield-bash",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "interpose",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "shielded-advance",
            revision: 1,
          },
          fatigue: 2,
        },
      ],
      attacks: [
        {
          id: "stun-baton",
          name: "Matraque électrique",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-stunned",
              rulesText: "Sonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "stunned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "stunned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Sonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-04-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "corp-sniper": {
      id: "corp-sniper",
      revision: 1,
      name: "Tireuse d’élite",
      description:
        "Postée en hauteur, invisible, elle marque une cible et la cloue sur place.",
      rulesText:
        "vision nocturne. Commence le combat Cachée, derrière un couvert en hauteur. Stealth : 8 dés avec sa combinaison.",
      source: {
        chapter: "bestiaire",
        section: "Ordre et sécurité",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "chameleon-suit",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "marksman-rifle",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "light-pistol",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "braced-shot",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "piercing-shot",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "spot-target",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "elf",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-night",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-night",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "night",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "starts-hidden",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "combat-start",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "starts-hidden",
              target: {
                type: "self",
              },
              duration: {
                type: "status-default",
              },
              conditions: [],
              operation: {
                type: "apply-status",
                statusId: "hidden",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "starting-position",
          rulesText: "Commence le combat derrière un couvert en hauteur.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "starting-position",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "starting-position",
                instruction:
                  "Commence le combat derrière un couvert en hauteur.",
                parameters: {},
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: ["Commence le combat derrière un couvert en hauteur."],
      tier: 2,
      creatureType: "person",
      metatype: "Elfe",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 4,
        grit: 2,
        mind: 3,
        will: 3,
        cool: 4,
        magic: 0,
      },
      profile: {
        health: 19,
        armor: 1,
        dodge: 1,
        movement: 4,
        initiative: 8,
        fatigue: 8,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "stealth",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "snipers",
          rank: 2,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "chameleon-suit",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "marksman-rifle",
            revision: 1,
          },
          count: 1,
          annotation: "(set 1)",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "light-pistol",
            revision: 1,
          },
          count: 1,
          annotation: "(set 2)",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "braced-shot",
            revision: 1,
          },
          fatigue: 2,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "piercing-shot",
            revision: 1,
          },
          fatigue: 2,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "spot-target",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "marksman-rifle",
          name: "Fusil de tireur d’appui",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 30,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 30,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [
            {
              keywordId: "two-handed",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-marked",
              rulesText: "Marqué",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "marked",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "marked",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Deux mains ; Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ Marqué",
        },
        {
          id: "light-pistol",
          name: "Pistolet léger",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; ⚡ +1 dégât",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-04-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [
        {
          id: "stealth-equipped",
          skillId: "stealth",
          dice: 8,
          conditions: [],
        },
      ],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "elf",
        revision: 1,
      },
    },
    "tactical-operator": {
      id: "tactical-operator",
      revision: 1,
      name: "Opérateur d’intervention",
      description:
        "Commando corporatiste ou militaire. Il entre en équipe, aveugle, supprime et nettoie.",
      rulesText:
        "une fois par tour, 1 fatigue : récupère son point de réaction (réflexes câblés). Initiative avec le casque tactique (+2) ; déplacement avec l’armure Encombrante (−1).",
      source: {
        chapter: "bestiaire",
        section: "Ordre et sécurité",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "tactical-armor",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "tactical-hud",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "military-rifle",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "combat-knife",
          revision: 1,
        },
        {
          catalogType: "cyberware",
          definitionId: "wired-reflexes",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "flash-charge",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "med-patch",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "controlled-burst",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "suppressive-fire",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "snap-shot",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "restore-reaction",
          rulesText: "",
          activation: {
            type: "free",
          },
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 1,
              },
              overflow: "forbidden",
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "restore-reaction-per-turn",
              uses: 1,
              resetsOn: "turn-start",
            },
          ],
          effects: [
            {
              id: "restore-reaction",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "modifier",
                statId: "reaction-points",
                amount: {
                  type: "fixed",
                  value: 1,
                },
                mode: "set",
                scope: "entity",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "Initiative avec le casque tactique (+2) ; déplacement avec l’armure Encombrante (−1).",
      ],
      tier: 3,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 4,
        finesse: 5,
        grit: 4,
        mind: 3,
        will: 4,
        cool: 4,
        magic: 0,
      },
      profile: {
        health: 24,
        armor: 3,
        dodge: 1,
        movement: 3,
        initiative: 11,
        fatigue: 12,
        metal: 2,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "stealth",
          rank: 1,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "assault-rifles",
          rank: 2,
        },
        {
          specializationId: "blades",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "tactical-armor",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "tactical-hud",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "military-rifle",
            revision: 1,
          },
          count: 1,
          annotation: "(set 1)",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "combat-knife",
            revision: 1,
          },
          count: 1,
          annotation: "(set 2)",
        },
        {
          reference: {
            catalogType: "cyberware",
            definitionId: "wired-reflexes",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "flash-charge",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "med-patch",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "controlled-burst",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "suppressive-fire",
            revision: 1,
          },
          fatigue: 2,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "snap-shot",
            revision: 1,
          },
          fatigue: 2,
        },
      ],
      attacks: [
        {
          id: "military-rifle",
          name: "Fusil d’assaut militaire",
          pool: {
            type: "fixed",
            dice: 10,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 25,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 25,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [
            {
              keywordId: "two-handed",
            },
            {
              keywordId: "burst",
            },
            {
              keywordId: "automatic-fire",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-marked",
              rulesText: "Marqué",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "marked",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "marked",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "Deux mains ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ Marqué",
        },
        {
          id: "combat-knife",
          name: "Couteau de combat",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-04-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "cyber-bodyguard": {
      id: "cyber-bodyguard",
      revision: 1,
      name: "Garde du corps cyborg",
      description:
        "Plus de métal que de chair : bras renforcés et pistolet dans l’avant-bras. Redoutable au contact, mais une proie pour les pirates.",
      rulesText:
        "Dépendant (Métal 5). Court-circuité, il perd ses implants (Muscle 4, plus de pistolet d’avant-bras) et devient aussi Ralenti. Reste adjacent à la personne qu’il protège.",
      source: {
        chapter: "bestiaire",
        section: "Ordre et sécurité",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "armored-coat",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "shock-gloves",
          revision: 1,
        },
        {
          catalogType: "cyberware",
          definitionId: "reinforced-arms",
          revision: 1,
        },
        {
          catalogType: "cyberware",
          definitionId: "forearm-gun",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "flurry",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "danger-sense",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "special-adjudication",
          rulesText: "Reste adjacent à la personne qu’il protège.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction: "Reste adjacent à la personne qu’il protège.",
                parameters: {},
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "dependent",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "dependent",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "dependent",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "short-circuit-muscle",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "short-circuit-muscle",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "short-circuited",
                subject: "self",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "short-circuited",
                  subject: "self",
                  present: true,
                },
              ],
              operation: {
                type: "attribute-modifier",
                attributeId: "muscle",
                amount: {
                  type: "fixed",
                  value: -1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "short-circuit-slowed",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "status-applied-short-circuited",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "short-circuit-slowed",
              target: {
                type: "self",
              },
              duration: {
                type: "status-default",
              },
              conditions: [],
              operation: {
                type: "apply-status",
                statusId: "slowed",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "short-circuit-implants",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "short-circuit-implants",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "short-circuited",
                subject: "self",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "short-circuited",
                  subject: "self",
                  present: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "implants-and-integrated-weapons-inactive",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: ["Reste adjacent à la personne qu’il protège."],
      tier: 3,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 5,
        finesse: 4,
        grit: 4,
        mind: 2,
        will: 3,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 23,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 7,
        fatigue: 10,
        metal: 5,
        firewall: -1,
      },
      skills: [
        {
          skillId: "melee",
          rank: 3,
        },
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 3,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "unarmed",
          rank: 2,
        },
        {
          specializationId: "pistols",
          rank: 2,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "armored-coat",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "shock-gloves",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "cyberware",
            definitionId: "reinforced-arms",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "cyberware",
            definitionId: "forearm-gun",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "flurry",
            revision: 1,
          },
          fatigue: 2,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "danger-sense",
            revision: 1,
          },
          fatigue: 2,
        },
      ],
      attacks: [
        {
          id: "shock-gloves",
          name: "Gants à décharge",
          pool: {
            type: "fixed",
            dice: 10,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-short-circuited",
              rulesText: "Court-circuité",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "short-circuited",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "short-circuited",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Court-circuité",
        },
        {
          id: "forearm-gun",
          name: "Pistolet d’avant-bras (arme intégrée)",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; ⚡ +1 dégât",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-05-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "street-hacker": {
      id: "street-hacker",
      revision: 1,
      name: "Pirate de rue",
      description:
        "Gamine des réseaux, antenne sous la peau. Elle ouvre des portes, bloque des servos et grille des implants à bas prix.",
      rulesText: "sur un réseau, Backdoor : 7 dés en local, 6 à distance.",
      source: {
        chapter: "bestiaire",
        section: "Spécialistes de l’ombre",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "reinforced-jacket",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "compact-smg",
          revision: 1,
        },
        {
          catalogType: "cyberware",
          definitionId: "subdermal-antenna",
          revision: 1,
        },
        {
          catalogType: "hacking",
          definitionId: "servo-lock",
          revision: 1,
        },
        {
          catalogType: "hacking",
          definitionId: "door-jam",
          revision: 1,
        },
        {
          catalogType: "hacking",
          definitionId: "node-ping",
          revision: 1,
        },
        {
          catalogType: "hacking",
          definitionId: "static-jolt",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 3,
        grit: 2,
        mind: 4,
        will: 3,
        cool: 2,
        magic: 0,
      },
      profile: {
        health: 19,
        armor: 1,
        dodge: 1,
        movement: 3,
        initiative: 5,
        fatigue: 8,
        metal: 1,
        firewall: 0,
      },
      skills: [
        {
          skillId: "hacking",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 1,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "backdoor",
          rank: 1,
        },
        {
          specializationId: "cyber-attack",
          rank: 1,
        },
        {
          specializationId: "pistols",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "reinforced-jacket",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "compact-smg",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "cyberware",
            definitionId: "subdermal-antenna",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "hacking",
            definitionId: "servo-lock",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "hacking",
            definitionId: "door-jam",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "hacking",
            definitionId: "node-ping",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "static-jolt",
          name: "Décharge parasite (`static-jolt`)",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "hacking-link",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "hacking-link",
            },
          },
          dice: {
            type: "none",
          },
          damage: {
            type: "successes",
            resourceId: "fatigue",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 1,
              },
              overflow: "forbidden",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "wired-hacking-attack",
              rulesText: "",
              activation: {
                type: "passive",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "wired-target",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modify-rule",
                    ruleId: "requires-wired-target",
                    enabled: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
                {
                  id: "ignore-dodge-cover-defensive-sprint",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modify-rule",
                    ruleId: "hacking-ignores-dodge-cover-defensive-sprint",
                    enabled: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "1 fatigue ; cible câblée ; dégâts de fatigue ; ignore l’esquive et le couvert",
        },
        {
          id: "compact-smg",
          name: "Pistolet mitrailleur compact",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
            {
              keywordId: "burst",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [],
          rulesText: "Dissimulable ; Rafale",
        },
      ],
      attackContexts: [
        {
          id: "static-jolt",
          remotePool: 6,
          linkDistance: 3,
          reference: {
            catalogType: "hacking",
            definitionId: "static-jolt",
            revision: 1,
          },
        },
      ],
      illustration: {
        type: "atlas",
        file: "bestiary-05-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [
        {
          id: "backdoor-network-local",
          skillId: "hacking",
          specializationId: "backdoor",
          dice: 7,
          conditions: [
            {
              type: "fact",
              factId: "network-local",
              subject: "self",
              expected: true,
            },
          ],
        },
        {
          id: "backdoor-network-remote",
          skillId: "hacking",
          specializationId: "backdoor",
          dice: 6,
          conditions: [
            {
              type: "fact",
              factId: "network-remote",
              subject: "self",
              expected: true,
            },
          ],
        },
      ],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "security-decker": {
      id: "security-decker",
      revision: 1,
      name: "Pirate de sécurité",
      description:
        "Gardien du réseau d’une corporation. Il chasse les intrus de nœud en nœud et brûle les implants de leurs alliés.",
      rulesText:
        "Dépendant (Métal 4) ; son gilet l’empêche d’être Court-circuité. Les Spectres et les Traps du réseau qu’il défend ne l’attaquent pas. Cyber Defense : 11 dés en local.",
      source: {
        chapter: "bestiaire",
        section: "Spécialistes de l’ombre",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "shielded-vest",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "light-pistol",
          revision: 1,
        },
        {
          catalogType: "cyberware",
          definitionId: "logic-coprocessor",
          revision: 1,
        },
        {
          catalogType: "cyberware",
          definitionId: "neural-interface",
          revision: 1,
        },
        {
          catalogType: "hacking",
          definitionId: "induced-short",
          revision: 1,
        },
        {
          catalogType: "hacking",
          definitionId: "hardened-shell",
          revision: 1,
        },
        {
          catalogType: "hacking",
          definitionId: "trigger-lock",
          revision: 1,
        },
        {
          catalogType: "hacking",
          definitionId: "feedback-surge",
          revision: 1,
        },
        {
          catalogType: "hacking",
          definitionId: "cascade-burn",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "dependent",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "dependent",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "dependent",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-short-circuited",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-short-circuited",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "short-circuited",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "network-owner-safe",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "network-owner-safe",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "owned-network-spectres-and-traps-ignore-owner",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 3,
        grit: 3,
        mind: 5,
        will: 4,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 22,
        armor: 2,
        dodge: 1,
        movement: 3,
        initiative: 6,
        fatigue: 11,
        metal: 4,
        firewall: 0,
      },
      skills: [
        {
          skillId: "hacking",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "cyber-attack",
          rank: 3,
        },
        {
          specializationId: "cyber-defense",
          rank: 2,
        },
        {
          specializationId: "backdoor",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "shielded-vest",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "light-pistol",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "cyberware",
            definitionId: "logic-coprocessor",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "cyberware",
            definitionId: "neural-interface",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "hacking",
            definitionId: "induced-short",
            revision: 1,
          },
          fatigue: 2,
        },
        {
          reference: {
            catalogType: "hacking",
            definitionId: "hardened-shell",
            revision: 1,
          },
          fatigue: 1,
        },
        {
          reference: {
            catalogType: "hacking",
            definitionId: "trigger-lock",
            revision: 1,
          },
          fatigue: 2,
        },
      ],
      attacks: [
        {
          id: "feedback-surge",
          name: "Surtension (`feedback-surge`)",
          pool: {
            type: "fixed",
            dice: 12,
          },
          range: {
            type: "hacking-link",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "hacking-link",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "forbidden",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "wired-hacking-attack",
              rulesText: "",
              activation: {
                type: "passive",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "wired-target",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modify-rule",
                    ruleId: "requires-wired-target",
                    enabled: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
                {
                  id: "ignore-dodge-cover-defensive-sprint",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modify-rule",
                    ruleId: "hacking-ignores-dodge-cover-defensive-sprint",
                    enabled: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "2 fatigue ; cible câblée ; ⚡ +1 dégât",
        },
        {
          id: "cascade-burn",
          name: "Embrasement en cascade (`cascade-burn`)",
          pool: {
            type: "fixed",
            dice: 12,
          },
          range: {
            type: "hacking-link",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "hacking-link",
            },
          },
          dice: {
            type: "effects",
            count: 4,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 1,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 3,
              },
              overflow: "forbidden",
            },
            {
              type: "action-points",
              amount: 2,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+2 dégâts",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 2,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "successes-5",
              rulesText: "un implant en panne",
              activation: {
                type: "triggered",
                eventId: "test-resolved",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "attack-successes",
                    },
                  },
                  operator: "greater-or-equal",
                  right: {
                    type: "fixed",
                    value: 5,
                  },
                },
              ],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "resolution",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "adjudicate",
                    handlerId: "cascade-burn-threshold",
                    instruction: "un implant en panne",
                    references: [
                      {
                        catalogType: "hacking",
                        definitionId: "cascade-burn",
                        revision: 1,
                      },
                    ],
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "wired-hacking-attack",
              rulesText: "",
              activation: {
                type: "passive",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "wired-target",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modify-rule",
                    ruleId: "requires-wired-target",
                    enabled: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
                {
                  id: "ignore-dodge-cover-defensive-sprint",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modify-rule",
                    ruleId: "hacking-ignores-dodge-cover-defensive-sprint",
                    enabled: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "cyborg-target",
              rulesText: "",
              activation: {
                type: "passive",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "requires-cyborg-target",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modify-rule",
                    ruleId: "requires-cyborg-target",
                    enabled: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "2 actions, 3 fatigue ; cyborg ; +1 précision ; ⚡ +2 dégâts ; 5 réussites : un implant en panne",
        },
        {
          id: "light-pistol",
          name: "Pistolet léger",
          pool: {
            type: "fixed",
            dice: 3,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; ⚡ +1 dégât",
        },
      ],
      attackContexts: [
        {
          id: "feedback-surge",
          remotePool: 11,
          linkDistance: 6,
          reference: {
            catalogType: "hacking",
            definitionId: "feedback-surge",
            revision: 1,
          },
        },
        {
          id: "cascade-burn",
          remotePool: 11,
          linkDistance: 6,
          reference: {
            catalogType: "hacking",
            definitionId: "cascade-burn",
            revision: 1,
          },
        },
      ],
      illustration: {
        type: "atlas",
        file: "bestiary-05-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [
        {
          id: "cyber-defense-network-local",
          skillId: "hacking",
          specializationId: "cyber-defense",
          dice: 11,
          conditions: [
            {
              type: "fact",
              factId: "network-local",
              subject: "self",
              expected: true,
            },
          ],
        },
      ],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "street-mage": {
      id: "street-mage",
      revision: 1,
      name: "Mage de rue",
      description:
        "Talent brut, formation sur le tas. Elle lance des traits et des étincelles, et s’épuise vite.",
      rulesText:
        "vision astrale. Chaque 1 sur un dé de pouvoir lui coûte 1 fatigue.",
      source: {
        chapter: "bestiaire",
        section: "Spécialistes de l’ombre",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "reinforced-jacket",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "force-bolt",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "spark",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "dazzle",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-astral",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-astral",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "astral",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 3,
        grit: 2,
        mind: 3,
        will: 4,
        cool: 3,
        magic: 2,
      },
      profile: {
        health: 20,
        armor: 1,
        dodge: 1,
        movement: 3,
        initiative: 6,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "sorcery",
          rank: 3,
        },
        {
          skillId: "perception",
          rank: 1,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "destruction",
          rank: 2,
        },
        {
          specializationId: "illusion",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "reinforced-jacket",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [],
      attacks: [
        {
          id: "force-bolt",
          name: "Trait de force (`force-bolt`)",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "power",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 0,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "power-die-fatigue",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "power-die-one",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "fatigue-per-one",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "inflict-fatigue",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    overflowToHealth: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "0 fatigue ; ⚡ +1 dégât",
        },
        {
          id: "spark",
          name: "Étincelle (`spark`)",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 6,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "power",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 1,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-burning",
              rulesText: "En feu 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "burning",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "burning",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "power-die-fatigue",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "power-die-one",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "fatigue-per-one",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "inflict-fatigue",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    overflowToHealth: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "1 fatigue ; ⚡ En feu 1",
        },
        {
          id: "dazzle",
          name: "Éblouissement (`dazzle`)",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 6,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "none",
          },
          damage: {
            type: "none",
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 1,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "successes-2",
              rulesText: "Aveuglé",
              activation: {
                type: "triggered",
                eventId: "test-resolved",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "attack-successes",
                    },
                  },
                  operator: "greater-or-equal",
                  right: {
                    type: "fixed",
                    value: 2,
                  },
                },
              ],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "blinded",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "blinded",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "1 fatigue ; 2 réussites : Aveuglé",
        },
      ],
      attackContexts: [
        {
          id: "force-bolt",
          reference: {
            catalogType: "spells",
            definitionId: "force-bolt",
            revision: 1,
          },
        },
        {
          id: "spark",
          reference: {
            catalogType: "spells",
            definitionId: "spark",
            revision: 1,
          },
        },
        {
          id: "dazzle",
          reference: {
            catalogType: "spells",
            definitionId: "dazzle",
            revision: 1,
          },
        },
      ],
      illustration: {
        type: "atlas",
        file: "bestiary-05-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "street-shaman": {
      id: "street-shaman",
      revision: 1,
      name: "Chamane des ruelles",
      description:
        "Elle parle aux esprits des rats, des corneilles et des chiens errants. Elle invoque d’abord, soigne ensuite et ne se bat qu’en dernier recours.",
      rulesText:
        "vision astrale. Invoque dès son premier tour ; ses invocations durent 1 tour de plus. Souffler lui rend 1 fatigue de plus.",
      source: {
        chapter: "bestiaire",
        section: "Spécialistes de l’ombre",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "reinforced-jacket",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "combat-staff",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "binding-amulet",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "fetish-belt",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "rat-spirit",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "crow-spirit",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "wolf-spirit",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "minor-heal",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "distant-heal",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-astral",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-astral",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "astral",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText: "Invoque dès son premier tour ;",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction: "Invoque dès son premier tour ;",
                parameters: {
                  "combat-turn": {
                    type: "number",
                    value: 1,
                  },
                },
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "summon-duration-bonus",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "summon-duration-bonus",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "summon-duration-additional-turns",
                amount: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "catch-breath-fatigue-bonus",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "catch-breath-used",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "catch-breath-fatigue-bonus",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "heal",
                resourceId: "fatigue",
                amount: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: ["Invoque dès son premier tour ;"],
      tier: 2,
      creatureType: "person",
      metatype: "Humain",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 2,
        grit: 3,
        mind: 3,
        will: 4,
        cool: 4,
        magic: 4,
      },
      profile: {
        health: 22,
        armor: 1,
        dodge: 0,
        movement: 3,
        initiative: 6,
        fatigue: 11,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "summoning",
          rank: 3,
        },
        {
          skillId: "sorcery",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "spirits",
          rank: 2,
        },
        {
          specializationId: "restoration",
          rank: 2,
        },
        {
          specializationId: "impact",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "reinforced-jacket",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "combat-staff",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "binding-amulet",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "fetish-belt",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "spells",
            definitionId: "rat-spirit",
            revision: 1,
          },
          fatigue: 2,
        },
        {
          reference: {
            catalogType: "spells",
            definitionId: "crow-spirit",
            revision: 1,
          },
          fatigue: 2,
        },
        {
          reference: {
            catalogType: "spells",
            definitionId: "wolf-spirit",
            revision: 1,
          },
          fatigue: 3,
        },
        {
          reference: {
            catalogType: "spells",
            definitionId: "minor-heal",
            revision: 1,
          },
          fatigue: 1,
          pool: 8,
        },
      ],
      attacks: [
        {
          id: "combat-staff",
          name: "Bâton de combat",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "two-handed",
            },
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Deux mains ; Allonge ; ⚡ +1 dégât ; ⚡⚡ À terre",
        },
        {
          id: "distant-heal",
          name: "Soins à distance (`distant-heal`)",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "none",
          },
          damage: {
            type: "none",
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "healing",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "test-resolved",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "heal",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "heal",
                    resourceId: "health",
                    amount: {
                      type: "reference",
                      source: {
                        type: "context",
                        key: "test-successes",
                      },
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
                {
                  id: "remove-bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "remove-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
                {
                  id: "remove-burning",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "remove-status",
                    statusId: "burning",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "2 fatigue ; rend 1 PV par réussite ; retire 1 niveau de Saignement et d’En feu",
        },
      ],
      attackContexts: [
        {
          id: "distant-heal",
          reference: {
            catalogType: "spells",
            definitionId: "distant-heal",
            revision: 1,
          },
        },
      ],
      illustration: {
        type: "atlas",
        file: "bestiary-06-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "corp-battlemage": {
      id: "corp-battlemage",
      revision: 1,
      name: "Mage de combat corporatiste",
      description:
        "Formé dans une académie privée, payé pour transformer un couloir en brasier.",
      rulesText:
        "vision nocturne et vision astrale. Une fois par tour, ignore la fatigue d’un 1 sur un dé de pouvoir. Une fois par combat, Réaction : −1 précision à un sort qui le vise.",
      source: {
        chapter: "bestiaire",
        section: "Spécialistes de l’ombre",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "armored-coat",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "focus-ring",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "ward-pendant",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "iron-skin",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "force-bolt",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "lightning-bolt",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "fireball",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "chain-lightning",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "elf",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-night",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-night",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "night",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "vision-astral",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-astral",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "astral",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ignore-power-die-fatigue",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "power-die-one",
            choice: "optional",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "power-die-fatigue-per-turn",
              uses: 1,
              resetsOn: "turn-start",
            },
          ],
          effects: [
            {
              id: "ignore-fatigue",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "ignore-power-die-one-fatigue",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ward-spell",
          rulesText: "",
          activation: {
            type: "reaction",
            eventId: "targeted-by-spell",
          },
          costs: [
            {
              type: "reaction-points",
              amount: 1,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "event-source",
          },
          limits: [
            {
              id: "ward-spell-per-combat",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "spell-precision",
              target: {
                type: "event-source",
              },
              duration: {
                type: "attack",
              },
              conditions: [],
              operation: {
                type: "modifier",
                statId: "precision",
                amount: {
                  type: "fixed",
                  value: -1,
                },
                mode: "add",
                scope: "incoming-attack",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "person",
      metatype: "Elfe",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 4,
        grit: 2,
        mind: 4,
        will: 5,
        cool: 3,
        magic: 4,
      },
      profile: {
        health: 21,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 7,
        fatigue: 12,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "sorcery",
          rank: 3,
        },
        {
          skillId: "perception",
          rank: 1,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "destruction",
          rank: 2,
        },
        {
          specializationId: "alteration",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "armored-coat",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "focus-ring",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "ward-pendant",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "spells",
            definitionId: "iron-skin",
            revision: 1,
          },
          fatigue: 2,
          pool: 8,
        },
      ],
      attacks: [
        {
          id: "force-bolt",
          name: "Trait de force (`force-bolt`)",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "power",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 0,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "power-die-fatigue",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "power-die-one",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "fatigue-per-one",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "inflict-fatigue",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    overflowToHealth: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "0 fatigue ; ⚡ +1 dégât",
        },
        {
          id: "lightning-bolt",
          name: "Foudre (`lightning-bolt`)",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 12,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 12,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "power",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 2,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-short-circuited",
              rulesText: "Court-circuité",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "short-circuited",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "short-circuited",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "power-die-fatigue",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "power-die-one",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "fatigue-per-one",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "inflict-fatigue",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    overflowToHealth: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "2 fatigue ; Perforant 2 ; ⚡ +1 dégât ; ⚡⚡ Court-circuité",
        },
        {
          id: "fireball",
          name: "Boule de feu (`fireball`)",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "area",
            shape: {
              type: "square",
              width: 3,
              height: 3,
            },
            origin: "selected-cell",
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            relation: "any",
            includesSelf: true,
          },
          dice: {
            type: "power",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "powerful",
            },
          ],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-burning",
              rulesText: "En feu 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "burning",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "burning",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "power-die-fatigue",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "power-die-one",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "fatigue-per-one",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "inflict-fatigue",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    overflowToHealth: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "2 fatigue ; sort puissant ; zone 3×3 ; ⚡ +1 dégât ; ⚡ En feu 1",
        },
        {
          id: "chain-lightning",
          name: "Éclair en chaîne (`chain-lightning`)",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 12,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 12,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "power",
            count: 4,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "powerful",
            },
          ],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 3,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+3 dégâts",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 3,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-short-circuited",
              rulesText: "Court-circuité",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "short-circuited",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "short-circuited",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-chain",
              rulesText: "mêmes réussites sur une 2e cible à 3 cases",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "chain",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "adjudicate",
                    handlerId: "chain-lightning-repeat",
                    instruction: "mêmes réussites sur une 2e cible à 3 cases",
                    references: [
                      {
                        catalogType: "spells",
                        definitionId: "chain-lightning",
                        revision: 1,
                      },
                    ],
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "power-die-fatigue",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "power-die-one",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "fatigue-per-one",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "inflict-fatigue",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    overflowToHealth: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "3 fatigue ; sort puissant ; ⚡ +3 dégâts ; ⚡ Court-circuité ; ⚡⚡ mêmes réussites sur une 2e cible à 3 cases",
        },
      ],
      attackContexts: [
        {
          id: "force-bolt",
          reference: {
            catalogType: "spells",
            definitionId: "force-bolt",
            revision: 1,
          },
        },
        {
          id: "lightning-bolt",
          reference: {
            catalogType: "spells",
            definitionId: "lightning-bolt",
            revision: 1,
          },
        },
        {
          id: "fireball",
          reference: {
            catalogType: "spells",
            definitionId: "fireball",
            revision: 1,
          },
        },
        {
          id: "chain-lightning",
          reference: {
            catalogType: "spells",
            definitionId: "chain-lightning",
            revision: 1,
          },
        },
      ],
      illustration: {
        type: "atlas",
        file: "bestiary-06-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "elf",
        revision: 1,
      },
    },
    assassin: {
      id: "assassin",
      revision: 1,
      name: "Lame de l’ombre",
      description:
        "On ne la voit qu’au moment où elle frappe. Elle disparaît avant la riposte.",
      rulesText:
        "vision nocturne. Commence le combat Cachée. Stealth : 11 dés avec son armure. Réduit de 1 le Perforant des attaques qu’elle subit.",
      source: {
        chapter: "bestiaire",
        section: "Spécialistes de l’ombre",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "phantom-armor",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "monofilament-katana",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "hand-crossbow",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "silent-takedown",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "vanish",
          revision: 1,
        },
        {
          catalogType: "techniques",
          definitionId: "deep-cut",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "elf",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-night",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-night",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "night",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "starts-hidden",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "combat-start",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "starts-hidden",
              target: {
                type: "self",
              },
              duration: {
                type: "status-default",
              },
              conditions: [],
              operation: {
                type: "apply-status",
                statusId: "hidden",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "reduce-incoming-piercing",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "reduce-incoming-piercing",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modifier",
                statId: "piercing",
                amount: {
                  type: "fixed",
                  value: -1,
                },
                mode: "add",
                scope: "incoming-attack",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "person",
      metatype: "Elfe",
      summoned: false,
      attributes: {
        muscle: 3,
        finesse: 6,
        grit: 3,
        mind: 3,
        will: 3,
        cool: 4,
        magic: 0,
      },
      profile: {
        health: 21,
        armor: 2,
        dodge: 2,
        movement: 4,
        initiative: 10,
        fatigue: 9,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 1,
        },
        {
          skillId: "stealth",
          rank: 4,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "blades",
          rank: 2,
        },
        {
          specializationId: "crossbows",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "phantom-armor",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "monofilament-katana",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
        {
          reference: {
            catalogType: "equipment",
            definitionId: "hand-crossbow",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "silent-takedown",
            revision: 1,
          },
          fatigue: 2,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "vanish",
            revision: 1,
          },
          fatigue: 3,
        },
        {
          reference: {
            catalogType: "techniques",
            definitionId: "deep-cut",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "monofilament-katana",
          name: "Katana monofilament",
          pool: {
            type: "fixed",
            dice: 10,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 6,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 2,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Perforant 2 ; ⚡ +1 dégât ; ⚡ Saignement 1",
        },
        {
          id: "hand-crossbow",
          name: "Arbalète de poing",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "concealable",
            },
            {
              keywordId: "silent",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Dissimulable ; Silencieuse ; ⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-06-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [
        {
          id: "stealth-equipped",
          skillId: "stealth",
          dice: 11,
          conditions: [],
        },
      ],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "elf",
        revision: 1,
      },
    },
    "hive-cultist": {
      id: "hive-cultist",
      revision: 1,
      name: "Fidèle de la ruche",
      description:
        "Adorateur d’un esprit insecte. Sous sa peau poussent des plaques de chitine, et ses doigts se terminent en griffes.",
      rulesText:
        "ignore les malus de blessure ; insensible à Effrayé. Voir aussi `hive-queen`.",
      source: {
        chapter: "bestiaire",
        section: "Spécialistes de l’ombre",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "reinforced-jacket",
          revision: 1,
        },
        {
          catalogType: "bestiary",
          definitionId: "hive-queen",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-frightened",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-frightened",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "frightened",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ignore-wound-penalties",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "ignore-wound-penalties",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "wound-penalties",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "person",
      metatype: "Humain",
      variant: "possessed",
      summoned: false,
      attributes: {
        muscle: 4,
        finesse: 3,
        grit: 4,
        mind: 2,
        will: 1,
        cool: 2,
        magic: 0,
      },
      profile: {
        health: 21,
        armor: 1,
        dodge: 1,
        movement: 4,
        initiative: 5,
        fatigue: 6,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "stealth",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "blades",
          rank: 1,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "reinforced-jacket",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [],
      attacks: [
        {
          id: "chitin-claws",
          name: "Griffes chitineuses",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-poisoned",
              rulesText: "Empoisonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "poisoned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "poisoned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Empoisonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-06-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "surveillance-drone": {
      id: "surveillance-drone",
      revision: 1,
      name: "Drone de surveillance",
      description:
        "Petit quadricoptère à caméra. Il ne tire pas : il repère et signale.",
      rulesText:
        "vol ; transmet tout ce qu’il voit à son nœud de contrôle. Court-circuité, il tombe et se brise.",
      source: {
        chapter: "bestiaire",
        section: "Machines",
      },
      references: [
        {
          catalogType: "techniques",
          definitionId: "spot-target",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "machine-immune-frightened",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-frightened",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "frightened",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-immune-poisoned",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-poisoned",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "poisoned",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-immune-bleeding",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-bleeding",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "bleeding",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-illusion-immunity",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-illusion-immunity",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "illusion-immunity",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-no-fatigue",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-no-fatigue",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "no-fatigue",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-free-capabilities",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-free-capabilities",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "capabilities-ignore-fatigue-cost",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-short-circuit-inactive",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-short-circuit-inactive",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "short-circuited",
                subject: "self",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "short-circuited",
                  subject: "self",
                  present: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "inactive",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "flight",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "flight",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "flight",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText:
            "transmet tout ce qu’il voit à son nœud de contrôle. Court-circuité, il tombe et se brise.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "transmet tout ce qu’il voit à son nœud de contrôle. Court-circuité, il tombe et se brise.",
                parameters: {},
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "transmet tout ce qu’il voit à son nœud de contrôle. Court-circuité, il tombe et se brise.",
      ],
      tier: 1,
      creatureType: "machine",
      summoned: false,
      attributes: {
        muscle: 1,
        finesse: 4,
        grit: 1,
        mind: 2,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 6,
        armor: 0,
        dodge: 1,
        movement: 6,
        movementMode: "flight",
        initiative: 7,
        metal: 10,
        firewall: 0,
      },
      skills: [
        {
          skillId: "perception",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "spot-target",
            revision: 1,
          },
          fatigue: 0,
          pool: 6,
        },
      ],
      attacks: [],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-07-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "combat-drone": {
      id: "combat-drone",
      revision: 1,
      name: "Drone de combat",
      description:
        "Drone armé d’un pistolet mitrailleur, qui harcèle les cibles à couvert par le dessus.",
      rulesText: "vol.",
      source: {
        chapter: "bestiaire",
        section: "Machines",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "machine-immune-frightened",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-frightened",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "frightened",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-immune-poisoned",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-poisoned",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "poisoned",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-immune-bleeding",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-bleeding",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "bleeding",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-illusion-immunity",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-illusion-immunity",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "illusion-immunity",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-no-fatigue",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-no-fatigue",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "no-fatigue",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-free-capabilities",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-free-capabilities",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "capabilities-ignore-fatigue-cost",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-short-circuit-inactive",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-short-circuit-inactive",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "short-circuited",
                subject: "self",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "short-circuited",
                  subject: "self",
                  present: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "inactive",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "flight",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "flight",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "flight",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "machine",
      summoned: false,
      attributes: {
        muscle: 2,
        finesse: 4,
        grit: 2,
        mind: 2,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 12,
        armor: 1,
        dodge: 1,
        movement: 5,
        movementMode: "flight",
        initiative: 7,
        firewall: 1,
        metal: 10,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "pistols",
          rank: 2,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "mounted-smg",
          name: "Pistolet mitrailleur monté",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "burst",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Rafale ; ⚡ +1 dégât",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-07-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "sentry-turret": {
      id: "sentry-turret",
      revision: 1,
      name: "Tourelle automatique",
      description:
        "Tourelle fixée au plafond ou au mur d’un hall, reliée au réseau du bâtiment. C’est celle de l’[exemple de hacking](hacking).",
      rulesText:
        "immobile ; ne peut être ni mise À terre ni repoussée. N’attaque que les cibles que son nœud de contrôle ne reconnaît pas (voir `false-credentials`).",
      source: {
        chapter: "bestiaire",
        section: "Machines",
      },
      references: [
        {
          catalogType: "hacking",
          definitionId: "false-credentials",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "machine-immune-frightened",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-frightened",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "frightened",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-immune-poisoned",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-poisoned",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "poisoned",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-immune-bleeding",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-bleeding",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "bleeding",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-illusion-immunity",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-illusion-immunity",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "illusion-immunity",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-no-fatigue",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-no-fatigue",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "no-fatigue",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-free-capabilities",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-free-capabilities",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "capabilities-ignore-fatigue-cost",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-short-circuit-inactive",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-short-circuit-inactive",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "short-circuited",
                subject: "self",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "short-circuited",
                  subject: "self",
                  present: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "inactive",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-prone",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-prone",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "prone",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-push",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-push",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "forced-push",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText:
            "N’attaque que les cibles que son nœud de contrôle ne reconnaît pas (voir `false-credentials`).",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "N’attaque que les cibles que son nœud de contrôle ne reconnaît pas (voir `false-credentials`).",
                parameters: {},
                references: [
                  {
                    catalogType: "hacking",
                    definitionId: "false-credentials",
                    revision: 1,
                  },
                ],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immobile",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immobile",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "immobile",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "N’attaque que les cibles que son nœud de contrôle ne reconnaît pas (voir `false-credentials`).",
      ],
      tier: 2,
      creatureType: "machine",
      summoned: false,
      attributes: {
        muscle: 1,
        finesse: 4,
        grit: 3,
        mind: 2,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 16,
        armor: 2,
        dodge: 0,
        movement: 0,
        initiative: 7,
        firewall: 1,
        metal: 10,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "assault-rifles",
          rank: 2,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "turret-machine-gun",
          name: "Mitrailleuse de tourelle",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 20,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 20,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Perforant 1 ; ⚡ +1 dégât",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-07-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "security-mech": {
      id: "security-mech",
      revision: 1,
      name: "Marcheur blindé",
      description:
        "Robot de sécurité bipède de deux mètres cinquante, blindé et durci contre le hacking.",
      rulesText:
        "durci ; grande taille ; ne peut être ni mis À terre, ni repoussé, ni Entravé.",
      source: {
        chapter: "bestiaire",
        section: "Machines",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "machine-immune-frightened",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-frightened",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "frightened",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-immune-poisoned",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-poisoned",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "poisoned",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-immune-bleeding",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-immune-bleeding",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "bleeding",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-illusion-immunity",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-illusion-immunity",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "illusion-immunity",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-no-fatigue",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-no-fatigue",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "no-fatigue",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-free-capabilities",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-free-capabilities",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "capabilities-ignore-fatigue-cost",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "machine-short-circuit-inactive",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "machine-short-circuit-inactive",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "short-circuited",
                subject: "self",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "short-circuited",
                  subject: "self",
                  present: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "inactive",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "large-size",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "large-size",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "large-size",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-prone",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-prone",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "prone",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-restrained",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-restrained",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "restrained",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-push",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-push",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "forced-push",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "hardened-machine",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "hardened-machine",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "hardened-machine",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "machine",
      summoned: false,
      attributes: {
        muscle: 8,
        finesse: 3,
        grit: 8,
        mind: 2,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 36,
        armor: 3,
        dodge: 0,
        movement: 3,
        initiative: 6,
        firewall: 2,
        metal: 10,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "assault-rifles",
          rank: 3,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "light-machine-gun",
          name: "Mitrailleuse légère",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 25,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 25,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [
            {
              keywordId: "burst",
            },
            {
              keywordId: "automatic-fire",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ À terre",
        },
        {
          id: "hydraulic-clamp",
          name: "Pince hydraulique",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [
            {
              keywordId: "heavy",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+2 dégâts",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 2,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-restrained",
              rulesText: "Entravé",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "restrained",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "restrained",
                    strength: {
                      type: "reference",
                      source: {
                        type: "context",
                        key: "attack-successes",
                      },
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Lourde ; Perforant 1 ; ⚡ +2 dégâts ; ⚡⚡ Entravé",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-07-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "sewer-rats": {
      id: "sewer-rats",
      revision: 1,
      name: "Nuée de rats",
      description:
        "Une masse grouillante de rats des égouts, affamés et porteurs de maladies.",
      rulesText:
        "nuée : occupe une case ; ne peut être ni mise À terre, ni repoussée, ni Entravée ; une attaque de zone lui inflige +2 dégâts. Fuit en blessure grave.",
      source: {
        chapter: "bestiaire",
        section: "Créatures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "immune-prone",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-prone",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "prone",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-restrained",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-restrained",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "restrained",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-push",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-push",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "forced-push",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText: "Fuit en blessure grave.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction: "Fuit en blessure grave.",
                parameters: {},
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "swarm-one-cell",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "swarm-one-cell",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "occupied-cells",
                amount: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "swarm-zone-vulnerability",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "swarm-zone-vulnerability",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "area-attack",
                  subject: "source",
                  expected: true,
                },
              ],
              operation: {
                type: "modifier",
                statId: "damage",
                amount: {
                  type: "fixed",
                  value: 2,
                },
                mode: "add",
                scope: "incoming-attack",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: ["Fuit en blessure grave."],
      tier: 1,
      creatureType: "creature",
      summoned: false,
      attributes: {
        muscle: 1,
        finesse: 3,
        grit: 1,
        mind: 1,
        will: 1,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 10,
        armor: 0,
        dodge: 1,
        movement: 4,
        initiative: 6,
        fatigue: 3,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "stealth",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "bites",
          name: "Morsures",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-poisoned",
              rulesText: "Empoisonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "poisoned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "poisoned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡⚡ Empoisonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-08-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "crow-murder": {
      id: "crow-murder",
      revision: 1,
      name: "Nuée de corbeaux éveillés",
      description:
        "Des corbeaux au regard trop intelligent, qui voient le monde astral et visent les yeux.",
      rulesText: "vol ; nuée (comme `sewer-rats`) ; vision astrale.",
      source: {
        chapter: "bestiaire",
        section: "Créatures",
      },
      references: [
        {
          catalogType: "bestiary",
          definitionId: "sewer-rats",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-astral",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-astral",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "astral",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "flight",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "flight",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "flight",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-prone",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-prone",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "prone",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-restrained",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-restrained",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "restrained",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-push",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-push",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "forced-push",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "swarm-one-cell",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "swarm-one-cell",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "occupied-cells",
                amount: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "swarm-zone-vulnerability",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "swarm-zone-vulnerability",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "area-attack",
                  subject: "source",
                  expected: true,
                },
              ],
              operation: {
                type: "modifier",
                statId: "damage",
                amount: {
                  type: "fixed",
                  value: 2,
                },
                mode: "add",
                scope: "incoming-attack",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "creature",
      summoned: false,
      attributes: {
        muscle: 1,
        finesse: 4,
        grit: 1,
        mind: 2,
        will: 2,
        cool: 4,
        magic: 1,
      },
      profile: {
        health: 10,
        armor: 0,
        dodge: 1,
        movement: 6,
        movementMode: "flight",
        initiative: 8,
        fatigue: 5,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "perception",
          rank: 3,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "beak-strikes",
          name: "Coups de bec",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-blinded",
              rulesText: "Aveuglé",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "blinded",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "blinded",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡⚡ Aveuglé",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-08-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "guard-dog": {
      id: "guard-dog",
      revision: 1,
      name: "Chien de garde",
      description:
        "Molosse dressé pour mordre et plaquer au sol. Souvent mené par un `rent-a-cop`.",
      rulesText:
        "+1 dé contre une cible adjacente à un autre chien. +2 dés en Perception pour repérer un être vivant Caché à 6 cases ou moins.",
      source: {
        chapter: "bestiaire",
        section: "Créatures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "pack-attack-bonus",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "pack-attack-bonus",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "target-adjacent-to-another-dog",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "modifier",
                statId: "attack-dice",
                amount: {
                  type: "fixed",
                  value: 1,
                },
                mode: "add",
                scope: "outgoing-attack",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "detect-hidden-living",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "detect-hidden-living",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "living",
                  subject: "target",
                  expected: true,
                },
                {
                  type: "status",
                  statusId: "hidden",
                  subject: "target",
                  present: true,
                },
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "distance-to-target",
                    },
                  },
                  operator: "less-or-equal",
                  right: {
                    type: "fixed",
                    value: 6,
                  },
                },
              ],
              operation: {
                type: "skill-modifier",
                skillId: "perception",
                amount: {
                  type: "fixed",
                  value: 2,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "creature",
      summoned: false,
      attributes: {
        muscle: 3,
        finesse: 4,
        grit: 3,
        mind: 1,
        will: 2,
        cool: 4,
        magic: 0,
      },
      profile: {
        health: 14,
        armor: 0,
        dodge: 1,
        movement: 6,
        initiative: 8,
        fatigue: 7,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 3,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "bite",
          name: "Morsure",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-08-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    ghoul: {
      id: "ghoul",
      revision: 1,
      name: "Goule",
      description:
        "Métahumain transformé par une infection magique : aveugle, affamé de chair, il chasse en meute dans les tunnels.",
      rulesText:
        "aveugle, elle perçoit par l’odorat et la vision astrale : insensible à Aveuglé et à l’obscurité ; aucun être vivant n’est Caché pour elle à 3 cases ou moins.",
      source: {
        chapter: "bestiaire",
        section: "Créatures",
      },
      references: [
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "vision-astral",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-astral",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "astral",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-blinded",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-blinded",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "blinded",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText: "aveugle, elle perçoit par l’odorat et la vision astrale.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "aveugle, elle perçoit par l’odorat et la vision astrale.",
                parameters: {},
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "darkness-immunity",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "darkness-immunity",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "darkness-penalties",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "detect-living-three-cells",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "detect-living-three-cells",
              target: {
                type: "area",
                shape: {
                  type: "radius",
                  cells: 3,
                },
                origin: "self",
                relation: "any",
                includesSelf: false,
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "living",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "living-targets-cannot-be-hidden",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: ["aveugle, elle perçoit par l’odorat et la vision astrale."],
      tier: 1,
      creatureType: "person",
      metatype: "Humain",
      variant: "infected",
      summoned: false,
      attributes: {
        muscle: 4,
        finesse: 3,
        grit: 4,
        mind: 2,
        will: 3,
        cool: 2,
        magic: 1,
      },
      profile: {
        health: 23,
        armor: 0,
        dodge: 1,
        movement: 4,
        initiative: 5,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "stealth",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "unarmed",
          rank: 1,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "claws-and-fangs",
          name: "Griffes et crocs",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-poisoned",
              rulesText: "Empoisonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "poisoned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "poisoned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Empoisonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-08-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "ember-hound": {
      id: "ember-hound",
      revision: 1,
      name: "Chien de braise",
      description:
        "Chien noir aux yeux de charbon, né d’une zone où la magie a brûlé. Il crache des braises.",
      rulesText: "insensible à En feu ; vision astrale.",
      source: {
        chapter: "bestiaire",
        section: "Créatures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "vision-astral",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-astral",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "astral",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-burning",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-burning",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "creature",
      variant: "awakened",
      summoned: false,
      attributes: {
        muscle: 4,
        finesse: 4,
        grit: 4,
        mind: 1,
        will: 3,
        cool: 3,
        magic: 2,
      },
      profile: {
        health: 20,
        armor: 1,
        dodge: 1,
        movement: 6,
        initiative: 7,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "sorcery",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "destruction",
          rank: 2,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "burning-bite",
          name: "Morsure brûlante",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-burning",
              rulesText: "En feu 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "burning",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "burning",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ En feu 1",
        },
        {
          id: "ember-breath",
          name: "Souffle de braise",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "area",
            shape: {
              type: "square",
              width: 3,
              height: 3,
            },
            origin: "adjacent-cell",
            range: {
              type: "contact",
            },
            relation: "any",
            includesSelf: true,
          },
          dice: {
            type: "power",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "forbidden",
            },
            {
              type: "action-points",
              amount: 2,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-burning",
              rulesText: "En feu 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "burning",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "burning",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "power-die-fatigue",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "power-die-one",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "fatigue-per-one",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "inflict-fatigue",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    overflowToHealth: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "2 actions, 2 fatigue ; ⚡ +1 dégât ; ⚡ En feu 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-09-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "sewer-wyrm": {
      id: "sewer-wyrm",
      revision: 1,
      name: "Serpent des égouts",
      description:
        "Serpent de six mètres qui vit dans les collecteurs inondés. Il mord, s’enroule et serre.",
      rulesText:
        "au début de son tour, la cible qu’il Entrave subit 3 dégâts, moins son armure ; il n’entrave qu’une cible à la fois. Dans l’eau, il est Caché.",
      source: {
        chapter: "bestiaire",
        section: "Créatures",
      },
      references: [
        {
          catalogType: "techniques",
          definitionId: "grapple",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "bind-restrained-prey",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "target-restrained-by-self",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "event-target",
          },
          limits: [],
          effects: [
            {
              id: "bind-prey",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "bind-instance",
                bindingId: "restrained-prey",
                selection: "event-target",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "constrict-prey",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "turn-start",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "constrict-prey",
              target: {
                type: "bound-instance",
                bindingId: "restrained-prey",
              },
              duration: {
                type: "immediate",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "restrained",
                  subject: "target",
                  present: true,
                },
                {
                  type: "fact",
                  factId: "restrained-by-self",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "damage",
                resourceId: "health",
                amount: {
                  type: "fixed",
                  value: 3,
                },
                ignoresArmor: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "hidden-in-water",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "hidden-in-water",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "in-water",
                subject: "self",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "in-water",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "apply-status",
                statusId: "hidden",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [
        {
          type: "instance-binding",
          id: "restrained-prey",
          purpose: "Unique cible actuellement entravée par le serpent.",
        },
      ],
      unresolved: [],
      tier: 2,
      creatureType: "creature",
      variant: "awakened",
      summoned: false,
      attributes: {
        muscle: 5,
        finesse: 3,
        grit: 6,
        mind: 1,
        will: 3,
        cool: 3,
        magic: 0,
      },
      profile: {
        health: 28,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 6,
        fatigue: 12,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "stealth",
          rank: 3,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "unarmed",
          rank: 1,
        },
      ],
      equipment: [],
      capabilities: [
        {
          reference: {
            catalogType: "techniques",
            definitionId: "grapple",
            revision: 1,
          },
          fatigue: 1,
        },
      ],
      attacks: [
        {
          id: "bite",
          name: "Morsure",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-poisoned",
              rulesText: "Empoisonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "poisoned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "poisoned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Allonge ; ⚡ +1 dégât ; ⚡⚡ Empoisonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-09-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    gargoyle: {
      id: "gargoyle",
      revision: 1,
      name: "Gargouille",
      description:
        "Créature de pierre vivante perchée sur les corniches. Immobile, on la prend pour une statue.",
      rulesText:
        "vol ; vision astrale ; insensible à Saignement et à Empoisonné. Tant qu’elle ne bouge pas, elle est Cachée.",
      source: {
        chapter: "bestiaire",
        section: "Créatures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "vision-astral",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision-astral",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "vision",
                mode: "astral",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-bleeding",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-bleeding",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "bleeding",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-poisoned",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-poisoned",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "poisoned",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "flight",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "flight",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "flight",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "hidden-while-motionless",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "hidden-while-motionless",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "motionless",
                subject: "self",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "motionless",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "apply-status",
                statusId: "hidden",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "creature",
      variant: "awakened",
      summoned: false,
      attributes: {
        muscle: 5,
        finesse: 3,
        grit: 6,
        mind: 1,
        will: 4,
        cool: 3,
        magic: 1,
      },
      profile: {
        health: 26,
        armor: 3,
        dodge: 1,
        movement: 5,
        movementMode: "flight",
        initiative: 6,
        fatigue: 14,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "stealth",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "stone-claws",
          name: "Griffes de pierre",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-09-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "blood-drinker": {
      id: "blood-drinker",
      revision: 1,
      name: "Buveur de sang",
      description:
        "Infecté élégant et ancien, qui se nourrit de sang et manipule les esprits. Il se régénère tant qu’on ne le brûle pas.",
      rulesText:
        "sa morsure lui rend la moitié des dégâts qu’elle inflige. Au début de son tour, il récupère 2 PV, sauf s’il est En feu. En plein soleil, −2 dés à toutes ses actions.",
      source: {
        chapter: "bestiaire",
        section: "Créatures",
      },
      references: [
        {
          catalogType: "equipment",
          definitionId: "armored-coat",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "terror",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "invisibility",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "phantom-pain",
          revision: 1,
        },
        {
          catalogType: "metatypes",
          definitionId: "human",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "bite-life-drain",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "bite-dealt-damage",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "bite-life-drain",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "heal",
                resourceId: "health",
                amount: {
                  type: "formula",
                  base: 0,
                  terms: [
                    {
                      source: {
                        type: "context",
                        key: "damage-dealt",
                      },
                      coefficient: 1,
                    },
                  ],
                  divisor: 2,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "regeneration",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "turn-start",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "regeneration",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "burning",
                  subject: "self",
                  present: false,
                },
              ],
              operation: {
                type: "heal",
                resourceId: "health",
                amount: {
                  type: "fixed",
                  value: 2,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "sunlight-penalty",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "sunlight-penalty",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "in-direct-sunlight",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "all-action-dice-bonus",
                amount: {
                  type: "fixed",
                  value: -2,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "La morsure rend la moitié des dégâts : aucun arrondi n’est indiqué.",
      ],
      tier: 3,
      creatureType: "person",
      metatype: "Humain",
      variant: "infected",
      summoned: false,
      attributes: {
        muscle: 5,
        finesse: 5,
        grit: 4,
        mind: 4,
        will: 5,
        cool: 5,
        magic: 3,
      },
      profile: {
        health: 25,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 10,
        fatigue: 14,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "sorcery",
          rank: 2,
        },
        {
          skillId: "influence",
          rank: 4,
        },
        {
          skillId: "stealth",
          rank: 3,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "unarmed",
          rank: 2,
        },
        {
          specializationId: "illusion",
          rank: 2,
        },
      ],
      equipment: [
        {
          reference: {
            catalogType: "equipment",
            definitionId: "armored-coat",
            revision: 1,
          },
          count: 1,
          annotation: "",
        },
      ],
      capabilities: [
        {
          reference: {
            catalogType: "spells",
            definitionId: "terror",
            revision: 1,
          },
          fatigue: 3,
          pool: 7,
        },
        {
          reference: {
            catalogType: "spells",
            definitionId: "invisibility",
            revision: 1,
          },
          fatigue: 2,
          pool: 7,
        },
      ],
      attacks: [
        {
          id: "bite",
          name: "Morsure",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ Saignement 1",
        },
        {
          id: "phantom-pain",
          name: "Douleur fantôme (`phantom-pain`)",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "none",
          },
          damage: {
            type: "none",
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "successes-2",
              rulesText: "Sonné",
              activation: {
                type: "triggered",
                eventId: "test-resolved",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "attack-successes",
                    },
                  },
                  operator: "greater-or-equal",
                  right: {
                    type: "fixed",
                    value: 2,
                  },
                },
              ],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "stunned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "stunned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "successes-4",
              rulesText: "Sonné et À terre",
              activation: {
                type: "triggered",
                eventId: "test-resolved",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "attack-successes",
                    },
                  },
                  operator: "greater-or-equal",
                  right: {
                    type: "fixed",
                    value: 4,
                  },
                },
              ],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "stunned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "stunned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "2 fatigue ; 2 réussites : Sonné ; 4 réussites : Sonné et À terre",
        },
      ],
      attackContexts: [
        {
          id: "phantom-pain",
          reference: {
            catalogType: "spells",
            definitionId: "phantom-pain",
            revision: 1,
          },
        },
      ],
      illustration: {
        type: "atlas",
        file: "bestiary-09-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
      metatypeReference: {
        catalogType: "metatypes",
        definitionId: "human",
        revision: 1,
      },
    },
    "wandering-shade": {
      id: "wandering-shade",
      revision: 1,
      name: "Esprit errant",
      description:
        "Ce qui reste d’un mort attaché à un lieu. Il glace, terrifie et traverse les murs.",
      rulesText:
        "immatériel : traverse murs et portes ; les armes ordinaires ne lui infligent que la moitié des dégâts (arrondie à l’inférieur), les sorts et les invocations normalement. Insensible à Empoisonné, Saignement, À terre, Entravé et repoussé. Ne s’éloigne pas à plus de 20 cases de son lieu.",
      source: {
        chapter: "bestiaire",
        section: "Esprits et démons",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "phantom-noise",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "terror",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-prone",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-prone",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "prone",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-bleeding",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-bleeding",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "bleeding",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-restrained",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-restrained",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "restrained",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-poisoned",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-poisoned",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "poisoned",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText: "Ne s’éloigne pas à plus de 20 cases de son lieu.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction: "Ne s’éloigne pas à plus de 20 cases de son lieu.",
                parameters: {
                  "maximum-distance": {
                    type: "number",
                    value: 20,
                  },
                },
                references: [],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "pass-through-walls",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "pass-through-walls",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "pass-through-walls-and-doors",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ordinary-weapon-half-damage",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "ordinary-weapon-half-damage",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "ordinary-weapon",
                  subject: "source",
                  expected: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "incoming-ordinary-weapon-damage",
                amount: {
                  type: "formula",
                  base: 0,
                  terms: [
                    {
                      source: {
                        type: "context",
                        key: "incoming-damage",
                      },
                      coefficient: 1,
                    },
                  ],
                  divisor: 2,
                  rounding: "floor",
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-push",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-push",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "forced-push",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [
        {
          type: "position",
          id: "haunted-location",
          maximum: 1,
        },
      ],
      unresolved: ["Ne s’éloigne pas à plus de 20 cases de son lieu."],
      tier: 2,
      creatureType: "spirit",
      summoned: false,
      attributes: {
        muscle: 1,
        finesse: 4,
        grit: 2,
        mind: 2,
        will: 5,
        cool: 3,
        magic: 3,
      },
      profile: {
        health: 16,
        armor: 0,
        dodge: 1,
        movement: 5,
        movementMode: "flight",
        initiative: 7,
        fatigue: 12,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "sorcery",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "destruction",
          rank: 1,
        },
        {
          specializationId: "illusion",
          rank: 2,
        },
      ],
      equipment: [],
      capabilities: [
        {
          reference: {
            catalogType: "spells",
            definitionId: "phantom-noise",
            revision: 1,
          },
          fatigue: 0,
          pool: 7,
        },
      ],
      attacks: [
        {
          id: "chilling-touch",
          name: "Toucher glacial",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "power",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 3,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-slowed",
              rulesText: "Ralenti",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "slowed",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "slowed",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "power-die-fatigue",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "power-die-one",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "fatigue-per-one",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "inflict-fatigue",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    overflowToHealth: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Perforant 3 ; ⚡ +1 dégât ; ⚡ Ralenti",
        },
        {
          id: "terror",
          name: "Terreur (`terror`)",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "area",
            shape: {
              type: "square",
              width: 5,
              height: 5,
            },
            origin: "selected-cell",
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            relation: "enemy",
            includesSelf: true,
          },
          dice: {
            type: "none",
          },
          damage: {
            type: "none",
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 3,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "successes-2",
              rulesText: "Effrayé 2 tours",
              activation: {
                type: "triggered",
                eventId: "test-resolved",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "attack-successes",
                    },
                  },
                  operator: "greater-or-equal",
                  right: {
                    type: "fixed",
                    value: 2,
                  },
                },
              ],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "frightened",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "turns",
                    count: 2,
                    anchor: "self",
                    expiresAt: "turn-start",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "frightened",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "3 fatigue ; 2 réussites : Effrayé 2 tours",
        },
      ],
      attackContexts: [
        {
          id: "terror",
          reference: {
            catalogType: "spells",
            definitionId: "terror",
            revision: 1,
          },
        },
      ],
      illustration: {
        type: "atlas",
        file: "bestiary-10-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "insect-warrior": {
      id: "insect-warrior",
      revision: 1,
      name: "Guerrier de la ruche",
      description:
        "Esprit insecte incarné dans un corps de chitine, de la taille d’un homme, aux pattes avant en faux.",
      rulesText:
        "se déplace sur les murs et les plafonds ; ignore les malus de blessure ; insensible à Effrayé. +1 dé contre une cible adjacente à une autre créature de la ruche.",
      source: {
        chapter: "bestiaire",
        section: "Esprits et démons",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "immune-frightened",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-frightened",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "frightened",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ignore-wound-penalties",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "ignore-wound-penalties",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "wound-penalties",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "wall-and-ceiling-movement",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "wall-and-ceiling-movement",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "wall-and-ceiling-movement",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "pack-attack-bonus",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "pack-attack-bonus",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "target-adjacent-to-other-hive-creature",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "modifier",
                statId: "attack-dice",
                amount: {
                  type: "fixed",
                  value: 1,
                },
                mode: "add",
                scope: "outgoing-attack",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "spirit",
      variant: "insect",
      summoned: false,
      attributes: {
        muscle: 5,
        finesse: 4,
        grit: 4,
        mind: 1,
        will: 3,
        cool: 2,
        magic: 2,
      },
      profile: {
        health: 22,
        armor: 2,
        dodge: 1,
        movement: 5,
        initiative: 6,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "perception",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "blades",
          rank: 1,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "scythe-legs",
          name: "Pattes-faux",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Allonge ; ⚡ +1 dégât ; ⚡⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-10-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "hive-queen": {
      id: "hive-queen",
      revision: 1,
      name: "Reine de la ruche",
      description:
        "Cœur d’un nid d’esprits insectes, énorme et lente, entourée de ses enfants. Elle ne quitte jamais son nid.",
      rulesText:
        "grande taille ; ignore les malus de blessure. À 0 PV, ses invocations disparaissent et chaque `hive-cultist` et `insect-warrior` présent devient Sonné.",
      source: {
        chapter: "bestiaire",
        section: "Esprits et démons",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "swarm-spirit",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "mantis-spirit",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "terror",
          revision: 1,
        },
        {
          catalogType: "bestiary",
          definitionId: "hive-cultist",
          revision: 1,
        },
        {
          catalogType: "bestiary",
          definitionId: "insect-warrior",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "ignore-wound-penalties",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "ignore-wound-penalties",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "wound-penalties",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "large-size",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "large-size",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "large-size",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "queen-death-stuns-hive",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "health-reached-zero",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "queen-death-stuns-hive",
              target: {
                type: "scene",
                relation: "any",
              },
              duration: {
                type: "status-default",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "hive-cultist-or-insect-warrior",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "apply-status",
                statusId: "stunned",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "queen-death-dismiss-summons",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "health-reached-zero",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "queen-death-dismiss-summons",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "dismiss-owned-summons",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "spirit",
      variant: "insect",
      summoned: false,
      attributes: {
        muscle: 6,
        finesse: 3,
        grit: 7,
        mind: 3,
        will: 6,
        cool: 4,
        magic: 5,
      },
      profile: {
        health: 40,
        armor: 2,
        dodge: 1,
        movement: 3,
        initiative: 7,
        fatigue: 19,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "summoning",
          rank: 3,
        },
        {
          skillId: "sorcery",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "blades",
          rank: 1,
        },
        {
          specializationId: "spirits",
          rank: 2,
        },
        {
          specializationId: "illusion",
          rank: 1,
        },
      ],
      equipment: [],
      capabilities: [
        {
          reference: {
            catalogType: "spells",
            definitionId: "swarm-spirit",
            revision: 1,
          },
          fatigue: 2,
        },
        {
          reference: {
            catalogType: "spells",
            definitionId: "mantis-spirit",
            revision: 1,
          },
          fatigue: 3,
        },
      ],
      attacks: [
        {
          id: "sting",
          name: "Dard",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "heavy",
            },
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+2 dégâts",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 2,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-poisoned",
              rulesText: "Empoisonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "poisoned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "poisoned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Allonge ; Lourde ; ⚡ +2 dégâts ; ⚡⚡ Empoisonné",
        },
        {
          id: "terror",
          name: "Terreur (`terror`)",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "area",
            shape: {
              type: "square",
              width: 5,
              height: 5,
            },
            origin: "selected-cell",
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            relation: "enemy",
            includesSelf: true,
          },
          dice: {
            type: "none",
          },
          damage: {
            type: "none",
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 3,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "successes-2",
              rulesText: "Effrayé 2 tours",
              activation: {
                type: "triggered",
                eventId: "test-resolved",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "attack-successes",
                    },
                  },
                  operator: "greater-or-equal",
                  right: {
                    type: "fixed",
                    value: 2,
                  },
                },
              ],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "frightened",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "turns",
                    count: 2,
                    anchor: "self",
                    expiresAt: "turn-start",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "frightened",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "3 fatigue ; 2 réussites : Effrayé 2 tours",
        },
      ],
      attackContexts: [
        {
          id: "terror",
          reference: {
            catalogType: "spells",
            definitionId: "terror",
            revision: 1,
          },
        },
      ],
      illustration: {
        type: "atlas",
        file: "bestiary-10-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "unbound-demon": {
      id: "unbound-demon",
      revision: 1,
      name: "Démon affranchi",
      description:
        "Démon qui a survécu à son invocateur et ne retournera pas de lui-même dans son monde. Il propose des pactes avant de combattre.",
      rulesText:
        "insensible à En feu. Un personnage qui commence son tour adjacent au démon devient Effrayé, sauf s’il réussit un test de Will moyen (2 réussites). La `warding-chalk` l’arrête comme une invocation.",
      source: {
        chapter: "bestiaire",
        section: "Esprits et démons",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "fireball",
          revision: 1,
        },
        {
          catalogType: "spells",
          definitionId: "terror",
          revision: 1,
        },
        {
          catalogType: "equipment",
          definitionId: "warding-chalk",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-burning",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-burning",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "special-adjudication",
          rulesText: "La `warding-chalk` l’arrête comme une invocation.",
          activation: {
            type: "unspecified",
            reason: "Type d’utilisation non précisé",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "special-adjudication",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "special-adjudication",
                instruction:
                  "La `warding-chalk` l’arrête comme une invocation.",
                parameters: {},
                references: [
                  {
                    catalogType: "equipment",
                    definitionId: "warding-chalk",
                    revision: 1,
                  },
                ],
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "adjacent-fear",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "character-turn-start",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [
            {
              type: "fact",
              factId: "event-source-adjacent",
              subject: "self",
              expected: true,
            },
          ],
          targeting: {
            type: "event-source",
          },
          limits: [],
          effects: [
            {
              id: "resist-fear",
              target: {
                type: "event-source",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "perform-test",
                test: {
                  id: "resist-demon-fear",
                  subject: "event-source",
                  attributeIds: ["will"],
                  attributeCombination: "sum",
                  difficulty: {
                    type: "fixed",
                    value: 2,
                  },
                },
              },
              onExpire: [],
              endsOn: [],
            },
            {
              id: "frightened",
              target: {
                type: "event-source",
              },
              duration: {
                type: "status-default",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "resist-demon-fear-failed",
                  subject: "event-source",
                  expected: true,
                },
              ],
              operation: {
                type: "apply-status",
                statusId: "frightened",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: ["La `warding-chalk` l’arrête comme une invocation."],
      tier: 3,
      creatureType: "demon",
      summoned: false,
      attributes: {
        muscle: 6,
        finesse: 4,
        grit: 6,
        mind: 4,
        will: 6,
        cool: 5,
        magic: 5,
      },
      profile: {
        health: 36,
        armor: 2,
        dodge: 1,
        movement: 5,
        initiative: 9,
        fatigue: 18,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "sorcery",
          rank: 2,
        },
        {
          skillId: "influence",
          rank: 4,
        },
        {
          skillId: "perception",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "blades",
          rank: 1,
        },
        {
          specializationId: "destruction",
          rank: 2,
        },
        {
          specializationId: "illusion",
          rank: 2,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "claws",
          name: "Griffes",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Allonge ; ⚡ +1 dégât ; ⚡ Saignement 1",
        },
        {
          id: "fireball",
          name: "Boule de feu (`fireball`)",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "area",
            shape: {
              type: "square",
              width: 3,
              height: 3,
            },
            origin: "selected-cell",
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            relation: "any",
            includesSelf: true,
          },
          dice: {
            type: "power",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "powerful",
            },
          ],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-burning",
              rulesText: "En feu 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "burning",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "burning",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "power-die-fatigue",
              rulesText: "",
              activation: {
                type: "triggered",
                eventId: "power-die-one",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [],
              targeting: {
                type: "self",
              },
              limits: [],
              effects: [
                {
                  id: "fatigue-per-one",
                  target: {
                    type: "self",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "inflict-fatigue",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    overflowToHealth: true,
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "2 fatigue ; sort puissant ; zone 3×3 ; ⚡ +1 dégât ; ⚡ En feu 1",
        },
        {
          id: "terror",
          name: "Terreur (`terror`)",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "area",
            shape: {
              type: "square",
              width: 5,
              height: 5,
            },
            origin: "selected-cell",
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            relation: "enemy",
            includesSelf: true,
          },
          dice: {
            type: "none",
          },
          damage: {
            type: "none",
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 3,
              },
              overflow: "health",
            },
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "successes-2",
              rulesText: "Effrayé 2 tours",
              activation: {
                type: "triggered",
                eventId: "test-resolved",
                choice: "automatic",
              },
              costs: [],
              activationConditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "attack-successes",
                    },
                  },
                  operator: "greater-or-equal",
                  right: {
                    type: "fixed",
                    value: 2,
                  },
                },
              ],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "frightened",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "turns",
                    count: 2,
                    anchor: "self",
                    expiresAt: "turn-start",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "frightened",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "3 fatigue ; 2 réussites : Effrayé 2 tours",
        },
      ],
      attackContexts: [
        {
          id: "fireball",
          reference: {
            catalogType: "spells",
            definitionId: "fireball",
            revision: 1,
          },
        },
        {
          id: "terror",
          reference: {
            catalogType: "spells",
            definitionId: "terror",
            revision: 1,
          },
        },
      ],
      illustration: {
        type: "atlas",
        file: "bestiary-10-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "cinder-wisp": {
      id: "cinder-wisp",
      revision: 1,
      name: "Escarbille",
      description:
        "Braise volante née d’un feu de poubelle. Elle virevolte autour de sa cible et la brûle au contact.",
      rulesText: "insensible à En feu.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "cinder-wisp",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-burning",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-burning",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 1,
        finesse: 3,
        grit: 1,
        mind: 1,
        will: 2,
        cool: 3,
        magic: 1,
      },
      profile: {
        health: 8,
        armor: 0,
        dodge: 1,
        movement: 5,
        initiative: 6,
        fatigue: 5,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "burn",
          name: "Brûlure",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-burning",
              rulesText: "En feu 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "burning",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "burning",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ En feu 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-11-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "furnace-elemental": {
      id: "furnace-elemental",
      revision: 1,
      name: "Fournaise errante",
      description:
        "Silhouette de flammes sorties d’une chaudière éventrée. Elle crache le feu à distance.",
      rulesText: "insensible à En feu.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "furnace-elemental",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-burning",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-burning",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 3,
        finesse: 4,
        grit: 3,
        mind: 1,
        will: 3,
        cool: 3,
        magic: 2,
      },
      profile: {
        health: 14,
        armor: 0,
        dodge: 1,
        movement: 5,
        initiative: 7,
        fatigue: 9,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "flame-jet",
          name: "Jet de flammes",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 6,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-burning",
              rulesText: "En feu 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "burning",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "burning",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ En feu 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-11-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "ember-tyrant": {
      id: "ember-tyrant",
      revision: 1,
      name: "Tyran des cendres",
      description:
        "Colonne de feu et de cendres haute comme un immeuble bas. Il noie un carrefour sous les flammes.",
      rulesText:
        "insensible à En feu. Une fois par invocation, pour 2 actions, son attaque couvre une zone 3×3 à portée.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "ember-tyrant",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-burning",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-burning",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "area-attack",
          rulesText: "",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 2,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "area",
            shape: {
              type: "square",
              width: 3,
              height: 3,
            },
            origin: "selected-cell",
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            relation: "any",
            includesSelf: true,
          },
          limits: [
            {
              id: "area-per-invocation",
              uses: 1,
              resetsOn: "invocation-end",
            },
          ],
          effects: [
            {
              id: "attack-area",
              target: {
                type: "self",
              },
              duration: {
                type: "attack",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "ordinary-attack-uses-capability-targeting",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 5,
        finesse: 5,
        grit: 5,
        mind: 2,
        will: 4,
        cool: 4,
        magic: 3,
      },
      profile: {
        health: 22,
        armor: 1,
        dodge: 1,
        movement: 5,
        initiative: 9,
        fatigue: 13,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "ash-torrent",
          name: "Torrent de cendres",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-burning",
              rulesText: "En feu 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "burning",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "burning",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ En feu 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-11-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "draft-sprite": {
      id: "draft-sprite",
      revision: 1,
      name: "Courant d’air",
      description:
        "Tourbillon de papiers gras et de poussière qui siffle dans les ruelles.",
      rulesText:
        "vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "draft-sprite",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "flight",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "flight",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "flight",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ignore-difficult-terrain",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "ignore-difficult-terrain",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "ignore-difficult-terrain",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "movement-no-opportunity-attacks",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "movement-no-opportunity-attacks",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "movement-no-opportunity-attacks",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 1,
        finesse: 3,
        grit: 1,
        mind: 1,
        will: 2,
        cool: 4,
        magic: 1,
      },
      profile: {
        health: 8,
        armor: 0,
        dodge: 2,
        movement: 6,
        movementMode: "flight",
        initiative: 7,
        fatigue: 5,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 1,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "gust",
          name: "Souffle",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 4,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 4,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-push",
              rulesText: "repoussé de 1 case",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "push",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "movement",
                    kind: "forced",
                    distance: {
                      type: "fixed",
                      value: 1,
                    },
                    direction: "away-from-source",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ repoussé de 1 case",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-11-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "gale-elemental": {
      id: "gale-elemental",
      revision: 1,
      name: "Bourrasque",
      description:
        "Vent hurlant canalisé entre les tours, qui renverse les passants et arrache les enseignes.",
      rulesText:
        "vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "gale-elemental",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "flight",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "flight",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "flight",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ignore-difficult-terrain",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "ignore-difficult-terrain",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "ignore-difficult-terrain",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "movement-no-opportunity-attacks",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "movement-no-opportunity-attacks",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "movement-no-opportunity-attacks",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 2,
        finesse: 4,
        grit: 2,
        mind: 1,
        will: 3,
        cool: 4,
        magic: 2,
      },
      profile: {
        health: 14,
        armor: 0,
        dodge: 2,
        movement: 6,
        movementMode: "flight",
        initiative: 8,
        fatigue: 8,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "wind-blast",
          name: "Coup de vent",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 6,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-push",
              rulesText: "repoussé de 1 case",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "push",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "movement",
                    kind: "forced",
                    distance: {
                      type: "fixed",
                      value: 1,
                    },
                    direction: "away-from-source",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ repoussé de 1 case ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-12-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "storm-sovereign": {
      id: "storm-sovereign",
      revision: 1,
      name: "Souverain des tempêtes",
      description:
        "Nuage d’orage chargé d’électricité, qui frappe de la foudre et grille les circuits.",
      rulesText:
        "vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "storm-sovereign",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "flight",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "flight",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "flight",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ignore-difficult-terrain",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "ignore-difficult-terrain",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "ignore-difficult-terrain",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "movement-no-opportunity-attacks",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "movement-no-opportunity-attacks",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "movement-no-opportunity-attacks",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 3,
        finesse: 5,
        grit: 3,
        mind: 2,
        will: 5,
        cool: 5,
        magic: 3,
      },
      profile: {
        health: 22,
        armor: 0,
        dodge: 2,
        movement: 6,
        movementMode: "flight",
        initiative: 10,
        fatigue: 13,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "lightning",
          name: "Foudre",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 10,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 10,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-short-circuited",
              rulesText: "Court-circuité",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "short-circuited",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "short-circuited",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ Court-circuité",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-12-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "gutter-trickle": {
      id: "gutter-trickle",
      revision: 1,
      name: "Ruissellement",
      description:
        "Eau de caniveau animée, qui s’enroule autour des chevilles et éteint les flammes.",
      rulesText:
        "insensible à En feu. 1 action : retire 1 niveau d’En feu à un allié adjacent.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "gutter-trickle",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-burning",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-burning",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "extinguish-ally",
          rulesText: "",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "selected",
            relation: "ally",
            count: 1,
            range: {
              type: "contact",
            },
          },
          limits: [],
          effects: [
            {
              id: "remove-burning",
              target: {
                type: "selected",
                relation: "ally",
                count: 1,
                range: {
                  type: "contact",
                },
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "remove-status",
                statusId: "burning",
                levels: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 2,
        finesse: 3,
        grit: 3,
        mind: 1,
        will: 2,
        cool: 2,
        magic: 1,
      },
      profile: {
        health: 10,
        armor: 0,
        dodge: 1,
        movement: 4,
        initiative: 5,
        fatigue: 7,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "water-slap",
          name: "Gifle d’eau",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-slowed",
              rulesText: "Ralenti",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "slowed",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "slowed",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ Ralenti",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-12-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "undertow-elemental": {
      id: "undertow-elemental",
      revision: 1,
      name: "Lame de fond",
      description:
        "Masse d’eau trouble remontée des collecteurs, qui projette des vagues lourdes.",
      rulesText:
        "insensible à En feu. 1 action : retire tous les niveaux d’En feu d’un allié adjacent.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "undertow-elemental",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-burning",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-burning",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "extinguish-ally",
          rulesText: "",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "selected",
            relation: "ally",
            count: 1,
            range: {
              type: "contact",
            },
          },
          limits: [],
          effects: [
            {
              id: "remove-burning",
              target: {
                type: "selected",
                relation: "ally",
                count: 1,
                range: {
                  type: "contact",
                },
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "remove-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 4,
        finesse: 4,
        grit: 4,
        mind: 1,
        will: 3,
        cool: 3,
        magic: 2,
      },
      profile: {
        health: 18,
        armor: 1,
        dodge: 1,
        movement: 4,
        initiative: 7,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "surf",
          name: "Ressac",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 4,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 4,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-slowed",
              rulesText: "Ralenti",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "slowed",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "slowed",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-12-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "flood-matriarch": {
      id: "flood-matriarch",
      revision: 1,
      name: "Matriarche des crues",
      description:
        "Crue vivante qui envahit une rue entière, emporte et immobilise ceux qu’elle frappe.",
      rulesText:
        "insensible à En feu. 1 action : retire tous les niveaux d’En feu de chaque allié à 2 cases.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "flood-matriarch",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-burning",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-burning",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "extinguish-ally",
          rulesText: "",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "area",
            shape: {
              type: "radius",
              cells: 2,
            },
            origin: "self",
            relation: "ally",
            includesSelf: true,
          },
          limits: [],
          effects: [
            {
              id: "remove-burning",
              target: {
                type: "area",
                shape: {
                  type: "radius",
                  cells: 2,
                },
                origin: "self",
                relation: "ally",
                includesSelf: true,
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "remove-status",
                statusId: "burning",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 5,
        finesse: 5,
        grit: 5,
        mind: 2,
        will: 5,
        cool: 4,
        magic: 3,
      },
      profile: {
        health: 26,
        armor: 1,
        dodge: 1,
        movement: 4,
        initiative: 9,
        fatigue: 15,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "wave",
          name: "Vague",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 6,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-slowed",
              rulesText: "Ralenti",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "slowed",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "slowed",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-restrained",
              rulesText: "Entravé",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "restrained",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "restrained",
                    strength: {
                      type: "reference",
                      source: {
                        type: "context",
                        key: "attack-successes",
                      },
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ Entravé",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-13-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "scrap-filings": {
      id: "scrap-filings",
      revision: 1,
      name: "Limaille",
      description:
        "Nuée de copeaux métalliques et de clous rouillés qui lacère tout ce qu’elle touche.",
      rulesText:
        "insensible à Saignement. Court-circuité : perd son armure tant que dure l’état.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "scrap-filings",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-bleeding",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-bleeding",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "bleeding",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "short-circuit-armor-loss",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "short-circuit-armor-loss",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "short-circuited",
                subject: "self",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "short-circuited",
                  subject: "self",
                  present: true,
                },
              ],
              operation: {
                type: "modifier",
                statId: "armor",
                mode: "set",
                amount: {
                  type: "fixed",
                  value: 0,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 2,
        finesse: 3,
        grit: 3,
        mind: 1,
        will: 1,
        cool: 2,
        magic: 1,
      },
      profile: {
        health: 10,
        armor: 1,
        dodge: 0,
        movement: 4,
        initiative: 5,
        fatigue: 5,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "laceration",
          name: "Lacération",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-13-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "rebar-elemental": {
      id: "rebar-elemental",
      revision: 1,
      name: "Carcasse d’armatures",
      description:
        "Squelette de fers à béton tordus, qui frappe de loin avec ses tiges hérissées.",
      rulesText:
        "insensible à Saignement. Court-circuité : perd son armure tant que dure l’état.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "rebar-elemental",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-bleeding",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-bleeding",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "bleeding",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "short-circuit-armor-loss",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "short-circuit-armor-loss",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "short-circuited",
                subject: "self",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "short-circuited",
                  subject: "self",
                  present: true,
                },
              ],
              operation: {
                type: "modifier",
                statId: "armor",
                mode: "set",
                amount: {
                  type: "fixed",
                  value: 0,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 4,
        finesse: 2,
        grit: 5,
        mind: 1,
        will: 2,
        cool: 2,
        magic: 2,
      },
      profile: {
        health: 16,
        armor: 2,
        dodge: 0,
        movement: 4,
        initiative: 4,
        fatigue: 9,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "steel-rods",
          name: "Tiges d’acier",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Allonge ; ⚡ +1 dégât ; ⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-13-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "girder-colossus": {
      id: "girder-colossus",
      revision: 1,
      name: "Colosse de poutrelles",
      description:
        "Assemblage de poutrelles d’acier arrachées à un chantier, qui balaie la rue d’un seul bras.",
      rulesText:
        "insensible à Saignement. Court-circuité : perd son armure tant que dure l’état et devient Sonné.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "girder-colossus",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "immune-bleeding",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-bleeding",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "bleeding",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "short-circuit-armor-loss",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "short-circuit-armor-loss",
              target: {
                type: "self",
              },
              duration: {
                type: "while",
                conditionId: "short-circuited",
                subject: "self",
              },
              conditions: [
                {
                  type: "status",
                  statusId: "short-circuited",
                  subject: "self",
                  present: true,
                },
              ],
              operation: {
                type: "modifier",
                statId: "armor",
                mode: "set",
                amount: {
                  type: "fixed",
                  value: 0,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "short-circuit-stunned",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "status-applied-short-circuited",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "unspecified",
            reason: "Cible non précisée",
          },
          limits: [],
          effects: [
            {
              id: "stunned",
              target: {
                type: "self",
              },
              duration: {
                type: "status-default",
              },
              conditions: [],
              operation: {
                type: "apply-status",
                statusId: "stunned",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 7,
        finesse: 2,
        grit: 7,
        mind: 1,
        will: 3,
        cool: 2,
        magic: 3,
      },
      profile: {
        health: 26,
        armor: 3,
        dodge: 0,
        movement: 3,
        initiative: 4,
        fatigue: 13,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "girder",
          name: "Poutrelle",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [
            {
              keywordId: "heavy",
            },
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+3 dégâts",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 3,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "Lourde ; Allonge ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-13-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "rubble-heap": {
      id: "rubble-heap",
      revision: 1,
      name: "Tas de gravats",
      description:
        "Amas de gravats qui se traîne lentement et sert de rempart à ceux qui le suivent.",
      rulesText: "compte comme un couvert pour un allié placé derrière lui.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "rubble-heap",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "cover-for-ally-behind",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "cover-for-ally-behind",
              target: {
                type: "selected",
                relation: "ally",
                count: 1,
                range: {
                  type: "unspecified",
                  reason: "Allié placé derrière la créature",
                },
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "positioned-behind-source",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "provides-cover",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 4,
        finesse: 1,
        grit: 4,
        mind: 1,
        will: 1,
        cool: 1,
        magic: 1,
      },
      profile: {
        health: 12,
        armor: 1,
        dodge: 0,
        movement: 3,
        initiative: 2,
        fatigue: 6,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "rubble-strike",
          name: "Coup de gravats",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-14-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "slab-walker": {
      id: "slab-walker",
      revision: 1,
      name: "Dalle marcheuse",
      description:
        "Dalle de béton dressée sur des moignons de piliers, impossible à renverser.",
      rulesText:
        "compte comme un couvert pour un allié placé derrière elle ; ne peut pas être repoussée ni mise À terre.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "slab-walker",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "cover-for-ally-behind",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "cover-for-ally-behind",
              target: {
                type: "selected",
                relation: "ally",
                count: 1,
                range: {
                  type: "unspecified",
                  reason: "Allié placé derrière la créature",
                },
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "positioned-behind-source",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "provides-cover",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-prone",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-prone",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "prone",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-push",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-push",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "forced-push",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 5,
        finesse: 1,
        grit: 6,
        mind: 1,
        will: 2,
        cool: 1,
        magic: 2,
      },
      profile: {
        health: 20,
        armor: 2,
        dodge: 0,
        movement: 3,
        initiative: 2,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "slab-strike",
          name: "Coup de dalle",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-14-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "overpass-titan": {
      id: "overpass-titan",
      revision: 1,
      name: "Titan de l’échangeur",
      description:
        "Pile de pont arrachée à l’échangeur, qui écrase et projette tout ce qui se trouve devant elle.",
      rulesText:
        "compte comme un couvert pour un allié placé derrière lui ; ne peut pas être repoussé ni mis À terre.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "overpass-titan",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "cover-for-ally-behind",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "cover-for-ally-behind",
              target: {
                type: "selected",
                relation: "ally",
                count: 1,
                range: {
                  type: "unspecified",
                  reason: "Allié placé derrière la créature",
                },
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "positioned-behind-source",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "provides-cover",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-prone",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-prone",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "prevent-status",
                statusId: "prone",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "immune-push",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "immune-push",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "forced-push",
                enabled: false,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "elemental",
      summoned: true,
      attributes: {
        muscle: 8,
        finesse: 1,
        grit: 8,
        mind: 1,
        will: 3,
        cool: 1,
        magic: 3,
      },
      profile: {
        health: 30,
        armor: 2,
        dodge: 0,
        movement: 3,
        initiative: 2,
        fatigue: 14,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "crush",
          name: "Écrasement",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "heavy",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+3 dégâts",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 3,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone-push",
              rulesText: "À terre et repoussé de 2 cases",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
                {
                  id: "push",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "immediate",
                  },
                  conditions: [],
                  operation: {
                    type: "movement",
                    kind: "forced",
                    distance: {
                      type: "fixed",
                      value: 2,
                    },
                    direction: "away-from-source",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText:
            "Lourde ; ⚡ +3 dégâts ; ⚡⚡ À terre et repoussé de 2 cases",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-14-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "debt-collector": {
      id: "debt-collector",
      revision: 1,
      name: "Créancier",
      description:
        "Petit démon en costume râpé, qui vient toujours réclamer son dû.",
      rulesText: "",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "debt-collector",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "demon",
      summoned: true,
      attributes: {
        muscle: 3,
        finesse: 3,
        grit: 3,
        mind: 2,
        will: 3,
        cool: 3,
        magic: 1,
      },
      profile: {
        health: 10,
        armor: 0,
        dodge: 1,
        movement: 4,
        initiative: 6,
        fatigue: 9,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "claws",
          name: "Griffes",
          pool: {
            type: "fixed",
            dice: 5,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-14-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "spite-shade": {
      id: "spite-shade",
      revision: 1,
      name: "Rancune",
      description: "Ombre mauvaise qui frappe de loin et sème la peur.",
      rulesText: "",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "spite-shade",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "demon",
      summoned: true,
      attributes: {
        muscle: 1,
        finesse: 3,
        grit: 1,
        mind: 2,
        will: 3,
        cool: 3,
        magic: 1,
      },
      profile: {
        health: 8,
        armor: 0,
        dodge: 2,
        movement: 5,
        initiative: 6,
        fatigue: 7,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 1,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "spite-bolt",
          name: "Trait de rancune",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 6,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-frightened",
              rulesText: "Effrayé",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "frightened",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "frightened",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ Effrayé",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-15-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "shadow-leech": {
      id: "shadow-leech",
      revision: 1,
      name: "Sangsue d’ombre",
      description:
        "Ombre visqueuse qui se colle à sa proie et se nourrit de son sang.",
      rulesText: "récupère 1 PV quand son attaque inflige des dégâts.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "shadow-leech",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "life-drain",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "attack-dealt-damage",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "life-drain",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "heal",
                resourceId: "health",
                amount: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "demon",
      summoned: true,
      attributes: {
        muscle: 2,
        finesse: 3,
        grit: 3,
        mind: 1,
        will: 2,
        cool: 2,
        magic: 1,
      },
      profile: {
        health: 10,
        armor: 0,
        dodge: 1,
        movement: 4,
        initiative: 5,
        fatigue: 7,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "suction",
          name: "Succion",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-15-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "pact-brute": {
      id: "pact-brute",
      revision: 1,
      name: "Brute du pacte",
      description:
        "Masse de muscles cornue, liée par un pacte qu’elle respecte mal : elle frappe ce qui est le plus près.",
      rulesText: "",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "pact-brute",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "demon",
      summoned: true,
      attributes: {
        muscle: 5,
        finesse: 2,
        grit: 5,
        mind: 1,
        will: 3,
        cool: 2,
        magic: 2,
      },
      profile: {
        health: 18,
        armor: 1,
        dodge: 0,
        movement: 4,
        initiative: 4,
        fatigue: 11,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "fists",
          name: "Poings",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-15-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    whisperer: {
      id: "whisperer",
      revision: 1,
      name: "Chuchoteur",
      description:
        "Démon sans visage qui murmure à distance des paroles qui blessent et terrifient.",
      rulesText: "",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "whisperer",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "demon",
      summoned: true,
      attributes: {
        muscle: 1,
        finesse: 4,
        grit: 2,
        mind: 4,
        will: 4,
        cool: 4,
        magic: 2,
      },
      profile: {
        health: 14,
        armor: 0,
        dodge: 2,
        movement: 5,
        initiative: 8,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 2,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "whisper",
          name: "Murmure",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-frightened",
              rulesText: "Effrayé",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "frightened",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "frightened",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Effrayé",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-15-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "soot-hound": {
      id: "soot-hound",
      revision: 1,
      name: "Limier de suie",
      description:
        "Chien de fumée noire lancé sur une seule proie, qu’il ne lâche plus.",
      rulesText:
        "l’invocateur désigne une proie à l’arrivée : le limier n’attaque qu’elle.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "soot-hound",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "designate-prey",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "summon-arrived",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "designate-prey",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "bind-instance",
                bindingId: "designated-prey",
                selection: "summoner-designated-target",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "attack-only-prey",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "attack-only-prey",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "attack-only-bound-designated-prey",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [
        {
          type: "instance-binding",
          id: "designated-prey",
          purpose:
            "Proie désignée par l’invocateur à l’arrivée ; seule cible autorisée.",
        },
      ],
      unresolved: [],
      tier: 2,
      creatureType: "demon",
      summoned: true,
      attributes: {
        muscle: 4,
        finesse: 4,
        grit: 4,
        mind: 1,
        will: 3,
        cool: 3,
        magic: 2,
      },
      profile: {
        health: 16,
        armor: 1,
        dodge: 1,
        movement: 6,
        initiative: 7,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "bite",
          name: "Morsure",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-16-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "oath-eater": {
      id: "oath-eater",
      revision: 1,
      name: "Mange-serment",
      description:
        "Démon massif qui se nourrit des promesses de son invocateur et perce les armures.",
      rulesText: "",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "oath-eater",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "demon",
      summoned: true,
      attributes: {
        muscle: 6,
        finesse: 3,
        grit: 6,
        mind: 3,
        will: 5,
        cool: 4,
        magic: 3,
      },
      profile: {
        health: 24,
        armor: 2,
        dodge: 1,
        movement: 4,
        initiative: 7,
        fatigue: 16,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "unarmed",
          rank: 1,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "jaws",
          name: "Mâchoires",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 1,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Perforant 1 ; ⚡ +1 dégât",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-16-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    flayer: {
      id: "flayer",
      revision: 1,
      name: "Écorcheur",
      description:
        "Démon aux bras terminés en crochets, rapide et cruel, attiré par le sang.",
      rulesText: "",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "flayer",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "demon",
      summoned: true,
      attributes: {
        muscle: 5,
        finesse: 6,
        grit: 4,
        mind: 2,
        will: 4,
        cool: 4,
        magic: 3,
      },
      profile: {
        health: 22,
        armor: 1,
        dodge: 2,
        movement: 5,
        initiative: 10,
        fatigue: 12,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "blades",
          rank: 1,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "hooks",
          name: "Crochets",
          pool: {
            type: "fixed",
            dice: 9,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "heavy",
            },
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+3 dégâts",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 3,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Lourde ; Allonge ; ⚡ +3 dégâts ; ⚡⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-16-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "dread-herald": {
      id: "dread-herald",
      revision: 1,
      name: "Héraut de l’effroi",
      description:
        "Démon drapé d’ombre dont l’arrivée glace tous ceux qui l’entourent.",
      rulesText:
        "à son arrivée, chaque personnage à 2 cases de lui, alliés compris, est Effrayé.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "dread-herald",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "arrival-fear",
          rulesText: "",
          activation: {
            type: "triggered",
            eventId: "summon-arrived",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "arrival-fear",
              target: {
                type: "area",
                shape: {
                  type: "radius",
                  cells: 2,
                },
                origin: "self",
                relation: "any",
                includesSelf: true,
              },
              duration: {
                type: "status-default",
              },
              conditions: [],
              operation: {
                type: "apply-status",
                statusId: "frightened",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "demon",
      summoned: true,
      attributes: {
        muscle: 3,
        finesse: 5,
        grit: 4,
        mind: 4,
        will: 6,
        cool: 5,
        magic: 3,
      },
      profile: {
        health: 22,
        armor: 1,
        dodge: 1,
        movement: 4,
        initiative: 10,
        fatigue: 16,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "dread-cry",
          name: "Cri d’effroi",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 8,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-frightened",
              rulesText: "Effrayé",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "frightened",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "frightened",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ Effrayé",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-16-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "rat-spirit": {
      id: "rat-spirit",
      revision: 1,
      name: "Esprit rat des ruelles",
      description:
        "Rat spectral, rapide et vicieux, dont la morsure empoisonne.",
      rulesText: "",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "rat-spirit",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "spirit",
      summoned: true,
      attributes: {
        muscle: 1,
        finesse: 3,
        grit: 1,
        mind: 1,
        will: 2,
        cool: 3,
        magic: 1,
      },
      profile: {
        health: 8,
        armor: 0,
        dodge: 2,
        movement: 5,
        initiative: 6,
        fatigue: 5,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "bite",
          name: "Morsure",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-poisoned",
              rulesText: "Empoisonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "poisoned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "poisoned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Empoisonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-17-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "crow-spirit": {
      id: "crow-spirit",
      revision: 1,
      name: "Esprit corneille",
      description:
        "Corneille d’ombre qui fond sur sa cible et la désigne aux autres.",
      rulesText:
        "vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "crow-spirit",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "flight",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "flight",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "flight",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ignore-difficult-terrain",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "ignore-difficult-terrain",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "ignore-difficult-terrain",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "movement-no-opportunity-attacks",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "movement-no-opportunity-attacks",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "movement-no-opportunity-attacks",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "spirit",
      summoned: true,
      attributes: {
        muscle: 1,
        finesse: 3,
        grit: 1,
        mind: 2,
        will: 2,
        cool: 4,
        magic: 1,
      },
      profile: {
        health: 8,
        armor: 0,
        dodge: 2,
        movement: 6,
        movementMode: "flight",
        initiative: 7,
        fatigue: 5,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "beak-strike",
          name: "Coup de bec",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-marked",
              rulesText: "Marqué",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "marked",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "marked",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ Marqué",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-17-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "swarm-spirit": {
      id: "swarm-spirit",
      revision: 1,
      name: "Essaim grouillant",
      description:
        "Nuage d’insectes spectraux qui pique tout ce qui l’entoure, sans distinction.",
      rulesText: "esprit insecte.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "swarm-spirit",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "insect-spirit",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "insect-spirit",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "insect-spirit",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      creatureType: "spirit",
      summoned: true,
      attributes: {
        muscle: 1,
        finesse: 3,
        grit: 2,
        mind: 1,
        will: 1,
        cool: 2,
        magic: 1,
      },
      profile: {
        health: 10,
        armor: 0,
        dodge: 1,
        movement: 4,
        initiative: 5,
        fatigue: 4,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "stings",
          name: "Piqûres",
          pool: {
            type: "fixed",
            dice: 4,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "area",
            shape: {
              type: "adjacent",
            },
            origin: "self",
            relation: "any",
            includesSelf: false,
          },
          dice: {
            type: "effects",
            count: 1,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-poisoned",
              rulesText: "Empoisonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "poisoned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "poisoned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡⚡ Empoisonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-17-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "wolf-spirit": {
      id: "wolf-spirit",
      revision: 1,
      name: "Esprit loup des friches",
      description:
        "Loup gris des terrains vagues, qui chasse en meute avec les alliés de son invocateur.",
      rulesText: "+1 dé contre une cible adjacente à un allié du loup.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "wolf-spirit",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "pack-attack-bonus",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "pack-attack-bonus",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "target-adjacent-to-wolf-ally",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "modifier",
                statId: "attack-dice",
                amount: {
                  type: "fixed",
                  value: 1,
                },
                mode: "add",
                scope: "outgoing-attack",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "spirit",
      summoned: true,
      attributes: {
        muscle: 4,
        finesse: 4,
        grit: 4,
        mind: 2,
        will: 3,
        cool: 4,
        magic: 2,
      },
      profile: {
        health: 16,
        armor: 1,
        dodge: 1,
        movement: 6,
        initiative: 8,
        fatigue: 10,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "bite",
          name: "Morsure",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-17-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "owl-spirit": {
      id: "owl-spirit",
      revision: 1,
      name: "Esprit chouette des toits",
      description:
        "Chouette silencieuse des toits, qui voit ce qui se cache et frappe aux yeux.",
      rulesText:
        "vol : ignore le terrain difficile ; son déplacement ne provoque pas d’attaque d’opportunité. 1 action : un ennemi Caché en ligne de vue à 6 cases perd Caché.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "owl-spirit",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "flight",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "flight",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "flight",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "ignore-difficult-terrain",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "ignore-difficult-terrain",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "ignore-difficult-terrain",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "movement-no-opportunity-attacks",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "movement-no-opportunity-attacks",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "movement-no-opportunity-attacks",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "reveal-hidden-enemy",
          rulesText: "",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          activationConditions: [
            {
              type: "status",
              statusId: "hidden",
              subject: "target",
              present: true,
            },
          ],
          targeting: {
            type: "selected",
            relation: "enemy",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          limits: [],
          effects: [
            {
              id: "remove-hidden",
              target: {
                type: "selected",
                relation: "enemy",
                count: 1,
                range: {
                  type: "cells",
                  distance: {
                    type: "fixed",
                    value: 6,
                  },
                },
                lineOfSight: true,
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "remove-status",
                statusId: "hidden",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "spirit",
      summoned: true,
      attributes: {
        muscle: 2,
        finesse: 4,
        grit: 2,
        mind: 3,
        will: 3,
        cool: 4,
        magic: 2,
      },
      profile: {
        health: 14,
        armor: 0,
        dodge: 2,
        movement: 6,
        movementMode: "flight",
        initiative: 8,
        fatigue: 8,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "talons",
          name: "Serres",
          pool: {
            type: "fixed",
            dice: 6,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-blinded",
              rulesText: "Aveuglé",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "blinded",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "blinded",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Aveuglé",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-18-final.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      fixedTests: [],
    },
    "mantis-spirit": {
      id: "mantis-spirit",
      revision: 1,
      name: "Mante des néons",
      description: "Mante géante aux reflets de néon, attirée par les blessés.",
      rulesText: "esprit insecte.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "mantis-spirit",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "insect-spirit",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "insect-spirit",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "insect-spirit",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      creatureType: "spirit",
      summoned: true,
      attributes: {
        muscle: 3,
        finesse: 5,
        grit: 3,
        mind: 1,
        will: 2,
        cool: 3,
        magic: 2,
      },
      profile: {
        health: 14,
        armor: 1,
        dodge: 2,
        movement: 5,
        initiative: 8,
        fatigue: 7,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 1,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [
        {
          specializationId: "blades",
          rank: 1,
        },
      ],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "scythe-legs",
          name: "Pattes-faux",
          pool: {
            type: "fixed",
            dice: 7,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 3,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [
            {
              keywordId: "heavy",
            },
            {
              keywordId: "reach",
            },
          ],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+2 dégâts",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 2,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-bleeding",
              rulesText: "Saignement 1",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "bleeding",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "bleeding",
                    levels: {
                      type: "fixed",
                      value: 1,
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "Lourde ; Allonge ; ⚡ +2 dégâts ; ⚡⚡ Saignement 1",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-18-final.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      fixedTests: [],
    },
    "bear-spirit": {
      id: "bear-spirit",
      revision: 1,
      name: "Grand ours de rouille",
      description:
        "Ours immense au pelage de rouille, qui protège les siens de son corps.",
      rulesText: "compte comme un couvert pour un allié placé derrière lui.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "bear-spirit",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "cover-for-ally-behind",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "cover-for-ally-behind",
              target: {
                type: "selected",
                relation: "ally",
                count: 1,
                range: {
                  type: "unspecified",
                  reason: "Allié placé derrière la créature",
                },
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "positioned-behind-source",
                  subject: "target",
                  expected: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "provides-cover",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "spirit",
      summoned: true,
      attributes: {
        muscle: 6,
        finesse: 3,
        grit: 7,
        mind: 2,
        will: 4,
        cool: 3,
        magic: 3,
      },
      profile: {
        health: 30,
        armor: 2,
        dodge: 0,
        movement: 4,
        initiative: 6,
        fatigue: 15,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "melee",
          rank: 2,
        },
        {
          skillId: "ranged",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "paw-strike",
          name: "Coup de patte",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "contact",
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-prone",
              rulesText: "À terre",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "prone",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "prone",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ À terre",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-18-final.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      fixedTests: [],
    },
    "spider-spirit": {
      id: "spider-spirit",
      revision: 1,
      name: "Tisseuse des câbles",
      description:
        "Araignée tissée de câbles électriques, qui chasse depuis les murs et les plafonds.",
      rulesText: "se déplace sur les murs et les plafonds.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "spider-spirit",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "wall-and-ceiling-movement",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "wall-and-ceiling-movement",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "wall-and-ceiling-movement",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "spirit",
      summoned: true,
      attributes: {
        muscle: 3,
        finesse: 5,
        grit: 4,
        mind: 2,
        will: 4,
        cool: 3,
        magic: 3,
      },
      profile: {
        health: 22,
        armor: 1,
        dodge: 2,
        movement: 5,
        initiative: 8,
        fatigue: 12,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 3,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "silk-jet",
          name: "Jet de soie",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 6,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-restrained",
              rulesText: "Entravé",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "restrained",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "restrained",
                    strength: {
                      type: "reference",
                      source: {
                        type: "context",
                        key: "attack-successes",
                      },
                    },
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-poisoned",
              rulesText: "Empoisonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "poisoned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "poisoned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡ Entravé ; ⚡⚡ Empoisonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-18-final.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      fixedTests: [],
    },
    "hive-spirit": {
      id: "hive-spirit",
      revision: 1,
      name: "Ruche mère",
      description:
        "Ruche spectrale lente et enflée, qui crache des dards et porte un essaim en elle.",
      rulesText: "esprit insecte.",
      source: {
        chapter: "bestiaire",
        section: "Invocations",
      },
      references: [
        {
          catalogType: "spells",
          definitionId: "hive-spirit",
          revision: 1,
        },
      ],
      requirements: [],
      abilities: [
        {
          id: "insect-spirit",
          rulesText: "",
          activation: {
            type: "passive",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "insect-spirit",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "insect-spirit",
                enabled: true,
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      creatureType: "spirit",
      summoned: true,
      attributes: {
        muscle: 3,
        finesse: 4,
        grit: 6,
        mind: 2,
        will: 5,
        cool: 3,
        magic: 3,
      },
      profile: {
        health: 24,
        armor: 1,
        dodge: 0,
        movement: 3,
        initiative: 7,
        fatigue: 16,
        metal: 0,
        firewall: 0,
      },
      skills: [
        {
          skillId: "ranged",
          rank: 4,
        },
        {
          skillId: "melee",
          rank: 0,
        },
        {
          skillId: "stealth",
          rank: 0,
        },
        {
          skillId: "perception",
          rank: 0,
        },
        {
          skillId: "hacking",
          rank: 0,
        },
        {
          skillId: "sorcery",
          rank: 0,
        },
        {
          skillId: "summoning",
          rank: 0,
        },
        {
          skillId: "athletics",
          rank: 0,
        },
        {
          skillId: "influence",
          rank: 0,
        },
        {
          skillId: "piloting",
          rank: 0,
        },
      ],
      specializations: [],
      equipment: [],
      capabilities: [],
      attacks: [
        {
          id: "sting-swarm",
          name: "Nuée de dards",
          pool: {
            type: "fixed",
            dice: 8,
          },
          range: {
            type: "cells",
            distance: {
              type: "fixed",
              value: 6,
            },
          },
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 6,
              },
            },
            lineOfSight: true,
          },
          dice: {
            type: "effects",
            count: 2,
          },
          damage: {
            type: "successes",
            resourceId: "health",
            bonus: {
              type: "fixed",
              value: 0,
            },
          },
          piercing: 0,
          precision: 0,
          keywords: [],
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
          ],
          abilities: [
            {
              id: "lightning-damage",
              rulesText: "+1 dégât",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 1,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "damage",
                  target: {
                    type: "event-source",
                  },
                  duration: {
                    type: "attack",
                  },
                  conditions: [],
                  operation: {
                    type: "modifier",
                    statId: "damage",
                    amount: {
                      type: "fixed",
                      value: 1,
                    },
                    mode: "add",
                    scope: "outgoing-attack",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
            {
              id: "lightning-poisoned",
              rulesText: "Empoisonné",
              activation: {
                type: "triggered",
                eventId: "attack-hit",
                choice: "optional",
              },
              costs: [
                {
                  type: "lightning",
                  amount: 2,
                },
              ],
              activationConditions: [],
              targeting: {
                type: "event-target",
              },
              limits: [],
              effects: [
                {
                  id: "poisoned",
                  target: {
                    type: "event-target",
                  },
                  duration: {
                    type: "status-default",
                  },
                  conditions: [],
                  operation: {
                    type: "apply-status",
                    statusId: "poisoned",
                  },
                  onExpire: [],
                  endsOn: [],
                },
              ],
              unresolved: [],
            },
          ],
          rulesText: "⚡ +1 dégât ; ⚡⚡ Empoisonné",
        },
      ],
      attackContexts: [],
      illustration: {
        type: "atlas",
        file: "bestiary-19-final.webp",
        columns: 1,
        rows: 1,
        index: 0,
      },
      fixedTests: [],
    },
  },
};
