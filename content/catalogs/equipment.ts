import type { EquipmentCatalog } from "../../packages/game/src/catalogs/equipment";

/** Source courante ; les IDs locaux sont explicites, jamais des positions. */
export const equipmentCatalog: EquipmentCatalog = {
  catalogType: "equipment",
  schemaVersion: 1,
  catalogId: "base-equipment",
  contentRevision: 2,
  definitions: {
    "combat-knife": {
      id: "combat-knife",
      revision: 1,
      name: "Couteau de combat",
      rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡ Saignement 1",
      source: {
        chapter: "equipement",
        section: "lames",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 0,
      },
      price: 100,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Couteau de combat",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "blades",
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
            id: "lightning-damage-bonus",
            rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡ Saignement 1",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-bleeding",
            rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡ Saignement 1",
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
                id: "apply-status-bleeding",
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
      limitations: [],
    },
    katana: {
      id: "katana",
      revision: 1,
      name: "Katana",
      rulesText: "⚡ +1 dégât ; ⚡ Saignement 1",
      source: {
        chapter: "equipement",
        section: "lames",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 1,
      },
      price: 3000,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Katana",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "blades",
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
            id: "lightning-damage-bonus",
            rulesText: "⚡ +1 dégât ; ⚡ Saignement 1",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-bleeding",
            rulesText: "⚡ +1 dégât ; ⚡ Saignement 1",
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
                id: "apply-status-bleeding",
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
      limitations: [],
    },
    "thermal-blade": {
      id: "thermal-blade",
      revision: 1,
      name: "Lame thermique",
      rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ En feu 1",
      source: {
        chapter: "equipement",
        section: "lames",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 2,
      },
      price: 5000,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Lame thermique",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "blades",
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
        keywords: [],
        costs: [
          {
            type: "action-points",
            amount: 1,
          },
        ],
        abilities: [
          {
            id: "lightning-damage-bonus",
            rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ En feu 1",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-burning",
            rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ En feu 1",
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
                id: "apply-status-burning",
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
        rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ En feu 1",
      },
      limitations: [],
    },
    "monofilament-katana": {
      id: "monofilament-katana",
      revision: 1,
      name: "Katana monofilament",
      rulesText: "Perforant 2 ; ⚡ +1 dégât ; ⚡ Saignement 1",
      source: {
        chapter: "equipement",
        section: "lames",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 3,
      },
      price: 18000,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Katana monofilament",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "blades",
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
            id: "lightning-damage-bonus",
            rulesText: "Perforant 2 ; ⚡ +1 dégât ; ⚡ Saignement 1",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-bleeding",
            rulesText: "Perforant 2 ; ⚡ +1 dégât ; ⚡ Saignement 1",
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
                id: "apply-status-bleeding",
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
      limitations: [],
    },
    "stun-baton": {
      id: "stun-baton",
      revision: 1,
      name: "Matraque électrique",
      rulesText: "⚡ +1 dégât ; ⚡⚡ Sonné",
      source: {
        chapter: "equipement",
        section: "armes-contondantes",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 4,
      },
      price: 300,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Matraque électrique",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "impact",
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
            id: "lightning-damage-bonus",
            rulesText: "⚡ +1 dégât ; ⚡⚡ Sonné",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-stunned",
            rulesText: "⚡ +1 dégât ; ⚡⚡ Sonné",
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
                id: "apply-status-stunned",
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
      limitations: [],
    },
    "telescopic-baton": {
      id: "telescopic-baton",
      revision: 1,
      name: "Matraque télescopique",
      rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ À terre",
      source: {
        chapter: "equipement",
        section: "armes-contondantes",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 5,
      },
      price: 200,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Matraque télescopique",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "impact",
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
            id: "lightning-damage-bonus",
            rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ À terre",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-prone",
            rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ À terre",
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
                id: "apply-status-prone",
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
        rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ À terre",
      },
      limitations: [],
    },
    "combat-staff": {
      id: "combat-staff",
      revision: 1,
      name: "Bâton de combat",
      rulesText: "Deux mains ; Allonge ; ⚡ +1 dégât ; ⚡⚡ À terre",
      source: {
        chapter: "equipement",
        section: "armes-contondantes",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 6,
      },
      price: 2000,
      keywords: [],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Bâton de combat",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "impact",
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
            id: "lightning-damage-bonus",
            rulesText: "Deux mains ; Allonge ; ⚡ +1 dégât ; ⚡⚡ À terre",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-prone",
            rulesText: "Deux mains ; Allonge ; ⚡ +1 dégât ; ⚡⚡ À terre",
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
                id: "apply-status-prone",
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
      limitations: [],
    },
    "piston-hammer": {
      id: "piston-hammer",
      revision: 1,
      name: "Marteau à piston",
      rulesText:
        "Deux mains ; Lourde ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ À terre et repoussé de 2 cases",
      source: {
        chapter: "equipement",
        section: "armes-contondantes",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 7,
      },
      price: 20000,
      keywords: [],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Marteau à piston",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "impact",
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
            id: "lightning-damage-bonus",
            rulesText:
              "Deux mains ; Lourde ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ À terre et repoussé de 2 cases",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-prone-and-push",
            rulesText:
              "Deux mains ; Lourde ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ À terre et repoussé de 2 cases",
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
                id: "apply-status-prone",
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
                  type: "attack",
                },
                conditions: [],
                operation: {
                  type: "movement",
                  kind: "push",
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
      limitations: [],
    },
    "weighted-chain": {
      id: "weighted-chain",
      revision: 1,
      name: "Chaîne lestée",
      rulesText: "Allonge ; ⚡ +1 dégât ; ⚡⚡ Entravé",
      source: {
        chapter: "equipement",
        section: "fouets",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 8,
      },
      price: 400,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Chaîne lestée",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "whips",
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
            id: "lightning-damage-bonus",
            rulesText: "Allonge ; ⚡ +1 dégât ; ⚡⚡ Entravé",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-restrained",
            rulesText: "Allonge ; ⚡ +1 dégât ; ⚡⚡ Entravé",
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
                id: "apply-status-restrained",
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
      limitations: [],
    },
    "filament-whip": {
      id: "filament-whip",
      revision: 1,
      name: "Fouet à filament",
      rulesText: "Allonge ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Désarmement",
      source: {
        chapter: "equipement",
        section: "fouets",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 9,
      },
      price: 4000,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Fouet à filament",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "whips",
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
            id: "lightning-damage-bonus",
            rulesText:
              "Allonge ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Désarmement",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            rulesText:
              "Allonge ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Désarmement",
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
                  type: "event-target",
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
            id: "lightning-disarm",
            rulesText:
              "Allonge ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Désarmement",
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
                id: "disarm",
                target: {
                  type: "event-target",
                },
                duration: {
                  type: "attack",
                },
                conditions: [],
                operation: {
                  type: "adjudicate",
                  handlerId: "disarm",
                  instruction:
                    "Allonge ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Désarmement",
                  references: [],
                  parameters: {
                    save: {
                      type: "test",
                      value: {
                        id: "disarm-save",
                        subject: "target",
                        attributeIds: ["muscle", "finesse"],
                        attributeCombination: "sum",
                        difficulty: {
                          type: "reference",
                          source: {
                            type: "context",
                            key: "attack-successes",
                          },
                        },
                      },
                    },
                    dealsDamage: {
                      type: "boolean",
                      value: false,
                    },
                    until: {
                      type: "text",
                      value: "combat-end",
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
        rulesText: "Allonge ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Désarmement",
      },
      limitations: [],
    },
    "shock-whip": {
      id: "shock-whip",
      revision: 1,
      name: "Fouet électrique",
      rulesText: "Allonge ; ⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ Sonné",
      source: {
        chapter: "equipement",
        section: "fouets",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 10,
      },
      price: 3500,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Fouet électrique",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "whips",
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
            id: "lightning-damage-bonus",
            rulesText: "Allonge ; ⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ Sonné",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-slowed",
            rulesText: "Allonge ; ⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ Sonné",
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
                id: "apply-status-slowed",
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
            id: "lightning-apply-status-stunned",
            rulesText: "Allonge ; ⚡ +1 dégât ; ⚡ Ralenti ; ⚡⚡ Sonné",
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
                id: "apply-status-stunned",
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
      limitations: [],
    },
    "brass-knuckles": {
      id: "brass-knuckles",
      revision: 1,
      name: "Poing américain",
      rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Sonné",
      source: {
        chapter: "equipement",
        section: "mains-nues",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 11,
      },
      price: 100,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Poing américain",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "unarmed",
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
            id: "lightning-damage-bonus",
            rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Sonné",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-stunned",
            rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Sonné",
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
                id: "apply-status-stunned",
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
      limitations: [],
    },
    "shock-gloves": {
      id: "shock-gloves",
      revision: 1,
      name: "Gants à décharge",
      rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Court-circuité",
      source: {
        chapter: "equipement",
        section: "mains-nues",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-melee.webp",
        columns: 4,
        rows: 4,
        index: 12,
      },
      price: 2500,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Gants à décharge",
        pool: {
          type: "calculated",
          attributeIds: ["muscle", "finesse"],
          attributeCombination: "maximum",
          skillId: "melee",
          specializationId: "unarmed",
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
            id: "lightning-damage-bonus",
            rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Court-circuité",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-short-circuited",
            rulesText: "Dissimulable ; ⚡ +1 dégât ; ⚡⚡ Court-circuité",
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
                id: "apply-status-short-circuited",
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
      limitations: [],
    },
    "light-pistol": {
      id: "light-pistol",
      revision: 1,
      name: "Pistolet léger",
      rulesText: "Dissimulable ; ⚡ +1 dégât",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 0,
      },
      price: 400,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet léger",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
            id: "lightning-damage-bonus",
            rulesText: "Dissimulable ; ⚡ +1 dégât",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
      limitations: [],
    },
    "compact-smg": {
      id: "compact-smg",
      revision: 1,
      name: "Pistolet mitrailleur compact",
      rulesText: "Dissimulable ; Rafale",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 1,
      },
      price: 900,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet mitrailleur compact",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
        rulesText: "Dissimulable ; Rafale",
      },
      limitations: [],
    },
    "scrap-smg": {
      id: "scrap-smg",
      revision: 1,
      name: "Pistolet mitrailleur artisanal",
      rulesText: "Rafale",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 2,
      },
      price: 600,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet mitrailleur artisanal",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
      limitations: [],
    },
    "dart-pistol": {
      id: "dart-pistol",
      revision: 1,
      name: "Pistolet à fléchettes",
      rulesText: "Dissimulable ; Silencieuse ; ⚡⚡ Empoisonné",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 3,
      },
      price: 800,
      keywords: [
        {
          keywordId: "concealable",
        },
        {
          keywordId: "silent",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet à fléchettes",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
            id: "lightning-apply-status-poisoned",
            rulesText: "Dissimulable ; Silencieuse ; ⚡⚡ Empoisonné",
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
                id: "apply-status-poisoned",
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
        rulesText: "Dissimulable ; Silencieuse ; ⚡⚡ Empoisonné",
      },
      limitations: [],
    },
    "heavy-pistol": {
      id: "heavy-pistol",
      revision: 1,
      name: "Pistolet lourd",
      rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ À terre",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 4,
      },
      price: 2500,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet lourd",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
            id: "lightning-damage-bonus",
            rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ À terre",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-prone",
            rulesText: "Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ À terre",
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
                id: "apply-status-prone",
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
      limitations: [],
    },
    smg: {
      id: "smg",
      revision: 1,
      name: "Pistolet mitrailleur",
      rulesText: "Rafale ; ⚡ +1 dégât",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 5,
      },
      price: 3500,
      keywords: [],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet mitrailleur",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
            id: "lightning-damage-bonus",
            rulesText: "Rafale ; ⚡ +1 dégât",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
      limitations: [],
    },
    "burst-pistol": {
      id: "burst-pistol",
      revision: 1,
      name: "Pistolet à rafales",
      rulesText: "Dissimulable ; Rafale ; ⚡ +1 dégât",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 6,
      },
      price: 4500,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet à rafales",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
            id: "lightning-damage-bonus",
            rulesText: "Dissimulable ; Rafale ; ⚡ +1 dégât",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
        rulesText: "Dissimulable ; Rafale ; ⚡ +1 dégât",
      },
      limitations: [],
    },
    "suppressed-smg": {
      id: "suppressed-smg",
      revision: 1,
      name: "Pistolet mitrailleur silencieux",
      rulesText: "Silencieuse ; Rafale ; ⚡ +1 dégât",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 7,
      },
      price: 5000,
      keywords: [
        {
          keywordId: "silent",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet mitrailleur silencieux",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
            id: "lightning-damage-bonus",
            rulesText: "Silencieuse ; Rafale ; ⚡ +1 dégât",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
        rulesText: "Silencieuse ; Rafale ; ⚡ +1 dégât",
      },
      limitations: [],
    },
    "tactical-smg": {
      id: "tactical-smg",
      revision: 1,
      name: "Pistolet mitrailleur tactique",
      rulesText: "Silencieuse ; Rafale ; Tir automatique ; ⚡ +1 dégât",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 8,
      },
      price: 15000,
      keywords: [
        {
          keywordId: "silent",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet mitrailleur tactique",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
            id: "lightning-damage-bonus",
            rulesText: "Silencieuse ; Rafale ; Tir automatique ; ⚡ +1 dégât",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
        rulesText: "Silencieuse ; Rafale ; Tir automatique ; ⚡ +1 dégât",
      },
      limitations: [],
    },
    "smart-smg": {
      id: "smart-smg",
      revision: 1,
      name: "Pistolet mitrailleur intelligent",
      rulesText:
        "Dissimulable ; Perforant 1 ; Rafale ; ⚡ +1 dégât ; ⚡⚡ Marqué",
      source: {
        chapter: "equipement",
        section: "pistolets-et-pistolets-mitrailleurs",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-sidearms.webp",
        columns: 4,
        rows: 3,
        index: 9,
      },
      price: 22000,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Pistolet mitrailleur intelligent",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "pistols",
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
        ],
        costs: [
          {
            type: "action-points",
            amount: 1,
          },
        ],
        abilities: [
          {
            id: "lightning-damage-bonus",
            rulesText:
              "Dissimulable ; Perforant 1 ; Rafale ; ⚡ +1 dégât ; ⚡⚡ Marqué",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-marked",
            rulesText:
              "Dissimulable ; Perforant 1 ; Rafale ; ⚡ +1 dégât ; ⚡⚡ Marqué",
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
                id: "apply-status-marked",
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
          "Dissimulable ; Perforant 1 ; Rafale ; ⚡ +1 dégât ; ⚡⚡ Marqué",
      },
      limitations: [],
    },
    "hand-crossbow": {
      id: "hand-crossbow",
      revision: 1,
      name: "Arbalète de poing",
      rulesText: "Dissimulable ; Silencieuse ; ⚡ Saignement 1",
      source: {
        chapter: "equipement",
        section: "arbaletes",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 0,
      },
      price: 500,
      keywords: [
        {
          keywordId: "concealable",
        },
        {
          keywordId: "silent",
        },
      ],
      type: "weapon",
      hands: 1,
      attack: {
        id: "ordinary-attack",
        name: "Arbalète de poing",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "crossbows",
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
            id: "lightning-apply-status-bleeding",
            rulesText: "Dissimulable ; Silencieuse ; ⚡ Saignement 1",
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
                id: "apply-status-bleeding",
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
      limitations: [],
    },
    "tactical-xbow": {
      id: "tactical-xbow",
      revision: 1,
      name: "Arbalète tactique",
      rulesText:
        "Deux mains ; Silencieuse ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Saignement 1",
      source: {
        chapter: "equipement",
        section: "arbaletes",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 1,
      },
      price: 2000,
      keywords: [
        {
          keywordId: "silent",
        },
      ],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Arbalète tactique",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "crossbows",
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
            id: "lightning-damage-bonus",
            rulesText:
              "Deux mains ; Silencieuse ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Saignement 1",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            rulesText:
              "Deux mains ; Silencieuse ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Saignement 1",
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
                  type: "event-target",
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
            id: "lightning-apply-status-bleeding",
            rulesText:
              "Deux mains ; Silencieuse ; ⚡ +1 dégât ; ⚡ Perforant 1 ; ⚡⚡ Saignement 1",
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
                id: "apply-status-bleeding",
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
      limitations: [],
    },
    "rail-crossbow": {
      id: "rail-crossbow",
      revision: 1,
      name: "Arbalète à rail",
      rulesText:
        "Deux mains ; Lourde ; Silencieuse ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ Entravé",
      source: {
        chapter: "equipement",
        section: "arbaletes",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 2,
      },
      price: 15000,
      keywords: [
        {
          keywordId: "silent",
        },
      ],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Arbalète à rail",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "crossbows",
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
            id: "lightning-damage-bonus",
            rulesText:
              "Deux mains ; Lourde ; Silencieuse ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ Entravé",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-restrained",
            rulesText:
              "Deux mains ; Lourde ; Silencieuse ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ Entravé",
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
                id: "apply-status-restrained",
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
        rulesText:
          "Deux mains ; Lourde ; Silencieuse ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ Entravé",
      },
      limitations: [],
    },
    "surplus-carbine": {
      id: "surplus-carbine",
      revision: 1,
      name: "Carabine de surplus",
      rulesText: "Deux mains ; Rafale",
      source: {
        chapter: "equipement",
        section: "fusils-d-assaut",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 3,
      },
      price: 1400,
      keywords: [],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Carabine de surplus",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "assault-rifles",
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
        rulesText: "Deux mains ; Rafale",
      },
      limitations: [],
    },
    "assault-rifle": {
      id: "assault-rifle",
      revision: 1,
      name: "Fusil d’assaut",
      rulesText: "Deux mains ; Rafale ; Tir automatique ; ⚡ +1 dégât",
      source: {
        chapter: "equipement",
        section: "fusils-d-assaut",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 4,
      },
      price: 6000,
      keywords: [],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Fusil d’assaut",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "assault-rifles",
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
            id: "lightning-damage-bonus",
            rulesText: "Deux mains ; Rafale ; Tir automatique ; ⚡ +1 dégât",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
      limitations: [],
    },
    "battle-rifle": {
      id: "battle-rifle",
      revision: 1,
      name: "Fusil de combat",
      rulesText: "Deux mains ; Perforant 1 ; Rafale ; ⚡ +1 dégât",
      source: {
        chapter: "equipement",
        section: "fusils-d-assaut",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 5,
      },
      price: 7500,
      keywords: [],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Fusil de combat",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "assault-rifles",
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
        piercing: 1,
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
            id: "lightning-damage-bonus",
            rulesText: "Deux mains ; Perforant 1 ; Rafale ; ⚡ +1 dégât",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
        rulesText: "Deux mains ; Perforant 1 ; Rafale ; ⚡ +1 dégât",
      },
      limitations: [],
    },
    "military-rifle": {
      id: "military-rifle",
      revision: 1,
      name: "Fusil d’assaut militaire",
      rulesText:
        "Deux mains ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ Marqué",
      source: {
        chapter: "equipement",
        section: "fusils-d-assaut",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 6,
      },
      price: 30000,
      keywords: [],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Fusil d’assaut militaire",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "assault-rifles",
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
            id: "lightning-damage-bonus",
            rulesText:
              "Deux mains ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ Marqué",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-marked",
            rulesText:
              "Deux mains ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ Marqué",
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
                id: "apply-status-marked",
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
      limitations: [],
    },
    "light-machine-gun": {
      id: "light-machine-gun",
      revision: 1,
      name: "Mitrailleuse légère",
      rulesText:
        "Deux mains ; Encombrante ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ À terre",
      source: {
        chapter: "equipement",
        section: "fusils-d-assaut",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 7,
      },
      price: 35000,
      keywords: [
        {
          keywordId: "encumbering",
        },
      ],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Mitrailleuse légère",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "assault-rifles",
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
            id: "lightning-damage-bonus",
            rulesText:
              "Deux mains ; Encombrante ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ À terre",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-prone",
            rulesText:
              "Deux mains ; Encombrante ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ À terre",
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
                id: "apply-status-prone",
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
          "Deux mains ; Encombrante ; Perforant 1 ; Rafale ; Tir automatique ; ⚡ +1 dégât ; ⚡⚡ À terre",
      },
      limitations: [],
    },
    "hunting-rifle": {
      id: "hunting-rifle",
      revision: 1,
      name: "Carabine de chasse",
      rulesText: "Deux mains ; Perforant 1 ; ⚡ +1 dégât",
      source: {
        chapter: "equipement",
        section: "fusils-de-precision",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 8,
      },
      price: 1500,
      keywords: [],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Carabine de chasse",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "snipers",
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
            id: "lightning-damage-bonus",
            rulesText: "Deux mains ; Perforant 1 ; ⚡ +1 dégât",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
        rulesText: "Deux mains ; Perforant 1 ; ⚡ +1 dégât",
      },
      limitations: [],
    },
    "marksman-rifle": {
      id: "marksman-rifle",
      revision: 1,
      name: "Fusil de tireur d’appui",
      rulesText: "Deux mains ; Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ Marqué",
      source: {
        chapter: "equipement",
        section: "fusils-de-precision",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 9,
      },
      price: 8000,
      keywords: [],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Fusil de tireur d’appui",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "snipers",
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
            id: "lightning-damage-bonus",
            rulesText: "Deux mains ; Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ Marqué",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-marked",
            rulesText: "Deux mains ; Perforant 1 ; ⚡ +1 dégât ; ⚡⚡ Marqué",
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
                id: "apply-status-marked",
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
      limitations: [],
    },
    "sniper-rifle": {
      id: "sniper-rifle",
      revision: 1,
      name: "Fusil de précision",
      rulesText:
        "Deux mains ; Lourde ; Perforant 2 ; ne tire pas après un déplacement ce tour ; ⚡ +3 dégâts ; ⚡⚡ Saignement 1",
      source: {
        chapter: "equipement",
        section: "fusils-de-precision",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-longarms.webp",
        columns: 4,
        rows: 3,
        index: 10,
      },
      price: 25000,
      keywords: [],
      type: "weapon",
      hands: 2,
      attack: {
        id: "ordinary-attack",
        name: "Fusil de précision",
        pool: {
          type: "calculated",
          attributeIds: ["finesse"],
          attributeCombination: "sum",
          skillId: "ranged",
          specializationId: "snipers",
        },
        range: {
          type: "cells",
          distance: {
            type: "fixed",
            value: 40,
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
              value: 40,
            },
          },
        },
        dice: {
          type: "effects",
          count: 5,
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
            id: "lightning-damage-bonus",
            rulesText:
              "Deux mains ; Lourde ; Perforant 2 ; ne tire pas après un déplacement ce tour ; ⚡ +3 dégâts ; ⚡⚡ Saignement 1",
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
                id: "damage-bonus",
                target: {
                  type: "event-target",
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
            id: "lightning-apply-status-bleeding",
            rulesText:
              "Deux mains ; Lourde ; Perforant 2 ; ne tire pas après un déplacement ce tour ; ⚡ +3 dégâts ; ⚡⚡ Saignement 1",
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
                id: "apply-status-bleeding",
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
          "Deux mains ; Lourde ; Perforant 2 ; ne tire pas après un déplacement ce tour ; ⚡ +3 dégâts ; ⚡⚡ Saignement 1",
      },
      limitations: [
        {
          type: "fact",
          factId: "moved-this-turn",
          subject: "self",
          expected: false,
        },
      ],
    },
    "reinforced-jacket": {
      id: "reinforced-jacket",
      revision: 1,
      name: "Veste renforcée",
      rulesText: "Dissimulable",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 0,
      },
      price: 500,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "armor",
      armor: 1,
    },
    "stealth-suit": {
      id: "stealth-suit",
      revision: 1,
      name: "Combinaison furtive",
      rulesText: "+1 dé aux tests de Stealth",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-test-dice-stealth",
          rulesText: "+1 dé aux tests de Stealth",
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
              id: "test-dice-stealth",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "skill-modifier",
                skillId: "stealth",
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
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 1,
      },
      price: 1500,
      keywords: [],
      type: "armor",
      armor: 1,
    },
    "fireproof-suit": {
      id: "fireproof-suit",
      revision: 1,
      name: "Combinaison ignifugée",
      rulesText: "En feu baisse de 2 niveaux par tour au lieu de 1",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-status-decay-burning",
          rulesText: "En feu baisse de 2 niveaux par tour au lieu de 1",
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
              id: "status-decay-burning",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "status-decay.burning",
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
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 2,
      },
      price: 1000,
      keywords: [],
      type: "armor",
      armor: 1,
    },
    "courier-leathers": {
      id: "courier-leathers",
      revision: 1,
      name: "Cuir de coursier",
      rulesText: "Sprint : +2 points de déplacement",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-stat-modifier-movement",
          rulesText: "Sprint : +2 points de déplacement",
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
              id: "stat-modifier-movement",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "sprinting",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "modifier",
                statId: "movement",
                amount: {
                  type: "fixed",
                  value: 2,
                },
                mode: "add",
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
        "Le bonus de Sprint doit être précisé : par sprint ou par action de déplacement.",
      ],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 3,
      },
      price: 1200,
      keywords: [],
      type: "armor",
      armor: 1,
    },
    "ballistic-vest": {
      id: "ballistic-vest",
      revision: 1,
      name: "Gilet pare-balles",
      rulesText: "Visible",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 4,
      },
      price: 3000,
      keywords: [
        {
          keywordId: "visible",
        },
      ],
      type: "armor",
      armor: 2,
    },
    "armored-coat": {
      id: "armored-coat",
      revision: 1,
      name: "Manteau blindé",
      rulesText: "Dissimulable",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 5,
      },
      price: 5000,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "armor",
      armor: 2,
    },
    "chameleon-suit": {
      id: "chameleon-suit",
      revision: 1,
      name: "Combinaison caméléon",
      rulesText: "+2 dés aux tests de Stealth",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-test-dice-stealth",
          rulesText: "+2 dés aux tests de Stealth",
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
              id: "test-dice-stealth",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "skill-modifier",
                skillId: "stealth",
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
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 6,
      },
      price: 6000,
      keywords: [],
      type: "armor",
      armor: 1,
    },
    "shielded-vest": {
      id: "shielded-vest",
      revision: 1,
      name: "Gilet à blindage électromagnétique",
      rulesText: "Visible ; le porteur ne peut pas être Court-circuité",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-prevent-status-short-circuited",
          rulesText: "Visible ; le porteur ne peut pas être Court-circuité",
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
              id: "prevent-status-short-circuited",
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
      ],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 7,
      },
      price: 7000,
      keywords: [
        {
          keywordId: "visible",
        },
      ],
      type: "armor",
      armor: 2,
    },
    "tactical-armor": {
      id: "tactical-armor",
      revision: 1,
      name: "Armure tactique",
      rulesText: "Encombrante ; Muscle 3 requis",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [
        {
          type: "attribute",
          attributeId: "muscle",
          minimum: 3,
        },
      ],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 8,
      },
      price: 20000,
      keywords: [
        {
          keywordId: "encumbering",
        },
      ],
      type: "armor",
      armor: 3,
    },
    "phantom-armor": {
      id: "phantom-armor",
      revision: 1,
      name: "Armure fantôme",
      rulesText:
        "+1 dé aux tests de Stealth ; réduit de 1 le Perforant des attaques subies",
      source: {
        chapter: "equipement",
        section: "armures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-test-dice-stealth-and-stat-modifier-incoming-piercing",
          rulesText:
            "+1 dé aux tests de Stealth ; réduit de 1 le Perforant des attaques subies",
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
              id: "test-dice-stealth",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "skill-modifier",
                skillId: "stealth",
                amount: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
            {
              id: "stat-modifier-incoming-piercing",
              target: {
                type: "self",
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
                  value: -1,
                },
                mode: "add",
                scope: "incoming-attack",
              },
              onExpire: [],
              endsOn: [],
              trigger: {
                eventId: "attack-targeted",
                subject: "self",
                conditions: [],
              },
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 9,
      },
      price: 35000,
      keywords: [],
      type: "armor",
      armor: 2,
    },
    "light-shield": {
      id: "light-shield",
      revision: 1,
      name: "Bouclier léger",
      rulesText: "Parade contre le corps à corps",
      source: {
        chapter: "equipement",
        section: "boucliers",
      },
      references: [],
      requirements: [],
      abilities: [],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 10,
      },
      price: 400,
      keywords: [],
      type: "shield",
      parries: "melee",
    },
    "riot-shield": {
      id: "riot-shield",
      revision: 1,
      name: "Bouclier anti-émeute",
      rulesText:
        "Parade contre toute attaque ; si l’attaque parée rate, l’attaquant au contact est repoussé d’1 case",
      source: {
        chapter: "equipement",
        section: "boucliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-push",
          rulesText:
            "Parade contre toute attaque ; si l’attaque parée rate, l’attaquant au contact est repoussé d’1 case",
          activation: {
            type: "triggered",
            eventId: "parried-attack-missed",
            choice: "automatic",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "event-source",
          },
          limits: [],
          effects: [
            {
              id: "push",
              target: {
                type: "event-source",
              },
              duration: {
                type: "immediate",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "attacker-adjacent",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "movement",
                kind: "push",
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
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 11,
      },
      price: 3000,
      keywords: [],
      type: "shield",
      parries: "all-attacks",
    },
    "ballistic-shield": {
      id: "ballistic-shield",
      revision: 1,
      name: "Bouclier balistique",
      rulesText:
        "Parade contre toute attaque ; compte comme un couvert à distance ; Encombrante",
      source: {
        chapter: "equipement",
        section: "boucliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-ranged-cover",
          rulesText:
            "Parade contre toute attaque ; compte comme un couvert à distance ; Encombrante",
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
              id: "ranged-cover",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "ranged-cover",
                instruction:
                  "Parade contre toute attaque ; compte comme un couvert à distance ; Encombrante",
                references: [],
                parameters: {},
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
      illustration: {
        type: "atlas",
        file: "equipment-armor-shields.webp",
        columns: 4,
        rows: 4,
        index: 12,
      },
      price: 12000,
      keywords: [
        {
          keywordId: "encumbering",
        },
      ],
      type: "shield",
      parries: "all-attacks",
    },
    "grounding-ring": {
      id: "grounding-ring",
      revision: 1,
      name: "Anneau de mise à la terre",
      rulesText:
        "Une fois par combat, 1 action : retire Court-circuité du porteur",
      source: {
        chapter: "equipement",
        section: "anneaux",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-remove-status-short-circuited",
          rulesText:
            "Une fois par combat, 1 action : retire Court-circuité du porteur",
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
            type: "self",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "remove-status-short-circuited",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "remove-status",
                statusId: "short-circuited",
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
      illustration: {
        type: "atlas",
        file: "equipment-rings.webp",
        columns: 3,
        rows: 3,
        index: 0,
      },
      price: 600,
      keywords: [],
      type: "accessory",
      slotId: "ring",
    },
    "pulse-ring": {
      id: "pulse-ring",
      revision: 1,
      name: "Anneau cardiaque",
      rulesText:
        "Quand le porteur Souffle : retire aussi 1 niveau de Saignement",
      source: {
        chapter: "equipement",
        section: "anneaux",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-remove-status-bleeding",
          rulesText:
            "Quand le porteur Souffle : retire aussi 1 niveau de Saignement",
          activation: {
            type: "triggered",
            eventId: "breathe",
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
              id: "remove-status-bleeding",
              target: {
                type: "self",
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
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-rings.webp",
        columns: 3,
        rows: 3,
        index: 1,
      },
      price: 400,
      keywords: [],
      type: "accessory",
      slotId: "ring",
    },
    "ember-signet": {
      id: "ember-signet",
      revision: 1,
      name: "Chevalière de braise",
      rulesText:
        "Une fois par combat, Déclenchée : une attaque au corps à corps qui inflige des dégâts applique aussi En feu 1",
      source: {
        chapter: "equipement",
        section: "anneaux",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-apply-status-burning",
          rulesText:
            "Une fois par combat, Déclenchée : une attaque au corps à corps qui inflige des dégâts applique aussi En feu 1",
          activation: {
            type: "triggered",
            eventId: "damaging-melee-hit",
            choice: "optional",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "event-target",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "apply-status-burning",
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
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-rings.webp",
        columns: 3,
        rows: 3,
        index: 2,
      },
      price: 800,
      keywords: [],
      type: "accessory",
      slotId: "ring",
    },
    "focus-ring": {
      id: "focus-ring",
      revision: 1,
      name: "Anneau de focalisation",
      rulesText:
        "Une fois par tour : le porteur ignore la fatigue d’un 1 obtenu sur un dé de pouvoir",
      source: {
        chapter: "equipement",
        section: "anneaux",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-ignore-power-die-fatigue",
          rulesText:
            "Une fois par tour : le porteur ignore la fatigue d’un 1 obtenu sur un dé de pouvoir",
          activation: {
            type: "triggered",
            eventId: "power-die-one",
            choice: "unspecified",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "turn-start",
            },
          ],
          effects: [
            {
              id: "ignore-power-die-fatigue",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "ignore-power-die-fatigue",
                instruction:
                  "Une fois par tour : le porteur ignore la fatigue d’un 1 obtenu sur un dé de pouvoir",
                references: [],
                parameters: {
                  face: {
                    type: "number",
                    value: 1,
                  },
                  dice: {
                    type: "number",
                    value: 1,
                  },
                },
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: ["Choix d’activation à confirmer"],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-rings.webp",
        columns: 3,
        rows: 3,
        index: 3,
      },
      price: 4000,
      keywords: [],
      type: "accessory",
      slotId: "ring",
    },
    "smartlink-ring": {
      id: "smartlink-ring",
      revision: 1,
      name: "Anneau de visée liée",
      rulesText:
        "Une attaque qui bénéficie de l’action Visée gagne +1 dé d’effet",
      source: {
        chapter: "equipement",
        section: "anneaux",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-stat-modifier-effect-dice",
          rulesText:
            "Une attaque qui bénéficie de l’action Visée gagne +1 dé d’effet",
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
              id: "stat-modifier-effect-dice",
              target: {
                type: "self",
              },
              duration: {
                type: "attack",
              },
              conditions: [],
              operation: {
                type: "modifier",
                statId: "effect-dice",
                amount: {
                  type: "fixed",
                  value: 1,
                },
                mode: "add",
                scope: "outgoing-attack",
              },
              onExpire: [],
              endsOn: [],
              trigger: {
                eventId: "aimed-attack",
                subject: "self",
                conditions: [],
              },
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-rings.webp",
        columns: 3,
        rows: 3,
        index: 4,
      },
      price: 5000,
      keywords: [],
      type: "accessory",
      slotId: "ring",
    },
    "sting-ring": {
      id: "sting-ring",
      revision: 1,
      name: "Bague à aiguillon",
      rulesText:
        "Dissimulable ; une fois par combat, Déclenchée : une attaque à mains nues qui inflige des dégâts applique aussi Empoisonné",
      source: {
        chapter: "equipement",
        section: "anneaux",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-apply-status-poisoned",
          rulesText:
            "Dissimulable ; une fois par combat, Déclenchée : une attaque à mains nues qui inflige des dégâts applique aussi Empoisonné",
          activation: {
            type: "triggered",
            eventId: "damaging-unarmed-hit",
            choice: "optional",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "event-target",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "apply-status-poisoned",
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
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-rings.webp",
        columns: 3,
        rows: 3,
        index: 5,
      },
      price: 3000,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "accessory",
      slotId: "ring",
    },
    "oath-rings": {
      id: "oath-rings",
      revision: 1,
      name: "Anneaux du serment",
      rulesText:
        "Vendus par paire, portés par deux personnages ; 1 action, 2 fatigue : le porteur échange sa place avec celui de l’autre anneau, en ligne de vue à 10 cases ou moins ; aucun des deux ne provoque d’attaque d’opportunité",
      source: {
        chapter: "equipement",
        section: "anneaux",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-swap-positions",
          rulesText:
            "Vendus par paire, portés par deux personnages ; 1 action, 2 fatigue : le porteur échange sa place avec celui de l’autre anneau, en ligne de vue à 10 cases ou moins ; aucun des deux ne provoque d’attaque d’opportunité",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "forbidden",
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "swap-positions",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "swap-bound-instances",
                instruction:
                  "Vendus par paire, portés par deux personnages ; 1 action, 2 fatigue : le porteur échange sa place avec celui de l’autre anneau, en ligne de vue à 10 cases ou moins ; aucun des deux ne provoque d’attaque d’opportunité",
                references: [],
                parameters: {
                  binding: {
                    type: "text",
                    value: "paired-ring",
                  },
                  rangeCells: {
                    type: "number",
                    value: 10,
                  },
                  lineOfSight: {
                    type: "boolean",
                    value: true,
                  },
                  preventsOpportunityAttacks: {
                    type: "boolean",
                    value: true,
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
      state: [
        {
          type: "instance-binding",
          id: "paired-ring",
          purpose: "other-ring-in-same-pair",
        },
      ],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-rings.webp",
        columns: 3,
        rows: 3,
        index: 6,
      },
      price: 30000,
      keywords: [],
      purchaseQuantity: 2,
      type: "accessory",
      slotId: "ring",
    },
    "phase-ring": {
      id: "phase-ring",
      revision: 1,
      name: "Anneau de déphasage",
      rulesText:
        "1 action, 3 fatigue : le porteur traverse un mur, une porte ou un obstacle d’1 case d’épaisseur au plus et ressort sur la case libre opposée",
      source: {
        chapter: "equipement",
        section: "anneaux",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-cross-obstacle",
          rulesText:
            "1 action, 3 fatigue : le porteur traverse un mur, une porte ou un obstacle d’1 case d’épaisseur au plus et ressort sur la case libre opposée",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 3,
              },
              overflow: "forbidden",
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "cross-obstacle",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "cross-obstacle",
                instruction:
                  "1 action, 3 fatigue : le porteur traverse un mur, une porte ou un obstacle d’1 case d’épaisseur au plus et ressort sur la case libre opposée",
                references: [],
                parameters: {
                  maxThicknessCells: {
                    type: "number",
                    value: 1,
                  },
                  destinationMustBeFree: {
                    type: "boolean",
                    value: true,
                  },
                  exit: {
                    type: "text",
                    value: "opposite-side",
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
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-rings.webp",
        columns: 3,
        rows: 3,
        index: 7,
      },
      price: 25000,
      keywords: [],
      type: "accessory",
      slotId: "ring",
    },
    "mirror-signet": {
      id: "mirror-signet",
      revision: 1,
      name: "Chevalière miroir",
      rulesText:
        "Une fois par combat, Réaction : quand un sort ne vise que le porteur, son lanceur en devient la cible à sa place",
      source: {
        chapter: "equipement",
        section: "anneaux",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-reflect-spell",
          rulesText:
            "Une fois par combat, Réaction : quand un sort ne vise que le porteur, son lanceur en devient la cible à sa place",
          activation: {
            type: "reaction",
            eventId: "spell-targeted",
          },
          costs: [
            {
              type: "reaction-points",
              amount: 1,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "reflect-spell",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "spell-only-targets-wearer",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "adjudicate",
                handlerId: "reflect-spell",
                instruction:
                  "Une fois par combat, Réaction : quand un sort ne vise que le porteur, son lanceur en devient la cible à sa place",
                references: [],
                parameters: {
                  requiresOnlyWearerTarget: {
                    type: "boolean",
                    value: true,
                  },
                  newTarget: {
                    type: "text",
                    value: "caster",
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
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-rings.webp",
        columns: 3,
        rows: 3,
        index: 8,
      },
      price: 40000,
      keywords: [],
      type: "accessory",
      slotId: "ring",
    },
    "translator-choker": {
      id: "translator-choker",
      revision: 1,
      name: "Tour de cou traducteur",
      rulesText:
        "Traduit à la voix les langues courantes, dans les deux sens ; ne traduit pas l’écrit",
      source: {
        chapter: "equipement",
        section: "colliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-translate-speech",
          rulesText:
            "Traduit à la voix les langues courantes, dans les deux sens ; ne traduit pas l’écrit",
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
              id: "translate-speech",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "translate-speech",
                instruction:
                  "Traduit à la voix les langues courantes, dans les deux sens ; ne traduit pas l’écrit",
                references: [],
                parameters: {
                  languages: {
                    type: "text",
                    value: "common",
                  },
                  bidirectional: {
                    type: "boolean",
                    value: true,
                  },
                  translatesWriting: {
                    type: "boolean",
                    value: false,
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
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-necklaces.webp",
        columns: 3,
        rows: 3,
        index: 0,
      },
      price: 800,
      keywords: [],
      type: "accessory",
      slotId: "necklace",
    },
    "throat-mic": {
      id: "throat-mic",
      revision: 1,
      name: "Laryngophone",
      rulesText:
        "Dissimulable ; le porteur parle sans bruit aux alliés équipés d’un laryngophone, dans la même scène",
      source: {
        chapter: "equipement",
        section: "colliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-silent-communication",
          rulesText:
            "Dissimulable ; le porteur parle sans bruit aux alliés équipés d’un laryngophone, dans la même scène",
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
              id: "silent-communication",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "silent-communication",
                instruction:
                  "Dissimulable ; le porteur parle sans bruit aux alliés équipés d’un laryngophone, dans la même scène",
                references: [],
                parameters: {
                  matchingItemId: {
                    type: "text",
                    value: "throat-mic",
                  },
                  sameScene: {
                    type: "boolean",
                    value: true,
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
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-necklaces.webp",
        columns: 3,
        rows: 3,
        index: 1,
      },
      price: 300,
      keywords: [
        {
          keywordId: "concealable",
        },
      ],
      type: "accessory",
      slotId: "necklace",
    },
    "ward-pendant": {
      id: "ward-pendant",
      revision: 1,
      name: "Pendentif de garde",
      rulesText:
        "Une fois par combat, Réaction : quand le porteur est visé par un sort, l’attaque subit −1 en précision",
      source: {
        chapter: "equipement",
        section: "colliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-stat-modifier-incoming-precision",
          rulesText:
            "Une fois par combat, Réaction : quand le porteur est visé par un sort, l’attaque subit −1 en précision",
          activation: {
            type: "reaction",
            eventId: "spell-targeted",
          },
          costs: [
            {
              type: "reaction-points",
              amount: 1,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "stat-modifier-incoming-precision",
              target: {
                type: "self",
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
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-necklaces.webp",
        columns: 3,
        rows: 3,
        index: 2,
      },
      price: 1000,
      keywords: [],
      type: "accessory",
      slotId: "necklace",
    },
    "adrenal-collar": {
      id: "adrenal-collar",
      revision: 1,
      name: "Collier à adrénaline",
      rulesText:
        "Une fois par combat, au début de son tour : le porteur ignore ses malus de blessure jusqu’à la fin de ce tour",
      source: {
        chapter: "equipement",
        section: "colliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-ignore-wound-penalties",
          rulesText:
            "Une fois par combat, au début de son tour : le porteur ignore ses malus de blessure jusqu’à la fin de ce tour",
          activation: {
            type: "timing",
            eventId: "turn-start",
            choice: "unspecified",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "ignore-wound-penalties",
              target: {
                type: "self",
              },
              duration: {
                type: "until",
                eventId: "turn-end",
                subject: "self",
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
          unresolved: ["Choix d’activation à confirmer"],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-necklaces.webp",
        columns: 3,
        rows: 3,
        index: 3,
      },
      price: 5000,
      keywords: [],
      type: "accessory",
      slotId: "necklace",
    },
    "voice-modulator": {
      id: "voice-modulator",
      revision: 1,
      name: "Modulateur vocal",
      rulesText:
        "Imite toute voix dont le porteur possède un enregistrement ; reconnaître l’imitation demande un test de Perception difficile (3 réussites)",
      source: {
        chapter: "equipement",
        section: "colliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-imitate-voice",
          rulesText:
            "Imite toute voix dont le porteur possède un enregistrement ; reconnaître l’imitation demande un test de Perception difficile (3 réussites)",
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
              id: "imitate-voice",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "imitate-voice",
                instruction:
                  "Imite toute voix dont le porteur possède un enregistrement ; reconnaître l’imitation demande un test de Perception difficile (3 réussites)",
                references: [],
                parameters: {
                  requiresRecording: {
                    type: "boolean",
                    value: true,
                  },
                  recognition: {
                    type: "test",
                    value: {
                      id: "imitate-voice-recognition",
                      subject: "target",
                      attributeIds: [],
                      attributeCombination: "sum",
                      skillId: "perception",
                      difficulty: {
                        type: "fixed",
                        value: 3,
                      },
                    },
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
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-necklaces.webp",
        columns: 3,
        rows: 3,
        index: 4,
      },
      price: 3000,
      keywords: [],
      type: "accessory",
      slotId: "necklace",
    },
    "binding-amulet": {
      id: "binding-amulet",
      revision: 1,
      name: "Amulette de lien",
      rulesText: "Les invocations du porteur durent 1 tour de plus",
      source: {
        chapter: "equipement",
        section: "colliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-stat-modifier-summon-duration-turns",
          rulesText: "Les invocations du porteur durent 1 tour de plus",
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
              id: "stat-modifier-summon-duration-turns",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "summon-duration-turns",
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
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-necklaces.webp",
        columns: 3,
        rows: 3,
        index: 5,
      },
      price: 6000,
      keywords: [],
      type: "accessory",
      slotId: "necklace",
    },
    "dead-voices-torc": {
      id: "dead-voices-torc",
      revision: 1,
      name: "Torque des voix mortes",
      rulesText:
        "Une fois par scène : en touchant le corps d’un mort, le porteur pose trois questions à son esprit, qui répond par oui ou par non selon ce qu’il savait de son vivant, sans pouvoir mentir",
      source: {
        chapter: "equipement",
        section: "colliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-question-dead",
          rulesText:
            "Une fois par scène : en touchant le corps d’un mort, le porteur pose trois questions à son esprit, qui répond par oui ou par non selon ce qu’il savait de son vivant, sans pouvoir mentir",
          activation: {
            type: "unspecified",
            reason:
              "Le coût en actions ou le type d’utilisation n’est pas précisé par le texte source.",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "scene-end",
            },
          ],
          effects: [
            {
              id: "question-dead",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "question-dead",
                instruction:
                  "Une fois par scène : en touchant le corps d’un mort, le porteur pose trois questions à son esprit, qui répond par oui ou par non selon ce qu’il savait de son vivant, sans pouvoir mentir",
                references: [],
                parameters: {
                  questions: {
                    type: "number",
                    value: 3,
                  },
                  answers: {
                    type: "text",
                    value: "yes-no",
                  },
                  requiresContact: {
                    type: "boolean",
                    value: true,
                  },
                  truthful: {
                    type: "boolean",
                    value: true,
                  },
                  knowledge: {
                    type: "text",
                    value: "during-life",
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
      state: [],
      unresolved: [
        "Le coût en actions ou le type d’utilisation n’est pas précisé par le texte source.",
      ],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-necklaces.webp",
        columns: 3,
        rows: 3,
        index: 6,
      },
      price: 30000,
      keywords: [],
      type: "accessory",
      slotId: "necklace",
    },
    "null-collar": {
      id: "null-collar",
      revision: 1,
      name: "Collier du silence astral",
      rulesText:
        "1 action, 2 fatigue : jusqu’au début du prochain tour du porteur, aucun sort ne peut être lancé depuis la zone 3×3 centrée sur lui ni la prendre pour cible, les siens compris ; les invocations n’y entrent pas",
      source: {
        chapter: "equipement",
        section: "colliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-anti-magic-zone",
          rulesText:
            "1 action, 2 fatigue : jusqu’au début du prochain tour du porteur, aucun sort ne peut être lancé depuis la zone 3×3 centrée sur lui ni la prendre pour cible, les siens compris ; les invocations n’y entrent pas",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "forbidden",
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "anti-magic-zone",
              target: {
                type: "self",
              },
              duration: {
                type: "until",
                eventId: "next-turn-start",
                subject: "self",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "anti-magic-zone",
                instruction:
                  "1 action, 2 fatigue : jusqu’au début du prochain tour du porteur, aucun sort ne peut être lancé depuis la zone 3×3 centrée sur lui ni la prendre pour cible, les siens compris ; les invocations n’y entrent pas",
                references: [],
                parameters: {
                  width: {
                    type: "number",
                    value: 3,
                  },
                  height: {
                    type: "number",
                    value: 3,
                  },
                  centeredOnWearer: {
                    type: "boolean",
                    value: true,
                  },
                  blocksCastingFrom: {
                    type: "boolean",
                    value: true,
                  },
                  blocksSpellTargets: {
                    type: "boolean",
                    value: true,
                  },
                  includesWearerSpells: {
                    type: "boolean",
                    value: true,
                  },
                  blocksSummonEntry: {
                    type: "boolean",
                    value: true,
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
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-necklaces.webp",
        columns: 3,
        rows: 3,
        index: 7,
      },
      price: 35000,
      keywords: [],
      type: "accessory",
      slotId: "necklace",
    },
    "borrowed-face-collar": {
      id: "borrowed-face-collar",
      revision: 1,
      name: "Collier à visage d’emprunt",
      rulesText:
        "1 action : scanne une personne à 2 cases ou moins ; le porteur prend ensuite son apparence et sa voix pour une scène ; le démasquer demande un test de Perception très difficile (4 réussites) ; l’illusion tombe s’il attaque, subit des dégâts ou devient Court-circuité",
      source: {
        chapter: "equipement",
        section: "colliers",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-copy-appearance",
          rulesText:
            "1 action : scanne une personne à 2 cases ou moins ; le porteur prend ensuite son apparence et sa voix pour une scène ; le démasquer demande un test de Perception très difficile (4 réussites) ; l’illusion tombe s’il attaque, subit des dégâts ou devient Court-circuité",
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
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "copy-appearance",
              target: {
                type: "self",
              },
              duration: {
                type: "until",
                eventId: "scene-end",
                subject: "self",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "copy-appearance",
                instruction:
                  "1 action : scanne une personne à 2 cases ou moins ; le porteur prend ensuite son apparence et sa voix pour une scène ; le démasquer demande un test de Perception très difficile (4 réussites) ; l’illusion tombe s’il attaque, subit des dégâts ou devient Court-circuité",
                references: [],
                parameters: {
                  scanRangeCells: {
                    type: "number",
                    value: 2,
                  },
                  copiesVoice: {
                    type: "boolean",
                    value: true,
                  },
                  recognition: {
                    type: "test",
                    value: {
                      id: "copy-appearance-recognition",
                      subject: "target",
                      attributeIds: [],
                      attributeCombination: "sum",
                      skillId: "perception",
                      difficulty: {
                        type: "fixed",
                        value: 4,
                      },
                    },
                  },
                },
              },
              onExpire: [],
              endsOn: [
                {
                  eventId: "wearer-attacks",
                  subject: "self",
                },
                {
                  eventId: "wearer-takes-damage",
                  subject: "self",
                },
                {
                  eventId: "wearer-short-circuited",
                  subject: "self",
                },
              ],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-necklaces.webp",
        columns: 3,
        rows: 3,
        index: 8,
      },
      price: 20000,
      keywords: [],
      type: "accessory",
      slotId: "necklace",
    },
    "filter-mask": {
      id: "filter-mask",
      revision: 1,
      name: "Masque filtrant",
      rulesText: "Le porteur ignore les gaz et les fumées inhalés",
      source: {
        chapter: "equipement",
        section: "casques",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-ignore-inhaled-hazards",
          rulesText: "Le porteur ignore les gaz et les fumées inhalés",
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
              id: "ignore-inhaled-hazards",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "ignore-inhaled-hazards",
                instruction: "Le porteur ignore les gaz et les fumées inhalés",
                references: [],
                parameters: {
                  hazards: {
                    type: "texts",
                    values: ["gas", "smoke"],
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
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-headgear.webp",
        columns: 3,
        rows: 3,
        index: 0,
      },
      price: 500,
      keywords: [],
      type: "accessory",
      slotId: "helmet",
    },
    "low-light-visor": {
      id: "low-light-visor",
      revision: 1,
      name: "Visière à amplification",
      rulesText: "Vision nocturne",
      source: {
        chapter: "equipement",
        section: "casques",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-vision",
          rulesText: "Vision nocturne",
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
              id: "vision",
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
      ],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-headgear.webp",
        columns: 3,
        rows: 3,
        index: 1,
      },
      price: 900,
      keywords: [],
      type: "accessory",
      slotId: "helmet",
    },
    "flare-goggles": {
      id: "flare-goggles",
      revision: 1,
      name: "Lunettes anti-éblouissement",
      rulesText:
        "Une fois par combat, au début de son tour : retire Aveuglé du porteur",
      source: {
        chapter: "equipement",
        section: "casques",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-remove-status-blinded",
          rulesText:
            "Une fois par combat, au début de son tour : retire Aveuglé du porteur",
          activation: {
            type: "timing",
            eventId: "turn-start",
            choice: "unspecified",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "remove-status-blinded",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "remove-status",
                statusId: "blinded",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: ["Choix d’activation à confirmer"],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-headgear.webp",
        columns: 3,
        rows: 3,
        index: 2,
      },
      price: 700,
      keywords: [],
      type: "accessory",
      slotId: "helmet",
    },
    "thermal-visor": {
      id: "thermal-visor",
      revision: 1,
      name: "Visière thermique",
      rulesText:
        "Vision thermique ; +1 dé aux tests de Perception pour repérer un être vivant Caché",
      source: {
        chapter: "equipement",
        section: "casques",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-vision-and-test-dice-perception",
          rulesText:
            "Vision thermique ; +1 dé aux tests de Perception pour repérer un être vivant Caché",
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
              id: "vision",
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
            {
              id: "test-dice-perception",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "test-context.detect-hidden-living",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "skill-modifier",
                skillId: "perception",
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
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-headgear.webp",
        columns: 3,
        rows: 3,
        index: 3,
      },
      price: 4000,
      keywords: [],
      type: "accessory",
      slotId: "helmet",
    },
    "tactical-hud": {
      id: "tactical-hud",
      revision: 1,
      name: "Casque à affichage tactique",
      rulesText: "+2 à l’Initiative",
      source: {
        chapter: "equipement",
        section: "casques",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-stat-modifier-initiative",
          rulesText: "+2 à l’Initiative",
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
              id: "stat-modifier-initiative",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modifier",
                statId: "initiative",
                amount: {
                  type: "fixed",
                  value: 2,
                },
                mode: "add",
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
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-headgear.webp",
        columns: 3,
        rows: 3,
        index: 4,
      },
      price: 6000,
      keywords: [],
      type: "accessory",
      slotId: "helmet",
    },
    "serenity-circlet": {
      id: "serenity-circlet",
      revision: 1,
      name: "Diadème de sérénité",
      rulesText:
        "Une fois par combat, Réaction : quand le porteur devient Effrayé, annule l’état",
      source: {
        chapter: "equipement",
        section: "casques",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-prevent-status-frightened",
          rulesText:
            "Une fois par combat, Réaction : quand le porteur devient Effrayé, annule l’état",
          activation: {
            type: "reaction",
            eventId: "frightened-applied",
          },
          costs: [
            {
              type: "reaction-points",
              amount: 1,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "prevent-status-frightened",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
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
      ],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-headgear.webp",
        columns: 3,
        rows: 3,
        index: 5,
      },
      price: 5000,
      keywords: [],
      type: "accessory",
      slotId: "helmet",
    },
    "command-helm": {
      id: "command-helm",
      revision: 1,
      name: "Casque de commandement",
      rulesText:
        "Une fois par tour, 1 action, 2 fatigue : un allié en ligne de vue effectue immédiatement un déplacement ou une attaque ordinaire, sans dépenser ses propres points d’action",
      source: {
        chapter: "equipement",
        section: "casques",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-grant-ally-action",
          rulesText:
            "Une fois par tour, 1 action, 2 fatigue : un allié en ligne de vue effectue immédiatement un déplacement ou une attaque ordinaire, sans dépenser ses propres points d’action",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "forbidden",
            },
          ],
          activationConditions: [],
          targeting: {
            type: "selected",
            relation: "ally",
            count: 1,
            range: {
              type: "unspecified",
              reason: "Portée non précisée",
            },
            allowSelf: false,
            lineOfSight: true,
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "turn-start",
            },
          ],
          effects: [
            {
              id: "grant-ally-action",
              target: {
                type: "selected",
                relation: "ally",
                count: 1,
                range: {
                  type: "unspecified",
                  reason: "Portée non précisée",
                },
                allowSelf: false,
                lineOfSight: true,
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "grant-action",
                actionIds: ["move", "ordinary-attack"],
                immediate: true,
                spendsTargetActions: false,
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
      illustration: {
        type: "atlas",
        file: "equipment-headgear.webp",
        columns: 3,
        rows: 3,
        index: 6,
      },
      price: 30000,
      keywords: [],
      type: "accessory",
      slotId: "helmet",
    },
    "familiar-eye-mask": {
      id: "familiar-eye-mask",
      revision: 1,
      name: "Masque de l’œil familier",
      rulesText:
        "Tant qu’une de ses invocations est présente, le porteur peut payer 1 fatigue de plus pour lancer un sort à travers elle : la ligne de vue et la portée se mesurent depuis l’invocation",
      source: {
        chapter: "equipement",
        section: "casques",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-cast-through-summon",
          rulesText:
            "Tant qu’une de ses invocations est présente, le porteur peut payer 1 fatigue de plus pour lancer un sort à travers elle : la ligne de vue et la portée se mesurent depuis l’invocation",
          activation: {
            type: "triggered",
            eventId: "cast-spell",
            choice: "optional",
          },
          costs: [
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 1,
              },
              overflow: "health",
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "cast-through-summon",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "summon-present",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "adjudicate",
                handlerId: "cast-through-summon",
                instruction:
                  "Tant qu’une de ses invocations est présente, le porteur peut payer 1 fatigue de plus pour lancer un sort à travers elle : la ligne de vue et la portée se mesurent depuis l’invocation",
                references: [],
                parameters: {
                  extraFatigue: {
                    type: "number",
                    value: 1,
                  },
                  requiresPresentSummon: {
                    type: "boolean",
                    value: true,
                  },
                  rangeOrigin: {
                    type: "text",
                    value: "summon",
                  },
                  sightOrigin: {
                    type: "text",
                    value: "summon",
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
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-headgear.webp",
        columns: 3,
        rows: 3,
        index: 7,
      },
      price: 28000,
      keywords: [],
      type: "accessory",
      slotId: "helmet",
    },
    "ghost-jack-helm": {
      id: "ghost-jack-helm",
      revision: 1,
      name: "Casque de connexion fantôme",
      rulesText:
        "Avec un module de hacking à distance, le porteur se connecte à un réseau sans point de réseau, à travers tout appareil électronique relié à ce réseau, en ligne de vue à 6 cases ou moins",
      source: {
        chapter: "equipement",
        section: "casques",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-remote-network-access",
          rulesText:
            "Avec un module de hacking à distance, le porteur se connecte à un réseau sans point de réseau, à travers tout appareil électronique relié à ce réseau, en ligne de vue à 6 cases ou moins",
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
              id: "remote-network-access",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "remote-network-access",
                instruction:
                  "Avec un module de hacking à distance, le porteur se connecte à un réseau sans point de réseau, à travers tout appareil électronique relié à ce réseau, en ligne de vue à 6 cases ou moins",
                references: [],
                parameters: {
                  rangeCells: {
                    type: "number",
                    value: 6,
                  },
                  lineOfSight: {
                    type: "boolean",
                    value: true,
                  },
                  requiresRemoteModule: {
                    type: "boolean",
                    value: true,
                  },
                  requiresNetworkPoint: {
                    type: "boolean",
                    value: false,
                  },
                  through: {
                    type: "text",
                    value: "connected-electronic-device",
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
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-headgear.webp",
        columns: 3,
        rows: 3,
        index: 8,
      },
      price: 22000,
      keywords: [],
      type: "accessory",
      slotId: "helmet",
    },
    "quick-draw-rig": {
      id: "quick-draw-rig",
      revision: 1,
      name: "Ceinturon à dégainage rapide",
      rulesText:
        "Une fois par combat : changer de set d’armes sans dépenser d’action",
      source: {
        chapter: "equipement",
        section: "ceintures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-switch-weapon-set",
          rulesText:
            "Une fois par combat : changer de set d’armes sans dépenser d’action",
          activation: {
            type: "free",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "switch-weapon-set",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "switch-weapon-set",
                instruction:
                  "Une fois par combat : changer de set d’armes sans dépenser d’action",
                references: [],
                parameters: {
                  actionPoints: {
                    type: "number",
                    value: 0,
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
      state: [],
      unresolved: [
        "La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste à définir.",
      ],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-belts.webp",
        columns: 3,
        rows: 3,
        index: 0,
      },
      price: 1000,
      keywords: [],
      type: "accessory",
      slotId: "belt",
    },
    "medic-pouch": {
      id: "medic-pouch",
      revision: 1,
      name: "Sacoche de premiers secours",
      rulesText:
        "Quand le porteur dépense une action pour réduire un Saignement, il retire 2 niveaux au lieu de 1 ; il peut le faire pour un allié adjacent",
      source: {
        chapter: "equipement",
        section: "ceintures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-bleeding-treatment",
          rulesText:
            "Quand le porteur dépense une action pour réduire un Saignement, il retire 2 niveaux au lieu de 1 ; il peut le faire pour un allié adjacent",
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
              id: "bleeding-treatment",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "bleeding-treatment",
                instruction:
                  "Quand le porteur dépense une action pour réduire un Saignement, il retire 2 niveaux au lieu de 1 ; il peut le faire pour un allié adjacent",
                references: [],
                parameters: {
                  levels: {
                    type: "number",
                    value: 2,
                  },
                  actionPoints: {
                    type: "number",
                    value: 1,
                  },
                  allowsAdjacentAlly: {
                    type: "boolean",
                    value: true,
                  },
                },
              },
              onExpire: [],
              endsOn: [],
              trigger: {
                eventId: "bleeding-treatment",
                subject: "self",
                conditions: [],
              },
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [
        "La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste à définir.",
      ],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-belts.webp",
        columns: 3,
        rows: 3,
        index: 1,
      },
      price: 400,
      keywords: [],
      type: "accessory",
      slotId: "belt",
    },
    "smuggler-belt": {
      id: "smuggler-belt",
      revision: 1,
      name: "Ceinture à double fond",
      rulesText:
        "Un objet Dissimulable rangé dedans passe aussi une fouille approfondie, mais pas un scanner",
      source: {
        chapter: "equipement",
        section: "ceintures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-concealed-storage",
          rulesText:
            "Un objet Dissimulable rangé dedans passe aussi une fouille approfondie, mais pas un scanner",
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
              id: "concealed-storage",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "concealed-storage",
                instruction:
                  "Un objet Dissimulable rangé dedans passe aussi une fouille approfondie, mais pas un scanner",
                references: [],
                parameters: {
                  requiresConcealable: {
                    type: "boolean",
                    value: true,
                  },
                  bypassesThoroughSearch: {
                    type: "boolean",
                    value: true,
                  },
                  bypassesScanner: {
                    type: "boolean",
                    value: false,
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
      state: [],
      unresolved: [
        "La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste à définir.",
      ],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-belts.webp",
        columns: 3,
        rows: 3,
        index: 2,
      },
      price: 300,
      keywords: [],
      type: "accessory",
      slotId: "belt",
    },
    "grapple-belt": {
      id: "grapple-belt",
      revision: 1,
      name: "Ceinture à grappin",
      rulesText:
        "1 action : le porteur monte ou descend de 6 cases au plus le long d’un point d’ancrage en ligne de vue",
      source: {
        chapter: "equipement",
        section: "ceintures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-grapple-movement",
          rulesText:
            "1 action : le porteur monte ou descend de 6 cases au plus le long d’un point d’ancrage en ligne de vue",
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
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "grapple-movement",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "grapple-movement",
                instruction:
                  "1 action : le porteur monte ou descend de 6 cases au plus le long d’un point d’ancrage en ligne de vue",
                references: [],
                parameters: {
                  maxCells: {
                    type: "number",
                    value: 6,
                  },
                  directions: {
                    type: "texts",
                    values: ["up", "down"],
                  },
                  requiresVisibleAnchor: {
                    type: "boolean",
                    value: true,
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
      state: [],
      unresolved: [
        "La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste à définir.",
      ],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-belts.webp",
        columns: 3,
        rows: 3,
        index: 3,
      },
      price: 3000,
      keywords: [],
      type: "accessory",
      slotId: "belt",
    },
    "stabilizer-harness": {
      id: "stabilizer-harness",
      revision: 1,
      name: "Harnais stabilisateur",
      rulesText:
        "Réaction : quand le porteur serait mis À terre ou repoussé, annule cet effet",
      source: {
        chapter: "equipement",
        section: "ceintures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-cancel-forced-movement",
          rulesText:
            "Réaction : quand le porteur serait mis À terre ou repoussé, annule cet effet",
          activation: {
            type: "reaction",
            eventId: "prone-or-push-applied",
          },
          costs: [
            {
              type: "reaction-points",
              amount: 1,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "cancel-forced-movement",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "cancel-forced-movement",
                instruction:
                  "Réaction : quand le porteur serait mis À terre ou repoussé, annule cet effet",
                references: [],
                parameters: {
                  cancelsProne: {
                    type: "boolean",
                    value: true,
                  },
                  cancelsPush: {
                    type: "boolean",
                    value: true,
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
      state: [],
      unresolved: [
        "La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste à définir.",
      ],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-belts.webp",
        columns: 3,
        rows: 3,
        index: 4,
      },
      price: 4500,
      keywords: [],
      type: "accessory",
      slotId: "belt",
    },
    "fetish-belt": {
      id: "fetish-belt",
      revision: 1,
      name: "Ceinture de fétiches",
      rulesText:
        "Quand le porteur Souffle, il récupère 1 point de fatigue de plus",
      source: {
        chapter: "equipement",
        section: "ceintures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-restore-fatigue",
          rulesText:
            "Quand le porteur Souffle, il récupère 1 point de fatigue de plus",
          activation: {
            type: "triggered",
            eventId: "breathe",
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
              id: "restore-fatigue",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "heal",
                amount: {
                  type: "fixed",
                  value: 1,
                },
                resourceId: "fatigue",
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
        "La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste à définir.",
      ],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-belts.webp",
        columns: 3,
        rows: 3,
        index: 5,
      },
      price: 6000,
      keywords: [],
      type: "accessory",
      slotId: "belt",
    },
    "kinetic-belt": {
      id: "kinetic-belt",
      revision: 1,
      name: "Ceinture à accumulateur cinétique",
      rulesText:
        "Chaque attaque qui inflige des dégâts au porteur donne 1 charge (maximum 3, perdues à la fin du combat) ; Déclenchée : dépenser toutes les charges sur une attaque au corps à corps qui inflige des dégâts, +1 dégât par charge",
      source: {
        chapter: "equipement",
        section: "ceintures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-gain-charge",
          rulesText:
            "Chaque attaque qui inflige des dégâts au porteur donne 1 charge (maximum 3, perdues à la fin du combat) ; Déclenchée : dépenser toutes les charges sur une attaque au corps à corps qui inflige des dégâts, +1 dégât par charge",
          activation: {
            type: "triggered",
            eventId: "damaging-attack-received",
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
              id: "gain-charge",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "counter-change",
                counterId: "kinetic-charges",
                amount: {
                  type: "fixed",
                  value: 1,
                },
                mode: "add",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "use-spend-charges-for-damage",
          rulesText:
            "Chaque attaque qui inflige des dégâts au porteur donne 1 charge (maximum 3, perdues à la fin du combat) ; Déclenchée : dépenser toutes les charges sur une attaque au corps à corps qui inflige des dégâts, +1 dégât par charge",
          activation: {
            type: "triggered",
            eventId: "damaging-melee-hit",
            choice: "optional",
          },
          costs: [
            {
              type: "counter",
              counterId: "kinetic-charges",
              consumeAll: true,
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "spend-charges-for-damage",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "modifier",
                statId: "damage",
                amount: {
                  type: "formula",
                  base: 0,
                  terms: [
                    {
                      source: {
                        type: "counter",
                        counterId: "kinetic-charges",
                        subject: "self",
                      },
                      coefficient: 1,
                    },
                  ],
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
      state: [
        {
          type: "counter",
          id: "kinetic-charges",
          initial: 0,
          maximum: 3,
          resetsOn: ["combat-end"],
        },
      ],
      unresolved: [
        "La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste à définir.",
      ],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-belts.webp",
        columns: 3,
        rows: 3,
        index: 6,
      },
      price: 24000,
      keywords: [],
      type: "accessory",
      slotId: "belt",
    },
    "recall-belt": {
      id: "recall-belt",
      revision: 1,
      name: "Ceinture de rappel",
      rulesText:
        "1 action : pose une balise sur sa case, une seule à la fois ; 1 action, 3 fatigue : le porteur revient instantanément sur la balise si elle est à 20 cases ou moins et que sa case est libre",
      source: {
        chapter: "equipement",
        section: "ceintures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-place-beacon",
          rulesText:
            "1 action : pose une balise sur sa case, une seule à la fois ; 1 action, 3 fatigue : le porteur revient instantanément sur la balise si elle est à 20 cases ou moins et que sa case est libre",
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
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "place-beacon",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "set-position",
                stateId: "recall-beacon",
                position: "self-cell",
              },
              onExpire: [],
              endsOn: [],
            },
          ],
          unresolved: [],
        },
        {
          id: "use-return-to-beacon",
          rulesText:
            "1 action : pose une balise sur sa case, une seule à la fois ; 1 action, 3 fatigue : le porteur revient instantanément sur la balise si elle est à 20 cases ou moins et que sa case est libre",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 3,
              },
              overflow: "forbidden",
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "return-to-beacon",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "teleport",
                destination: "recall-beacon",
                maximumDistance: {
                  type: "fixed",
                  value: 20,
                },
                requiresFreeCell: true,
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
          id: "recall-beacon",
          maximum: 1,
        },
      ],
      unresolved: [
        "La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste à définir.",
      ],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-belts.webp",
        columns: 3,
        rows: 3,
        index: 7,
      },
      price: 32000,
      keywords: [],
      type: "accessory",
      slotId: "belt",
    },
    "shadow-pocket-sash": {
      id: "shadow-pocket-sash",
      revision: 1,
      name: "Écharpe à poche d’ombre",
      rulesText:
        "Contient un 3e set d’armes, indétectable à la fouille et au scanner ; y passer ou en revenir coûte 1 action, comme tout changement de set",
      source: {
        chapter: "equipement",
        section: "ceintures",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-extra-weapon-set",
          rulesText:
            "Contient un 3e set d’armes, indétectable à la fouille et au scanner ; y passer ou en revenir coûte 1 action, comme tout changement de set",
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
              id: "extra-weapon-set",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "extra-weapon-set",
                instruction:
                  "Contient un 3e set d’armes, indétectable à la fouille et au scanner ; y passer ou en revenir coûte 1 action, comme tout changement de set",
                references: [],
                parameters: {
                  totalSets: {
                    type: "number",
                    value: 3,
                  },
                  switchActionPoints: {
                    type: "number",
                    value: 1,
                  },
                  hiddenFromSearch: {
                    type: "boolean",
                    value: true,
                  },
                  hiddenFromScanner: {
                    type: "boolean",
                    value: true,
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
      state: [],
      unresolved: [
        "La fiche n’a plus d’emplacement de ceinture. La façon de porter ces équipements reste à définir.",
      ],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-belts.webp",
        columns: 3,
        rows: 3,
        index: 8,
      },
      price: 18000,
      keywords: [],
      type: "accessory",
      slotId: "belt",
    },
    "silent-soles": {
      id: "silent-soles",
      revision: 1,
      name: "Semelles silencieuses",
      rulesText: "+1 dé aux tests de Stealth pour se déplacer sans bruit",
      source: {
        chapter: "equipement",
        section: "bottes",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-test-dice-stealth",
          rulesText: "+1 dé aux tests de Stealth pour se déplacer sans bruit",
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
              id: "test-dice-stealth",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "test-context.silent-movement",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "skill-modifier",
                skillId: "stealth",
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
      illustration: {
        type: "atlas",
        file: "equipment-boots.webp",
        columns: 3,
        rows: 3,
        index: 0,
      },
      price: 800,
      keywords: [],
      type: "accessory",
      slotId: "boots",
    },
    "grip-boots": {
      id: "grip-boots",
      revision: 1,
      name: "Bottes à crampons",
      rulesText:
        "+1 dé aux tests pour grimper ; le porteur ignore les sols glissants",
      source: {
        chapter: "equipement",
        section: "bottes",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-test-dice-and-ignore-slippery-ground",
          rulesText:
            "+1 dé aux tests pour grimper ; le porteur ignore les sols glissants",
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
              id: "test-dice",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "test-context.climbing",
                  subject: "self",
                  expected: true,
                },
              ],
              operation: {
                type: "modify-rule",
                ruleId: "climbing-test-dice",
                amount: {
                  type: "fixed",
                  value: 1,
                },
              },
              onExpire: [],
              endsOn: [],
            },
            {
              id: "ignore-slippery-ground",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "slippery-ground",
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
      illustration: {
        type: "atlas",
        file: "equipment-boots.webp",
        columns: 3,
        rows: 3,
        index: 1,
      },
      price: 500,
      keywords: [],
      type: "accessory",
      slotId: "boots",
    },
    "shock-absorbers": {
      id: "shock-absorbers",
      revision: 1,
      name: "Bottes à amortisseurs",
      rulesText: "Le porteur ignore les dégâts d’une chute de 3 cases ou moins",
      source: {
        chapter: "equipement",
        section: "bottes",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-ignore-fall-damage",
          rulesText:
            "Le porteur ignore les dégâts d’une chute de 3 cases ou moins",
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
              id: "ignore-fall-damage",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "ignore-fall-damage",
                instruction:
                  "Le porteur ignore les dégâts d’une chute de 3 cases ou moins",
                references: [],
                parameters: {
                  maxHeightCells: {
                    type: "number",
                    value: 3,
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
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-boots.webp",
        columns: 3,
        rows: 3,
        index: 2,
      },
      price: 1000,
      keywords: [],
      type: "accessory",
      slotId: "boots",
    },
    "assisted-boots": {
      id: "assisted-boots",
      revision: 1,
      name: "Bottes de course assistées",
      rulesText: "Déplacement +1",
      source: {
        chapter: "equipement",
        section: "bottes",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-stat-modifier-movement",
          rulesText: "Déplacement +1",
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
              id: "stat-modifier-movement",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "modifier",
                statId: "movement",
                amount: {
                  type: "fixed",
                  value: 1,
                },
                mode: "add",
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
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-boots.webp",
        columns: 3,
        rows: 3,
        index: 3,
      },
      price: 5000,
      keywords: [],
      type: "accessory",
      slotId: "boots",
    },
    "mag-boots": {
      id: "mag-boots",
      revision: 1,
      name: "Bottes magnétiques",
      rulesText:
        "Le porteur se déplace sur les murs et les plafonds métalliques",
      source: {
        chapter: "equipement",
        section: "bottes",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-surface-movement",
          rulesText:
            "Le porteur se déplace sur les murs et les plafonds métalliques",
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
              id: "surface-movement",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "surface-movement",
                instruction:
                  "Le porteur se déplace sur les murs et les plafonds métalliques",
                references: [],
                parameters: {
                  surfaces: {
                    type: "texts",
                    values: ["metal-wall", "metal-ceiling"],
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
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-boots.webp",
        columns: 3,
        rows: 3,
        index: 4,
      },
      price: 3000,
      keywords: [],
      type: "accessory",
      slotId: "boots",
    },
    "fox-anklets": {
      id: "fox-anklets",
      revision: 1,
      name: "Chevillères du renard",
      rulesText:
        "1 fatigue : jusqu’à la fin du tour, les déplacements du porteur ne provoquent pas d’attaque d’opportunité",
      source: {
        chapter: "equipement",
        section: "bottes",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-ignore-opportunity-attacks",
          rulesText:
            "1 fatigue : jusqu’à la fin du tour, les déplacements du porteur ne provoquent pas d’attaque d’opportunité",
          activation: {
            type: "unspecified",
            reason:
              "Le coût en actions ou le type d’utilisation n’est pas précisé par le texte source.",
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
          limits: [],
          effects: [
            {
              id: "ignore-opportunity-attacks",
              target: {
                type: "self",
              },
              duration: {
                type: "until",
                eventId: "turn-end",
                subject: "self",
              },
              conditions: [],
              operation: {
                type: "modify-rule",
                ruleId: "opportunity-attacks",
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
      unresolved: [
        "Le coût en actions ou le type d’utilisation n’est pas précisé par le texte source.",
      ],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-boots.webp",
        columns: 3,
        rows: 3,
        index: 5,
      },
      price: 6000,
      keywords: [],
      type: "accessory",
      slotId: "boots",
    },
    "skywalk-boots": {
      id: "skywalk-boots",
      revision: 1,
      name: "Bottes marche-ciel",
      rulesText:
        "Le porteur marche dans le vide comme sur un sol ; monter d’1 case de hauteur coûte 1 point de déplacement ; à la fin de chaque tour qu’il termine sans appui, il paie 1 fatigue ou tombe",
      source: {
        chapter: "equipement",
        section: "bottes",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-air-walk",
          rulesText:
            "Le porteur marche dans le vide comme sur un sol ; monter d’1 case de hauteur coûte 1 point de déplacement ; à la fin de chaque tour qu’il termine sans appui, il paie 1 fatigue ou tombe",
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
              id: "air-walk",
              target: {
                type: "self",
              },
              duration: {
                type: "permanent",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "air-walk",
                instruction:
                  "Le porteur marche dans le vide comme sur un sol ; monter d’1 case de hauteur coûte 1 point de déplacement ; à la fin de chaque tour qu’il termine sans appui, il paie 1 fatigue ou tombe",
                references: [],
                parameters: {
                  ascentPointsPerCell: {
                    type: "number",
                    value: 1,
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
          id: "use-unsupported-upkeep",
          rulesText:
            "Le porteur marche dans le vide comme sur un sol ; monter d’1 case de hauteur coûte 1 point de déplacement ; à la fin de chaque tour qu’il termine sans appui, il paie 1 fatigue ou tombe",
          activation: {
            type: "triggered",
            eventId: "turn-end-without-support",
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
              id: "unsupported-upkeep",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "unsupported-upkeep",
                instruction:
                  "Le porteur marche dans le vide comme sur un sol ; monter d’1 case de hauteur coûte 1 point de déplacement ; à la fin de chaque tour qu’il termine sans appui, il paie 1 fatigue ou tombe",
                references: [],
                parameters: {
                  fatigue: {
                    type: "number",
                    value: 1,
                  },
                  failure: {
                    type: "text",
                    value: "fall",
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
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-boots.webp",
        columns: 3,
        rows: 3,
        index: 6,
      },
      price: 35000,
      keywords: [],
      type: "accessory",
      slotId: "boots",
    },
    "blink-greaves": {
      id: "blink-greaves",
      revision: 1,
      name: "Jambières de saut éclair",
      rulesText:
        "1 action, 2 fatigue : le porteur se téléporte sur une case libre en ligne de vue à 5 cases ou moins, sans provoquer d’attaque d’opportunité",
      source: {
        chapter: "equipement",
        section: "bottes",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-teleport",
          rulesText:
            "1 action, 2 fatigue : le porteur se téléporte sur une case libre en ligne de vue à 5 cases ou moins, sans provoquer d’attaque d’opportunité",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 2,
              },
              overflow: "forbidden",
            },
          ],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "teleport",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "teleport",
                destination: "selected-cell",
                maximumDistance: {
                  type: "fixed",
                  value: 5,
                },
                requiresFreeCell: true,
                preventsOpportunityAttacks: true,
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
      illustration: {
        type: "atlas",
        file: "equipment-boots.webp",
        columns: 3,
        rows: 3,
        index: 7,
      },
      price: 28000,
      keywords: [],
      type: "accessory",
      slotId: "boots",
    },
    "tremor-boots": {
      id: "tremor-boots",
      revision: 1,
      name: "Bottes sismiques",
      rulesText:
        "Une fois par combat, 1 action, 3 fatigue : chaque personnage adjacent, alliés compris, est À terre et repoussé d’1 case, sauf s’il réussit un test de Muscle + Finesse très difficile (4 réussites)",
      source: {
        chapter: "equipement",
        section: "bottes",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-apply-status-prone-and-push",
          rulesText:
            "Une fois par combat, 1 action, 3 fatigue : chaque personnage adjacent, alliés compris, est À terre et repoussé d’1 case, sauf s’il réussit un test de Muscle + Finesse très difficile (4 réussites)",
          activation: {
            type: "action",
          },
          costs: [
            {
              type: "action-points",
              amount: 1,
            },
            {
              type: "fatigue",
              amount: {
                type: "fixed",
                value: 3,
              },
              overflow: "forbidden",
            },
          ],
          activationConditions: [],
          targeting: {
            type: "area",
            shape: {
              type: "adjacent",
            },
            origin: "self",
            relation: "any",
            includesSelf: false,
          },
          limits: [
            {
              id: "usage-limit",
              uses: 1,
              resetsOn: "combat-end",
            },
          ],
          effects: [
            {
              id: "saving-throw",
              target: {
                type: "area",
                shape: {
                  type: "adjacent",
                },
                origin: "self",
                relation: "any",
                includesSelf: false,
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "perform-test",
                test: {
                  id: "resist",
                  subject: "target",
                  attributeIds: ["muscle", "finesse"],
                  attributeCombination: "sum",
                  difficulty: {
                    type: "fixed",
                    value: 4,
                  },
                },
              },
              onExpire: [],
              endsOn: [],
            },
            {
              id: "apply-status-prone",
              target: {
                type: "area",
                shape: {
                  type: "adjacent",
                },
                origin: "self",
                relation: "any",
                includesSelf: false,
              },
              duration: {
                type: "status-default",
              },
              conditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "resist.successes",
                    },
                  },
                  operator: "less-than",
                  right: {
                    type: "fixed",
                    value: 4,
                  },
                },
              ],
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
                type: "area",
                shape: {
                  type: "adjacent",
                },
                origin: "self",
                relation: "any",
                includesSelf: false,
              },
              duration: {
                type: "immediate",
              },
              conditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "resist.successes",
                    },
                  },
                  operator: "less-than",
                  right: {
                    type: "fixed",
                    value: 4,
                  },
                },
              ],
              operation: {
                type: "movement",
                kind: "push",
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
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-boots.webp",
        columns: 3,
        rows: 3,
        index: 8,
      },
      price: 16000,
      keywords: [],
      type: "accessory",
      slotId: "boots",
    },
    "med-patch": {
      id: "med-patch",
      revision: 1,
      name: "Nano-patch de soin",
      rulesText:
        "Le porteur ou un allié adjacent récupère 3 PV et perd 1 niveau de Saignement",
      source: {
        chapter: "equipement",
        section: "consommables",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-restore-health-and-remove-status-bleeding",
          rulesText:
            "Le porteur ou un allié adjacent récupère 3 PV et perd 1 niveau de Saignement",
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
            allowSelf: true,
          },
          limits: [],
          effects: [
            {
              id: "restore-health",
              target: {
                type: "selected",
                relation: "ally",
                count: 1,
                range: {
                  type: "contact",
                },
                allowSelf: true,
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "heal",
                amount: {
                  type: "fixed",
                  value: 3,
                },
                resourceId: "health",
              },
              onExpire: [],
              endsOn: [],
            },
            {
              id: "remove-status-bleeding",
              target: {
                type: "selected",
                relation: "ally",
                count: 1,
                range: {
                  type: "contact",
                },
                allowSelf: true,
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
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "equipment-consumables.webp",
        columns: 3,
        rows: 3,
        index: 0,
      },
      price: 150,
      keywords: [],
      type: "consumable",
      destroyedAfterUse: true,
    },
    "stim-tab": {
      id: "stim-tab",
      revision: 1,
      name: "Comprimé stimulant",
      rulesText:
        "Quand le porteur Souffle : il récupère 3 points de fatigue de plus",
      source: {
        chapter: "equipement",
        section: "consommables",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-restore-fatigue",
          rulesText:
            "Quand le porteur Souffle : il récupère 3 points de fatigue de plus",
          activation: {
            type: "triggered",
            eventId: "breathe",
            choice: "optional",
          },
          costs: [],
          activationConditions: [],
          targeting: {
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "restore-fatigue",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "heal",
                amount: {
                  type: "fixed",
                  value: 3,
                },
                resourceId: "fatigue",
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
      illustration: {
        type: "atlas",
        file: "equipment-consumables.webp",
        columns: 3,
        rows: 3,
        index: 1,
      },
      price: 100,
      keywords: [],
      type: "consumable",
      destroyedAfterUse: true,
    },
    "spirit-candle": {
      id: "spirit-candle",
      revision: 1,
      name: "Bougie d’esprit",
      rulesText:
        "Le porteur gagne la vision astrale jusqu’à la fin de la scène",
      source: {
        chapter: "equipement",
        section: "consommables",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-vision",
          rulesText:
            "Le porteur gagne la vision astrale jusqu’à la fin de la scène",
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
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "vision",
              target: {
                type: "self",
              },
              duration: {
                type: "until",
                eventId: "scene-end",
                subject: "self",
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
      illustration: {
        type: "atlas",
        file: "equipment-consumables.webp",
        columns: 3,
        rows: 3,
        index: 2,
      },
      price: 250,
      keywords: [],
      type: "consumable",
      destroyedAfterUse: true,
    },
    "fury-inhaler": {
      id: "fury-inhaler",
      revision: 1,
      name: "Inhalateur de fureur",
      rulesText:
        "Pendant 3 tours, les attaques au corps à corps du porteur gagnent +1 dégât si elles infligent des dégâts ; à la fin du 3e tour, il subit 3 fatigue",
      source: {
        chapter: "equipement",
        section: "consommables",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-damage-bonus",
          rulesText:
            "Pendant 3 tours, les attaques au corps à corps du porteur gagnent +1 dégât si elles infligent des dégâts ; à la fin du 3e tour, il subit 3 fatigue",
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
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "damage-bonus",
              target: {
                type: "self",
              },
              duration: {
                type: "turns",
                count: 3,
                anchor: "self",
                expiresAt: "turn-end",
              },
              conditions: [
                {
                  type: "fact",
                  factId: "melee-attack",
                  subject: "self",
                  expected: true,
                },
                {
                  type: "fact",
                  factId: "attack-deals-damage",
                  subject: "self",
                  expected: true,
                },
              ],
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
              onExpire: [
                {
                  type: "inflict-fatigue",
                  amount: {
                    type: "fixed",
                    value: 3,
                  },
                  overflowToHealth: true,
                },
              ],
              endsOn: [],
              trigger: {
                eventId: "damaging-melee-hit",
                subject: "self",
                conditions: [],
              },
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-consumables.webp",
        columns: 3,
        rows: 3,
        index: 3,
      },
      price: 1500,
      keywords: [],
      type: "consumable",
      destroyedAfterUse: true,
    },
    "flash-charge": {
      id: "flash-charge",
      revision: 1,
      name: "Charge aveuglante",
      rulesText:
        "Zone 3×3 à 6 cases ou moins : chaque personnage de la zone, alliés compris, est Aveuglé, sauf s’il réussit un test de Perception difficile (3 réussites)",
      source: {
        chapter: "equipement",
        section: "consommables",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-apply-status-blinded",
          rulesText:
            "Zone 3×3 à 6 cases ou moins : chaque personnage de la zone, alliés compris, est Aveuglé, sauf s’il réussit un test de Perception difficile (3 réussites)",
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
              type: "square",
              width: 3,
              height: 3,
            },
            origin: "target-cell",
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
          limits: [],
          effects: [
            {
              id: "saving-throw",
              target: {
                type: "area",
                shape: {
                  type: "square",
                  width: 3,
                  height: 3,
                },
                origin: "target-cell",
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
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "perform-test",
                test: {
                  id: "resist",
                  subject: "target",
                  attributeIds: [],
                  attributeCombination: "sum",
                  skillId: "perception",
                  difficulty: {
                    type: "fixed",
                    value: 3,
                  },
                },
              },
              onExpire: [],
              endsOn: [],
            },
            {
              id: "apply-status-blinded",
              target: {
                type: "area",
                shape: {
                  type: "square",
                  width: 3,
                  height: 3,
                },
                origin: "target-cell",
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
              duration: {
                type: "status-default",
              },
              conditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "resist.successes",
                    },
                  },
                  operator: "less-than",
                  right: {
                    type: "fixed",
                    value: 3,
                  },
                },
              ],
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
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-consumables.webp",
        columns: 3,
        rows: 3,
        index: 4,
      },
      price: 800,
      keywords: [],
      type: "consumable",
      destroyedAfterUse: true,
    },
    "warding-chalk": {
      id: "warding-chalk",
      revision: 1,
      name: "Craie de protection",
      rulesText:
        "Trace un cercle sur la case du porteur : pendant 3 tours ou jusqu’à ce qu’il la quitte, les invocations ennemies ne peuvent entrer ni dans cette case ni dans les cases adjacentes",
      source: {
        chapter: "equipement",
        section: "consommables",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-block-enemy-summons",
          rulesText:
            "Trace un cercle sur la case du porteur : pendant 3 tours ou jusqu’à ce qu’il la quitte, les invocations ennemies ne peuvent entrer ni dans cette case ni dans les cases adjacentes",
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
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "block-enemy-summons",
              target: {
                type: "self",
              },
              duration: {
                type: "turns",
                count: 3,
                anchor: "self",
                expiresAt: "turn-end",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "block-enemy-summons",
                instruction:
                  "Trace un cercle sur la case du porteur : pendant 3 tours ou jusqu’à ce qu’il la quitte, les invocations ennemies ne peuvent entrer ni dans cette case ni dans les cases adjacentes",
                references: [],
                parameters: {
                  includesWearerCell: {
                    type: "boolean",
                    value: true,
                  },
                  includesAdjacentCells: {
                    type: "boolean",
                    value: true,
                  },
                },
              },
              onExpire: [],
              endsOn: [
                {
                  eventId: "wearer-leaves-cell",
                  subject: "self",
                },
              ],
            },
          ],
          unresolved: [],
        },
      ],
      state: [],
      unresolved: [],
      tier: 2,
      illustration: {
        type: "atlas",
        file: "equipment-consumables.webp",
        columns: 3,
        rows: 3,
        index: 5,
      },
      price: 1200,
      keywords: [],
      type: "consumable",
      destroyedAfterUse: true,
    },
    "lazarus-serum": {
      id: "lazarus-serum",
      revision: 1,
      name: "Nano-sérum Lazare",
      rulesText:
        "Un personnage adjacent, mort depuis la fin de son dernier tour au plus, revient à la vie à 0 PV, inconscient",
      source: {
        chapter: "equipement",
        section: "consommables",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-resurrect",
          rulesText:
            "Un personnage adjacent, mort depuis la fin de son dernier tour au plus, revient à la vie à 0 PV, inconscient",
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
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
            allowSelf: false,
          },
          limits: [],
          effects: [
            {
              id: "resurrect",
              target: {
                type: "selected",
                relation: "any",
                count: 1,
                range: {
                  type: "contact",
                },
                allowSelf: false,
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "resurrect",
                instruction:
                  "Un personnage adjacent, mort depuis la fin de son dernier tour au plus, revient à la vie à 0 PV, inconscient",
                references: [],
                parameters: {
                  health: {
                    type: "number",
                    value: 0,
                  },
                  unconscious: {
                    type: "boolean",
                    value: true,
                  },
                  deadSinceAtMost: {
                    type: "text",
                    value: "end-of-target-last-turn",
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
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-consumables.webp",
        columns: 3,
        rows: 3,
        index: 6,
      },
      price: 12000,
      keywords: [],
      type: "consumable",
      destroyedAfterUse: true,
    },
    "oblivion-dust": {
      id: "oblivion-dust",
      revision: 1,
      name: "Poussière d’oubli",
      rulesText:
        "Hors combat : une cible adjacente oublie les 10 dernières minutes, sauf si elle réussit un test de Will difficile (3 réussites)",
      source: {
        chapter: "equipement",
        section: "consommables",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-erase-memory",
          rulesText:
            "Hors combat : une cible adjacente oublie les 10 dernières minutes, sauf si elle réussit un test de Will difficile (3 réussites)",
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
              type: "fact",
              factId: "out-of-combat",
              subject: "self",
              expected: true,
            },
          ],
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: {
              type: "contact",
            },
            allowSelf: false,
          },
          limits: [],
          effects: [
            {
              id: "saving-throw",
              target: {
                type: "selected",
                relation: "any",
                count: 1,
                range: {
                  type: "contact",
                },
                allowSelf: false,
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "perform-test",
                test: {
                  id: "resist",
                  subject: "target",
                  attributeIds: ["will"],
                  attributeCombination: "sum",
                  difficulty: {
                    type: "fixed",
                    value: 3,
                  },
                },
              },
              onExpire: [],
              endsOn: [],
            },
            {
              id: "erase-memory",
              target: {
                type: "selected",
                relation: "any",
                count: 1,
                range: {
                  type: "contact",
                },
                allowSelf: false,
              },
              duration: {
                type: "immediate",
              },
              conditions: [
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "resist.successes",
                    },
                  },
                  operator: "less-than",
                  right: {
                    type: "fixed",
                    value: 3,
                  },
                },
              ],
              operation: {
                type: "adjudicate",
                handlerId: "erase-memory",
                instruction:
                  "Hors combat : une cible adjacente oublie les 10 dernières minutes, sauf si elle réussit un test de Will difficile (3 réussites)",
                references: [],
                parameters: {
                  minutes: {
                    type: "number",
                    value: 10,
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
      state: [],
      unresolved: [],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-consumables.webp",
        columns: 3,
        rows: 3,
        index: 7,
      },
      price: 8000,
      keywords: [],
      type: "consumable",
      destroyedAfterUse: true,
    },
    "blackout-charge": {
      id: "blackout-charge",
      revision: 1,
      name: "Charge de black-out",
      rulesText:
        "Zone 5×5 à 8 cases ou moins, pendant 2 tours : chaque personnage de la zone, alliés compris, est Court-circuité ; lumières, caméras, tourelles, portes électroniques et points de réseau y sont inactifs",
      source: {
        chapter: "equipement",
        section: "consommables",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-apply-status-short-circuited-and-disable-electronics",
          rulesText:
            "Zone 5×5 à 8 cases ou moins, pendant 2 tours : chaque personnage de la zone, alliés compris, est Court-circuité ; lumières, caméras, tourelles, portes électroniques et points de réseau y sont inactifs",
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
              type: "square",
              width: 5,
              height: 5,
            },
            origin: "target-cell",
            range: {
              type: "cells",
              distance: {
                type: "fixed",
                value: 8,
              },
            },
            relation: "any",
            includesSelf: true,
          },
          limits: [],
          effects: [
            {
              id: "apply-status-short-circuited",
              target: {
                type: "area",
                shape: {
                  type: "square",
                  width: 5,
                  height: 5,
                },
                origin: "target-cell",
                range: {
                  type: "cells",
                  distance: {
                    type: "fixed",
                    value: 8,
                  },
                },
                relation: "any",
                includesSelf: true,
              },
              duration: {
                type: "turns",
                count: 2,
                anchor: "self",
                expiresAt: "turn-end",
              },
              conditions: [],
              operation: {
                type: "apply-status",
                statusId: "short-circuited",
              },
              onExpire: [],
              endsOn: [],
            },
            {
              id: "disable-electronics",
              target: {
                type: "area",
                shape: {
                  type: "square",
                  width: 5,
                  height: 5,
                },
                origin: "target-cell",
                range: {
                  type: "cells",
                  distance: {
                    type: "fixed",
                    value: 8,
                  },
                },
                relation: "any",
                includesSelf: true,
              },
              duration: {
                type: "turns",
                count: 2,
                anchor: "self",
                expiresAt: "turn-end",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "disable-electronics",
                instruction:
                  "Zone 5×5 à 8 cases ou moins, pendant 2 tours : chaque personnage de la zone, alliés compris, est Court-circuité ; lumières, caméras, tourelles, portes électroniques et points de réseau y sont inactifs",
                references: [],
                parameters: {
                  devices: {
                    type: "texts",
                    values: [
                      "lights",
                      "cameras",
                      "turrets",
                      "electronic-doors",
                      "network-points",
                    ],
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
      state: [],
      unresolved: [
        "Préciser si la zone persiste ou si seul l’état dure deux tours.",
      ],
      tier: 3,
      illustration: {
        type: "atlas",
        file: "equipment-consumables.webp",
        columns: 3,
        rows: 3,
        index: 8,
      },
      price: 6000,
      keywords: [],
      type: "consumable",
      destroyedAfterUse: true,
    },
    "tap-clamp": {
      id: "tap-clamp",
      revision: 1,
      name: "Pince de dérivation",
      rulesText:
        "Consommable, 1 action : fixée sur un câble ou un appareil adjacent relié à un réseau, elle y crée un point de réseau jusqu’à la fin de la scène",
      source: {
        chapter: "hacking",
        section: "materiel",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-create-network-point",
          rulesText:
            "Consommable, 1 action : fixée sur un câble ou un appareil adjacent relié à un réseau, elle y crée un point de réseau jusqu’à la fin de la scène",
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
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "create-network-point",
              target: {
                type: "self",
              },
              duration: {
                type: "until",
                eventId: "scene-end",
                subject: "self",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "create-network-point",
                instruction:
                  "Consommable, 1 action : fixée sur un câble ou un appareil adjacent relié à un réseau, elle y crée un point de réseau jusqu’à la fin de la scène",
                references: [],
                parameters: {
                  adjacent: {
                    type: "boolean",
                    value: true,
                  },
                  requiresNetworkConnection: {
                    type: "boolean",
                    value: true,
                  },
                  attachesTo: {
                    type: "texts",
                    values: ["cable", "device"],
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
      state: [],
      unresolved: [
        "L’emplacement de transport de ce gadget n’est pas précisé par le texte source.",
      ],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "hacking-defense-tools.webp",
        columns: 3,
        rows: 3,
        index: 7,
      },
      price: 600,
      keywords: [],
      type: "gadget",
      destroyedAfterUse: true,
    },
    "signal-sniffer": {
      id: "signal-sniffer",
      revision: 1,
      name: "Renifleur de signal",
      rulesText:
        "1 action : révèle les points de réseau et les cibles câblées à 6 cases ou moins, même derrière un mur ; ne révèle rien du réseau lui-même",
      source: {
        chapter: "hacking",
        section: "materiel",
      },
      references: [],
      requirements: [],
      abilities: [
        {
          id: "use-reveal-hacking-targets",
          rulesText:
            "1 action : révèle les points de réseau et les cibles câblées à 6 cases ou moins, même derrière un mur ; ne révèle rien du réseau lui-même",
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
            type: "self",
          },
          limits: [],
          effects: [
            {
              id: "reveal-hacking-targets",
              target: {
                type: "self",
              },
              duration: {
                type: "immediate",
              },
              conditions: [],
              operation: {
                type: "adjudicate",
                handlerId: "reveal-hacking-targets",
                instruction:
                  "1 action : révèle les points de réseau et les cibles câblées à 6 cases ou moins, même derrière un mur ; ne révèle rien du réseau lui-même",
                references: [],
                parameters: {
                  rangeCells: {
                    type: "number",
                    value: 6,
                  },
                  throughWalls: {
                    type: "boolean",
                    value: true,
                  },
                  networkPoints: {
                    type: "boolean",
                    value: true,
                  },
                  wiredTargets: {
                    type: "boolean",
                    value: true,
                  },
                  revealsNetworkContents: {
                    type: "boolean",
                    value: false,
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
      state: [],
      unresolved: [
        "L’emplacement de transport de ce gadget n’est pas précisé par le texte source.",
      ],
      tier: 1,
      illustration: {
        type: "atlas",
        file: "hacking-defense-tools.webp",
        columns: 3,
        rows: 3,
        index: 8,
      },
      price: 1500,
      keywords: [],
      type: "gadget",
      destroyedAfterUse: false,
    },
  },
};
