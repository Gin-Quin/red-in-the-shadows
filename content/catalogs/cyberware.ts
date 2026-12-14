import {
  type CyberwareCatalog,
  type CyberwareDefinition,
} from "../../packages/game/src/catalogs/cyberware";
import {
  ability,
  definition,
  effect,
  fixed,
  self,
  type AttackProfile,
  type NumericValue,
  type RuleAbility,
  type RuleCondition,
  type RuleEffect,
  type RuleOperation,
  type RuleTest,
} from "../../packages/game/src/shared";

const permanent = { type: "permanent" } as const;
const thisTurn = {
  type: "until",
  eventId: "turn-end",
  subject: "self",
} as const;
const nextTurnStart = {
  type: "until",
  eventId: "next-turn-start",
  subject: "self",
} as const;
const nextTurnEnd = {
  type: "until",
  eventId: "next-turn-end",
  subject: "self",
} as const;
const fact = (
  factId: string,
  subject = "self",
  expected = true,
): RuleCondition => ({ type: "fact", factId, subject, expected });
const fatigue = (amount: number) =>
  ({
    type: "fatigue",
    amount: fixed(amount),
    overflow: "unspecified",
  }) as const;
const actionCost = { type: "action-points", amount: 1 } as const;
const percent = (numerator: number, divisor: number): NumericValue => ({
  type: "formula",
  base: 0,
  terms: [
    {
      source: { type: "context", key: "catalog-price" },
      coefficient: numerator,
    },
  ],
  divisor,
});
const tierValue: NumericValue = {
  type: "reference",
  source: { type: "context", key: "implant-tier" },
};
const passive = (id: string, effects: RuleEffect[]): RuleAbility =>
  ability(id, { activation: { type: "passive" }, targeting: self, effects });
const active = (
  id: string,
  effects: RuleEffect[],
  options: Partial<RuleAbility> = {},
): RuleAbility =>
  ability(id, {
    activation: { type: "action" },
    targeting: self,
    costs: [actionCost],
    effects,
    ...options,
  });
const parameter = (value: number | boolean | string | string[]) =>
  typeof value === "number"
    ? { type: "number" as const, value }
    : typeof value === "boolean"
      ? { type: "boolean" as const, value }
      : typeof value === "string"
        ? { type: "text" as const, value }
        : { type: "texts" as const, values: value };
const narrative = (
  id: string,
  instruction: string,
  parameters: Record<string, number | boolean | string | string[]> = {},
): RuleEffect =>
  effect(id, {
    type: "adjudicate",
    handlerId: id,
    instruction,
    references: [],
    parameters: Object.fromEntries(
      Object.entries(parameters).map(([key, value]) => [key, parameter(value)]),
    ),
  });
const lightning = (
  id: string,
  cost: number,
  operation: RuleOperation,
): RuleAbility =>
  ability(id, {
    activation: {
      type: "triggered",
      eventId: "attack-hit",
      choice: "optional",
    },
    targeting: { type: "event-target" },
    costs: [{ type: "lightning", amount: cost }],
    effects: [
      effect(id, operation, {
        target: { type: "event-target" },
        duration:
          operation.type === "apply-status"
            ? { type: "status-default" }
            : { type: "attack" },
      }),
    ],
  });
const extraDamage = (id: string, amount: number) =>
  lightning(id, 1, {
    type: "modifier",
    statId: "damage",
    amount: fixed(amount),
    mode: "add",
    scope: "current-attack",
  });
function weapon(
  id: string,
  specializationId: string,
  dice: number,
  rangeCells?: number,
  piercing = 0,
  keywords: string[] = [],
  abilities: RuleAbility[] = [],
): AttackProfile {
  const ranged = specializationId === "pistols";
  const range =
    rangeCells === undefined
      ? { type: "contact" as const }
      : { type: "cells" as const, distance: fixed(rangeCells) };
  return {
    id,
    name: "Arme intégrée",
    pool: {
      type: "calculated",
      attributeIds: ranged ? ["finesse"] : ["muscle", "finesse"],
      attributeCombination: ranged ? "sum" : "maximum",
      skillId: ranged ? "ranged" : "melee",
      specializationId,
    },
    range,
    targeting: {
      type: "selected",
      relation: "any",
      count: 1,
      range,
      allowSelf: false,
      ...(ranged ? { lineOfSight: true } : {}),
    },
    dice: { type: "effects", count: dice },
    damage: { type: "successes", resourceId: "health", bonus: fixed(0) },
    piercing,
    precision: 0,
    keywords: keywords.map((keywordId) => ({ keywordId })),
    costs: [actionCost],
    abilities,
    rulesText: "Suit les règles des armes et des styles de combat.",
  };
}
const commonInstallation = {
  id: "implant-installation",
  clinicPrice: percent(20, 100),
  clinicAlwaysSucceeds: true,
  streetPrice: percent(5, 100),
  streetTest: {
    id: "street-installation",
    subject: "patient",
    attributeIds: ["grit"],
    attributeCombination: "sum",
    difficulty: tierValue,
  },
  streetFailure: { defective: true, convalescenceMultiplier: 2 },
  convalescenceDays: tierValue,
  convalescenceDiceModifier: -1,
  inactiveDuringConvalescence: true,
  removalPrice: percent(10, 100),
  removalClinicOnly: true,
  removalUsesSameConvalescence: true,
  metalRemovedOn: "convalescence-end",
  secondHandPrice: percent(1, 2),
  secondHandMetalIncrease: 1,
  defectivePrice: percent(1, 4),
  refurbishmentPrice: percent(1, 2),
  refurbishmentClinicOnly: true,
  discountsStack: false,
  feesUseCatalogPrice: true,
  creationAlreadyInstalled: true,
  creationInstallationFee: 0,
  creationConvalescenceDays: 0,
} satisfies CyberwareDefinition["installation"];
const hostRules: CyberwareDefinition["hostRules"] = {
  id: "implant-host-rules",
  hasImplantCardLimit: false,
  dependentMetalMinimum: 4,
  usableMagicMinimum: 0,
  usableMagicCeiling: {
    type: "formula",
    base: 6,
    terms: [
      {
        source: { type: "stat", statId: "metal", subject: "self" },
        coefficient: -1,
      },
    ],
  },
  magicPurchasePreserved: true,
  spellAccessMagicThresholds: [3, 2],
};
const vulnerability: CyberwareDefinition["vulnerability"] = {
  id: "implant-vulnerability",
  disablingStatusId: "short-circuited",
  disablesAttributeBonuses: true,
  disablesIntegratedWeapons: true,
  recalculateDerivedStats: true,
  preserveCurrentHealth: true,
  preserveCurrentFatigue: true,
  defectiveOnly: true,
  exceptions: [
    { catalogType: "hacking", definitionId: "cascade-burn", revision: 1 },
  ],
  failureEffectDieFace: 1,
  effectDieCheckOnlyWhenUsedInAttack: true,
  activationCheckWithoutEffectDiceOnly: true,
  passiveCheckAlwaysActiveOnly: true,
  activationCheck: { dice: 1, sides: 6, failureFace: 1 },
  passiveCheckEventId: "combat-start",
  failureOnShortCircuit: true,
  finishCurrentAttack: true,
  inactiveUntilRepaired: true,
  repairOutsideCombat: true,
  repairBy: ["specialist", "self", "ally"],
  repairTest: {
    id: "implant-repair",
    subject: "repairer",
    attributeIds: ["mind"],
    attributeCombination: "sum",
    skillId: "hacking",
    difficulty: {
      type: "unspecified",
      reason: "Test d’électronique et temps requis non chiffrés",
    },
  },
};
const dependent = passive("dependent-short-circuit", [
  effect(
    "dependent-slowed",
    { type: "apply-status", statusId: "slowed" },
    {
      duration: {
        type: "while",
        conditionId: "short-circuited",
        subject: "self",
      },
      trigger: {
        eventId: "status-applied",
        subject: "self",
        conditions: [
          {
            type: "status",
            statusId: "short-circuited",
            subject: "self",
            present: true,
          },
        ],
      },
      conditions: [
        {
          type: "comparison",
          left: {
            type: "reference",
            source: { type: "stat", statId: "metal", subject: "self" },
          },
          operator: ">=",
          right: fixed(4),
        },
      ],
    },
  ),
]);
function implant(
  id: string,
  name: string,
  tier: number,
  price: number,
  metal: number,
  slotId: string,
  section: string,
  rulesText: string,
  illustration: CyberwareDefinition["illustration"],
  options: Partial<CyberwareDefinition> = {},
): CyberwareDefinition {
  return {
    ...definition(
      id,
      name,
      { chapter: "cyberware", section },
      { tier, rulesText, illustration },
    ),
    price,
    purchase: { currency: "money", xpAllowed: false },
    metal,
    slot: {
      id: slotId,
      capacity: 1,
      excludesEquipment:
        slotId === "head" ? ["helmet"] : slotId === "legs" ? ["boots"] : [],
    },
    installation: {
      ...structuredClone(commonInstallation),
      secondHandMetalIncrease: slotId === "hacking-module" ? 0 : 1,
    },
    hostRules: structuredClone(hostRules),
    vulnerability: structuredClone(vulnerability),
    attacks: [],
    tests: [],
    ...structuredClone(options),
    references: [
      { catalogType: "hacking", definitionId: "cascade-burn", revision: 1 },
      ...(options.references ?? []),
    ],
    abilities: [
      structuredClone(dependent),
      ...structuredClone(options.abilities ?? []),
    ],
  };
}
function moduleProfile(
  id: string,
  localBonus: number,
  remoteRange?: number,
  remoteBonus?: number,
  localActions = 1,
  ignoreMarked = false,
): NonNullable<CyberwareDefinition["module"]> {
  return {
    id,
    requiredForHacking: true,
    maximumModules: 1,
    fixedMetal: 1,
    remoteBonusGapMinimum: 1,
    local: {
      id: "local-connection",
      bonusDice: localBonus,
      connectionActions: localActions,
      networkPointAdjacent: true,
      wiredTargetContact: true,
      remainAdjacent: true,
    },
    ...(remoteRange === undefined
      ? {}
      : {
          remote: {
            id: "remote-connection",
            bonusDice: remoteBonus!,
            rangeCells: remoteRange,
            connectionActions: 1,
            lineOfSight: true,
            ...(ignoreMarked ? { lineOfSightWaivedForStatusId: "marked" } : {}),
          },
        }),
    maximumConnectedNetworks: 1,
    arrivalNode: "access",
  };
}
const integratedWeapon = {
  id: "integrated-weapon",
  weaponSetHands: 1,
  immuneToStatusIds: ["disarmed"],
  followsWeaponAndStyleRules: true,
};
const attributeBonus = (attributeId: string) =>
  passive("attribute-augmentation", [
    effect(
      "attribute-bonus",
      { type: "attribute-modifier", attributeId, amount: fixed(1) },
      { duration: permanent },
    ),
  ]);
const activeMechanics: Record<string, Partial<CyberwareDefinition>> = {
  "data-jack": { module: moduleProfile("data-jack-connection", 1) },
  "subdermal-antenna": {
    module: moduleProfile("subdermal-antenna-connection", 0, 3, -1),
  },
  "neural-interface": {
    module: moduleProfile("neural-interface-connection", 1, 6, 0),
  },
  "integrated-deck": {
    module: moduleProfile(
      "integrated-deck-connection",
      2,
      undefined,
      undefined,
      0,
    ),
  },
  "longwave-core": {
    module: moduleProfile("longwave-core-connection", 2, 15, 1, 1, true),
  },
  "mirror-core": {
    module: moduleProfile("mirror-core-connection", 1, 8, 0),
    state: [
      {
        type: "instance-binding",
        id: "network-access-node",
        purpose: "Nœud d’accès du réseau connecté",
      },
    ],
    abilities: [
      ability("mirror-reconnect", {
        activation: { type: "reaction", eventId: "would-disconnect" },
        costs: [{ type: "reaction-points", amount: 1 }],
        targeting: self,
        limits: [
          { id: "mirror-once-per-combat", uses: 1, resetsOn: "combat-end" },
        ],
        effects: [
          effect("prevent-disconnection", {
            type: "prevent-status",
            statusId: "disconnected",
          }),
          narrative(
            "return-to-access",
            "Reste connecté sur le nœud d’accès, sans action perdue ni fatigue",
            { lostActions: 0, fatigue: 0, remainConnected: true },
          ),
        ],
      }),
    ],
  },
  "logic-coprocessor": { abilities: [attributeBonus("mind")] },
  "split-mind": {
    abilities: [
      active(
        "network-action",
        [
          effect(
            "network-action-point",
            {
              type: "modifier",
              statId: "action-points",
              amount: fixed(1),
              mode: "add",
              scope: "network-move-or-act-on-node",
            },
            {
              duration: {
                type: "unspecified",
                reason: "Expiration du point d’action réseau non précisée",
              },
            },
          ),
        ],
        {
          activation: {
            type: "unspecified",
            reason: "Aucun coût d’action indiqué",
          },
          costs: [fatigue(2)],
          limits: [
            {
              id: "network-action-once-per-turn",
              uses: 1,
              resetsOn: "turn-start",
            },
          ],
        },
      ),
    ],
    unresolved: [
      "Moment d’activation et expiration du point d’action réseau non explicités ; aucune action facturée.",
      "Dépassement du coût de fatigue non précisé pour les implants.",
    ],
  },
  "reflex-trigger": {
    abilities: [
      passive("initiative-boost", [
        effect(
          "initiative-bonus",
          {
            type: "modifier",
            statId: "initiative",
            amount: fixed(1),
            mode: "add",
          },
          { duration: permanent },
        ),
      ]),
    ],
  },
  "wired-reflexes": {
    abilities: [
      active(
        "restore-reaction",
        [
          effect("reaction-point", {
            type: "heal",
            resourceId: "reaction-points",
            amount: fixed(1),
            maximum: fixed(1),
          }),
        ],
        {
          activation: {
            type: "unspecified",
            reason: "Moment d’activation non précisé",
          },
          costs: [fatigue(1)],
          activationConditions: [fact("reaction-point-spent")],
          limits: [
            {
              id: "restore-reaction-once-per-turn",
              uses: 1,
              resetsOn: "turn-start",
            },
          ],
        },
      ),
    ],
  },
  "synaptic-tuning": { abilities: [attributeBonus("finesse")] },
  "borrowed-time-node": {
    abilities: [
      active(
        "borrowed-time",
        [
          effect(
            "borrowed-action",
            {
              type: "modifier",
              statId: "action-points",
              amount: fixed(1),
              mode: "add",
            },
            { duration: thisTurn },
          ),
          effect(
            "borrowed-stun",
            { type: "apply-status", statusId: "stunned" },
            { duration: { type: "status-default" } },
          ),
        ],
        {
          activation: {
            type: "timing",
            eventId: "turn-start",
            choice: "optional",
          },
          costs: [fatigue(2)],
          activationConditions: [
            {
              type: "status",
              statusId: "stunned",
              subject: "self",
              present: false,
            },
          ],
        },
      ),
    ],
  },
  "zoom-optics": {
    abilities: [
      passive("visual-zoom", [
        effect(
          "long-range-perception",
          { type: "skill-modifier", skillId: "perception", amount: fixed(1) },
          {
            duration: permanent,
            conditions: [
              fact("visual-perception-test"),
              {
                type: "comparison",
                left: {
                  type: "reference",
                  source: { type: "context", key: "target-distance-cells" },
                },
                operator: ">",
                right: fixed(10),
              },
            ],
          },
        ),
      ]),
    ],
  },
  "recorder-eye": {
    abilities: [
      passive("record-and-transmit", [
        narrative(
          "visual-recording",
          "Enregistre ce que voit le porteur et peut le transmettre en direct à un allié connecté",
          { liveTransmission: true, recipient: "connected-ally" },
        ),
      ]),
    ],
  },
  "broad-spectrum-eyes": {
    abilities: [
      passive("broad-spectrum-vision", [
        effect(
          "night-vision",
          { type: "vision", mode: "night" },
          { duration: permanent },
        ),
        effect(
          "thermal-vision",
          { type: "vision", mode: "thermal" },
          { duration: permanent },
        ),
      ]),
    ],
  },
  "deep-scan-eyes": {
    abilities: [
      active(
        "deep-scan",
        [
          effect(
            "penetrating-vision",
            { type: "vision", mode: "through-walls-and-doors" },
            { duration: thisTurn },
          ),
          {
            ...narrative(
              "deep-scan-boundaries",
              "Voit à travers les murs et les portes d’1 case d’épaisseur au plus, à 10 cases ou moins ; les personnages vus ainsi ne sont pas Cachés pour lui ; les murs bloquent toujours les attaques",
              {
                maximumThicknessCells: 1,
                rangeCells: 10,
                revealsHiddenForWearer: true,
                attacksBlockedByWalls: true,
              },
            ),
            duration: thisTurn,
          },
        ],
        { costs: [actionCost, fatigue(2)] },
      ),
    ],
  },
  "toxin-filter": {
    abilities: [
      passive("toxin-filtering", [
        effect(
          "end-poisoned",
          { type: "remove-status", statusId: "poisoned" },
          {
            trigger: {
              eventId: "next-turn-end",
              subject: "self",
              conditions: [
                {
                  type: "status",
                  statusId: "poisoned",
                  subject: "self",
                  present: true,
                },
              ],
            },
          },
        ),
      ]),
    ],
  },
  "clot-pump": {
    abilities: [
      passive("accelerated-clotting", [
        effect(
          "bleeding-recovery",
          {
            type: "modify-rule",
            ruleId: "bleeding-levels-recovered-per-turn",
            amount: fixed(2),
          },
          { duration: permanent },
        ),
      ]),
    ],
  },
  "auxiliary-heart": {
    abilities: [
      ability("delay-unconsciousness", {
        activation: {
          type: "triggered",
          eventId: "would-fall-unconscious",
          choice: "unspecified",
        },
        targeting: self,
        limits: [
          {
            id: "auxiliary-heart-once-per-combat",
            uses: 1,
            resetsOn: "combat-end",
          },
        ],
        effects: [
          {
            ...narrative(
              "remain-conscious",
              "Reste conscient jusqu’à la fin de son prochain tour ; s’il n’a pas été soigné d’ici là, il s’effondre",
              { collapseUnlessHealed: true },
            ),
            duration: nextTurnEnd,
          },
        ],
      }),
    ],
  },
  "stasis-core": {
    state: [
      {
        type: "counter",
        id: "stasis-core-uses",
        initial: 1,
        maximum: 1,
        resetsOn: [],
      },
    ],
    abilities: [
      ability("emergency-stasis", {
        activation: {
          type: "triggered",
          eventId: "would-die",
          choice: "automatic",
        },
        targeting: self,
        costs: [
          {
            type: "counter",
            counterId: "stasis-core-uses",
            amount: fixed(1),
            consumeAll: true,
          },
        ],
        effects: [
          narrative(
            "stasis-life-support",
            "Entre en stase à la place : inconscient, il ne subit plus aucun dégât et ne peut être ranimé qu’en clinique ; la stase tient 24 heures, puis il meurt ; le noyau est détruit après usage",
            {
              unconscious: true,
              damageImmune: true,
              revivalLocation: "clinic",
              maximumHours: 24,
              deathOnExpiry: true,
              destroyedAfterUse: true,
            },
          ),
        ],
      }),
    ],
  },
  "chroma-skin": {
    tests: [
      {
        id: "recognize-appearance",
        subject: "observer",
        attributeIds: ["cool"],
        attributeCombination: "sum",
        skillId: "perception",
        difficulty: fixed(2),
        successThreshold: 4,
      },
    ],
    abilities: [
      active("change-appearance", [
        narrative(
          "chromatic-appearance",
          "Change de teinte, de motifs et de tatouages ; reconnaître le porteur à sa seule apparence demande un test de Perception moyen (2 réussites)",
          {
            changes: ["tint", "patterns", "tattoos"],
            recognitionDifficulty: 2,
          },
        ),
      ]),
    ],
  },
  "dermal-weave": {
    abilities: [
      passive("dermal-armor", [
        effect(
          "stacking-armor",
          {
            type: "modifier",
            statId: "armor",
            amount: fixed(1),
            mode: "add",
            scope: "stacks-with-worn-armor",
          },
          { duration: permanent },
        ),
        effect(
          "encumbering",
          { type: "keyword", keywordId: "encumbering" },
          { duration: permanent },
        ),
        effect(
          "visible",
          { type: "keyword", keywordId: "visible" },
          { duration: permanent },
        ),
      ]),
    ],
  },
  "pheromone-glands": {
    abilities: [
      passive("pheromone-influence", [
        effect(
          "nearby-influence",
          { type: "skill-modifier", skillId: "influence", amount: fixed(1) },
          {
            duration: permanent,
            conditions: [
              {
                type: "comparison",
                left: {
                  type: "reference",
                  source: {
                    type: "context",
                    key: "interlocutor-distance-cells",
                  },
                },
                operator: "<=",
                right: fixed(2),
              },
            ],
          },
        ),
      ]),
    ],
  },
  "null-skin": {
    abilities: [
      passive("sensor-invisibility", [
        narrative(
          "ignore-synthetic-detection",
          "Caméras, capteurs, drones, tourelles et scanners ne détectent ni le porteur ni ce qu’il porte ; les êtres vivants le voient normalement",
          {
            coversCarriedEquipment: true,
            livingObserversUnaffected: true,
            detectorKinds: ["camera", "sensor", "drone", "turret", "scanner"],
          },
        ),
      ]),
    ],
  },
  "retractable-blade": {
    integratedWeapon,
    attacks: [
      weapon(
        "retractable-blade-attack",
        "blades",
        1,
        undefined,
        0,
        ["concealable"],
        [
          extraDamage("blade-lightning-damage", 1),
          lightning("blade-lightning-bleeding", 1, {
            type: "apply-status",
            statusId: "bleeding",
            levels: fixed(1),
          }),
        ],
      ),
    ],
  },
  "grip-servo": {
    abilities: [
      passive("resist-disarm", [
        effect(
          "disarm-resistance",
          {
            type: "modifier",
            statId: "attack-dice",
            amount: fixed(2),
            mode: "add",
            scope: "disarm-resistance-test",
          },
          { duration: permanent, conditions: [fact("resist-disarm-test")] },
        ),
      ]),
    ],
  },
  "forearm-gun": {
    integratedWeapon,
    attacks: [
      weapon(
        "forearm-gun-attack",
        "pistols",
        2,
        8,
        0,
        ["concealable"],
        [extraDamage("gun-lightning-damage", 1)],
      ),
    ],
  },
  "reinforced-arms": { abilities: [attributeBonus("muscle")] },
  "cable-arm": {
    attacks: [
      {
        ...weapon("cable-pull-attack", "whips", 0, 8),
        name: "Traction au câble",
        dice: { type: "none" },
        damage: { type: "none" },
        costs: [actionCost, fatigue(2)],
        abilities: [
          ability("cable-pull-on-hit", {
            activation: {
              type: "triggered",
              eventId: "attack-resolved",
              choice: "automatic",
            },
            targeting: { type: "event-target" },
            activationConditions: [
              {
                type: "comparison",
                left: {
                  type: "reference",
                  source: { type: "context", key: "attack-successes" },
                },
                operator: ">=",
                right: fixed(2),
              },
            ],
            effects: [
              effect(
                "pull-adjacent",
                {
                  type: "movement",
                  kind: "pull",
                  distance: {
                    type: "reference",
                    source: {
                      type: "context",
                      key: "distance-to-source-adjacent-cell",
                    },
                  },
                  direction: "toward-source",
                },
                { target: { type: "event-target" } },
              ),
            ],
          }),
        ],
      },
    ],
    abilities: [
      active(
        "cable-climb",
        [
          effect("climb-to-anchor", {
            type: "movement",
            kind: "pull-self-to-anchor",
            distance: {
              type: "reference",
              source: { type: "context", key: "distance-to-selected-anchor" },
            },
            direction: "toward-anchor",
            preventsOpportunityAttacks: true,
          }),
        ],
        {
          costs: [actionCost, fatigue(2)],
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: { type: "cells", distance: fixed(8) },
            lineOfSight: true,
          },
          activationConditions: [fact("target-is-anchor", "target")],
        },
      ),
    ],
  },
  "ram-fist": {
    integratedWeapon,
    attacks: [
      weapon(
        "ram-fist-attack",
        "unarmed",
        5,
        undefined,
        1,
        ["heavy"],
        [
          extraDamage("ram-lightning-damage", 3),
          lightning("ram-lightning-prone", 2, {
            type: "apply-status",
            statusId: "prone",
          }),
        ],
      ),
    ],
    abilities: [
      active(
        "ram-break",
        [
          narrative(
            "break-unarmored-barrier",
            "Défonce une porte, une cloison ou une serrure non blindée adjacente, sans test",
            {
              armored: false,
              requiresTest: false,
              targetKinds: ["door", "partition", "lock"],
            },
          ),
        ],
        {
          costs: [actionCost, fatigue(2)],
          targeting: {
            type: "selected",
            relation: "any",
            count: 1,
            range: { type: "contact" },
          },
          activationConditions: [
            fact("target-is-unarmored-door-partition-or-lock", "target"),
          ],
        },
      ),
    ],
  },
  "spring-heels": {
    abilities: [
      passive("spring-jump", [
        narrative(
          "cross-small-obstacle",
          "Pendant un déplacement, franchit sans test un obstacle ou un vide de 2 cases au plus",
          { maximumCells: 2, requiresTest: false },
        ),
      ]),
    ],
  },
  "sprint-pistons": {
    abilities: [
      active(
        "boost-movement",
        [
          effect(
            "extra-movement-points",
            {
              type: "modifier",
              statId: "movement",
              amount: fixed(2),
              mode: "add",
              scope: "one-movement-action",
            },
            {
              duration: {
                type: "until",
                eventId: "movement-action-end",
                subject: "self",
              },
            },
          ),
        ],
        {
          activation: {
            type: "timing",
            eventId: "movement-action",
            choice: "optional",
          },
          costs: [fatigue(1)],
        },
      ),
    ],
  },
  "blur-legs": {
    abilities: [
      active(
        "single-action-sprint",
        [
          effect(
            "sprint-requirement",
            {
              type: "modify-rule",
              ruleId: "sprint-required-movement-actions",
              amount: fixed(1),
            },
            { duration: thisTurn },
          ),
          effect(
            "sprint-precision",
            {
              type: "modifier",
              statId: "precision",
              amount: fixed(-1),
              mode: "add",
              scope: "attacks-targeting-self",
            },
            {
              duration: nextTurnStart,
              conditions: [fact("movement-action-completed-this-turn")],
            },
          ),
        ],
        {
          activation: {
            type: "unspecified",
            reason: "Moment d’activation non précisé",
          },
          costs: [fatigue(2)],
        },
      ),
    ],
  },
};

export const cyberwareCatalog: CyberwareCatalog = {
  catalogType: "cyberware",
  schemaVersion: 2,
  catalogId: "base-cyberware",
  contentRevision: 3,
  definitions: {
    "data-jack": implant(
      "data-jack",
      "Port de données",
      1,
      1500,
      1,
      "hacking-module",
      "module-de-hacking",
      "Local : +1 dé ; pas de connexion à distance",
      {
        type: "atlas",
        file: "cyberware-modules.webp",
        columns: 3,
        rows: 2,
        index: 0,
      },
      activeMechanics["data-jack"],
    ),
    "subdermal-antenna": implant(
      "subdermal-antenna",
      "Antenne sous-cutanée",
      1,
      2500,
      1,
      "hacking-module",
      "module-de-hacking",
      "Local : +0 dé ; à distance : portée 3, −1 dé",
      {
        type: "atlas",
        file: "cyberware-modules.webp",
        columns: 3,
        rows: 2,
        index: 1,
      },
      activeMechanics["subdermal-antenna"],
    ),
    "neural-interface": implant(
      "neural-interface",
      "Interface neurale",
      2,
      8000,
      1,
      "hacking-module",
      "module-de-hacking",
      "Local : +1 dé ; à distance : portée 6, +0 dé",
      {
        type: "atlas",
        file: "cyberware-modules.webp",
        columns: 3,
        rows: 2,
        index: 2,
      },
      activeMechanics["neural-interface"],
    ),
    "integrated-deck": implant(
      "integrated-deck",
      "Console intégrée",
      2,
      12000,
      1,
      "hacking-module",
      "module-de-hacking",
      "Local : +2 dés ; se connecter en local ne coûte aucune action ; pas de connexion à distance",
      {
        type: "atlas",
        file: "cyberware-modules.webp",
        columns: 3,
        rows: 2,
        index: 3,
      },
      activeMechanics["integrated-deck"],
    ),
    "longwave-core": implant(
      "longwave-core",
      "Noyau à ondes longues",
      3,
      35000,
      1,
      "hacking-module",
      "module-de-hacking",
      "Local : +2 dés ; à distance : portée 15, +1 dé ; ligne de vue non requise contre une cible Marquée",
      {
        type: "atlas",
        file: "cyberware-modules.webp",
        columns: 3,
        rows: 2,
        index: 4,
      },
      activeMechanics["longwave-core"],
    ),
    "mirror-core": implant(
      "mirror-core",
      "Noyau miroir",
      3,
      45000,
      1,
      "hacking-module",
      "module-de-hacking",
      "Local : +1 dé ; à distance : portée 8, +0 dé ; une fois par combat, Réaction : quand vous devriez être Déconnecté, vous restez connecté sur le nœud d’accès, sans action perdue ni fatigue",
      {
        type: "atlas",
        file: "cyberware-modules.webp",
        columns: 3,
        rows: 2,
        index: 5,
      },
      activeMechanics["mirror-core"],
    ),
    "logic-coprocessor": implant(
      "logic-coprocessor",
      "Coprocesseur logique",
      2,
      15000,
      3,
      "head",
      "tete",
      "Mind +1",
      {
        type: "atlas",
        file: "cyberware-head.webp",
        columns: 3,
        rows: 2,
        index: 0,
      },
      activeMechanics["logic-coprocessor"],
    ),
    "split-mind": implant(
      "split-mind",
      "Double conscience",
      3,
      60000,
      3,
      "head",
      "tete",
      "Une fois par tour, 2 fatigue : le porteur gagne 1 point d’action utilisable uniquement sur le réseau, pour se déplacer vers un nœud ou agir sur un nœud",
      {
        type: "atlas",
        file: "cyberware-head.webp",
        columns: 3,
        rows: 2,
        index: 1,
      },
      activeMechanics["split-mind"],
    ),
    "reflex-trigger": implant(
      "reflex-trigger",
      "Déclencheur réflexe",
      1,
      2500,
      1,
      "head",
      "tete",
      "+1 à l’Initiative",
      {
        type: "atlas",
        file: "cyberware-head.webp",
        columns: 3,
        rows: 2,
        index: 2,
      },
      activeMechanics["reflex-trigger"],
    ),
    "wired-reflexes": implant(
      "wired-reflexes",
      "Réflexes câblés",
      2,
      10000,
      2,
      "head",
      "tete",
      "Une fois par tour, 1 fatigue : le porteur récupère son point de réaction dépensé",
      {
        type: "atlas",
        file: "cyberware-head.webp",
        columns: 3,
        rows: 2,
        index: 3,
      },
      activeMechanics["wired-reflexes"],
    ),
    "synaptic-tuning": implant(
      "synaptic-tuning",
      "Affinage synaptique",
      2,
      15000,
      3,
      "head",
      "tete",
      "Finesse +1",
      {
        type: "atlas",
        file: "cyberware-head.webp",
        columns: 3,
        rows: 2,
        index: 4,
      },
      activeMechanics["synaptic-tuning"],
    ),
    "borrowed-time-node": implant(
      "borrowed-time-node",
      "Nœud d’anticipation",
      3,
      70000,
      3,
      "head",
      "tete",
      "Au début de son tour, 2 fatigue : le porteur gagne 1 point d’action ce tour et devient Sonné ; inutilisable tant qu’il est Sonné",
      {
        type: "atlas",
        file: "cyberware-head.webp",
        columns: 3,
        rows: 2,
        index: 5,
      },
      activeMechanics["borrowed-time-node"],
    ),
    "zoom-optics": implant(
      "zoom-optics",
      "Optiques à zoom",
      1,
      1000,
      1,
      "eyes",
      "yeux",
      "+1 dé aux tests de Perception visuels au-delà de 10 cases",
      {
        type: "atlas",
        file: "cyberware-eyes.webp",
        columns: 2,
        rows: 2,
        index: 0,
      },
      activeMechanics["zoom-optics"],
    ),
    "recorder-eye": implant(
      "recorder-eye",
      "Œil enregistreur",
      1,
      2000,
      1,
      "eyes",
      "yeux",
      "Enregistre ce que voit le porteur et peut le transmettre en direct à un allié connecté",
      {
        type: "atlas",
        file: "cyberware-eyes.webp",
        columns: 2,
        rows: 2,
        index: 1,
      },
      activeMechanics["recorder-eye"],
    ),
    "broad-spectrum-eyes": implant(
      "broad-spectrum-eyes",
      "Yeux à spectre large",
      2,
      9000,
      2,
      "eyes",
      "yeux",
      "Vision nocturne et vision thermique",
      {
        type: "atlas",
        file: "cyberware-eyes.webp",
        columns: 2,
        rows: 2,
        index: 2,
      },
      activeMechanics["broad-spectrum-eyes"],
    ),
    "deep-scan-eyes": implant(
      "deep-scan-eyes",
      "Yeux à balayage profond",
      3,
      45000,
      3,
      "eyes",
      "yeux",
      "1 action, 2 fatigue : jusqu’à la fin de son tour, le porteur voit à travers les murs et les portes d’1 case d’épaisseur au plus, à 10 cases ou moins ; les personnages vus ainsi ne sont pas Cachés pour lui ; les murs bloquent toujours les attaques",
      {
        type: "atlas",
        file: "cyberware-eyes.webp",
        columns: 2,
        rows: 2,
        index: 3,
      },
      activeMechanics["deep-scan-eyes"],
    ),
    "toxin-filter": implant(
      "toxin-filter",
      "Filtre à toxines",
      1,
      1200,
      1,
      "torso",
      "torse",
      "Empoisonné prend fin à la fin du prochain tour du porteur, sans soin",
      {
        type: "atlas",
        file: "cyberware-torso.webp",
        columns: 3,
        rows: 3,
        index: 0,
      },
      activeMechanics["toxin-filter"],
    ),
    "clot-pump": implant(
      "clot-pump",
      "Pompe à coagulant",
      1,
      1000,
      1,
      "torso",
      "torse",
      "Saignement baisse de 2 niveaux par tour au lieu de 1",
      {
        type: "atlas",
        file: "cyberware-torso.webp",
        columns: 3,
        rows: 3,
        index: 1,
      },
      activeMechanics["clot-pump"],
    ),
    "auxiliary-heart": implant(
      "auxiliary-heart",
      "Cœur auxiliaire",
      2,
      12000,
      2,
      "torso",
      "torse",
      "Une fois par combat : quand le porteur devrait tomber inconscient, il reste conscient jusqu’à la fin de son prochain tour ; s’il n’a pas été soigné d’ici là, il s’effondre",
      {
        type: "atlas",
        file: "cyberware-torso.webp",
        columns: 3,
        rows: 3,
        index: 2,
      },
      activeMechanics["auxiliary-heart"],
    ),
    "stasis-core": implant(
      "stasis-core",
      "Noyau de stase",
      3,
      50000,
      3,
      "torso",
      "torse",
      "Quand le porteur devrait mourir, il entre en stase à la place : inconscient, il ne subit plus aucun dégât et ne peut être ranimé qu’en clinique ; la stase tient 24 heures, puis il meurt ; le noyau est détruit après usage",
      {
        type: "atlas",
        file: "cyberware-torso.webp",
        columns: 3,
        rows: 3,
        index: 3,
      },
      activeMechanics["stasis-core"],
    ),
    "chroma-skin": implant(
      "chroma-skin",
      "Peau chromatique",
      1,
      2000,
      1,
      "torso",
      "torse",
      "1 action : change de teinte, de motifs et de tatouages ; reconnaître le porteur à sa seule apparence demande un test de Perception moyen (2 réussites)",
      {
        type: "atlas",
        file: "cyberware-torso.webp",
        columns: 3,
        rows: 3,
        index: 4,
      },
      activeMechanics["chroma-skin"],
    ),
    "dermal-weave": implant(
      "dermal-weave",
      "Derme tressé",
      2,
      15000,
      3,
      "torso",
      "torse",
      "Armure 1, cumulée avec l’armure portée (seul bonus d’armure du jeu) ; Encombrante ; visible",
      {
        type: "atlas",
        file: "cyberware-torso.webp",
        columns: 3,
        rows: 3,
        index: 5,
      },
      activeMechanics["dermal-weave"],
    ),
    "pheromone-glands": implant(
      "pheromone-glands",
      "Glandes à phéromones",
      2,
      8000,
      2,
      "torso",
      "torse",
      "+1 dé aux tests d’Influence face à un interlocuteur à 2 cases ou moins",
      {
        type: "atlas",
        file: "cyberware-torso.webp",
        columns: 3,
        rows: 3,
        index: 6,
      },
      activeMechanics["pheromone-glands"],
    ),
    "null-skin": implant(
      "null-skin",
      "Derme d’effacement",
      3,
      55000,
      3,
      "torso",
      "torse",
      "Caméras, capteurs, drones, tourelles et scanners ne détectent ni le porteur ni ce qu’il porte ; les êtres vivants le voient normalement",
      {
        type: "atlas",
        file: "cyberware-torso.webp",
        columns: 3,
        rows: 3,
        index: 7,
      },
      activeMechanics["null-skin"],
    ),
    "retractable-blade": implant(
      "retractable-blade",
      "Lame rétractable",
      1,
      1500,
      1,
      "arms",
      "bras",
      "Arme intégrée : Blades, contact, 1 dé d’effet ; Dissimulable ; ⚡ +1 dégât ; ⚡ Saignement 1",
      {
        type: "atlas",
        file: "cyberware-arms-v2.webp",
        columns: 3,
        rows: 2,
        index: 0,
      },
      activeMechanics["retractable-blade"],
    ),
    "grip-servo": implant(
      "grip-servo",
      "Poigne asservie",
      1,
      800,
      1,
      "arms",
      "bras",
      "+2 dés au test pour résister à un Désarmement",
      {
        type: "atlas",
        file: "cyberware-arms-v2.webp",
        columns: 3,
        rows: 2,
        index: 1,
      },
      activeMechanics["grip-servo"],
    ),
    "forearm-gun": implant(
      "forearm-gun",
      "Pistolet d’avant-bras",
      2,
      7000,
      2,
      "arms",
      "bras",
      "Arme intégrée : Pistols, portée 8, 2 dés d’effets ; Dissimulable ; ⚡ +1 dégât",
      {
        type: "atlas",
        file: "cyberware-arms-v2.webp",
        columns: 3,
        rows: 2,
        index: 2,
      },
      activeMechanics["forearm-gun"],
    ),
    "reinforced-arms": implant(
      "reinforced-arms",
      "Bras renforcés",
      2,
      14000,
      3,
      "arms",
      "bras",
      "Muscle +1",
      {
        type: "atlas",
        file: "cyberware-arms-v2.webp",
        columns: 3,
        rows: 2,
        index: 3,
      },
      activeMechanics["reinforced-arms"],
    ),
    "cable-arm": implant(
      "cable-arm",
      "Bras à câble",
      3,
      30000,
      3,
      "arms",
      "bras",
      "1 action, 2 fatigue, au choix : le porteur se hisse jusqu’à un point d’ancrage en ligne de vue à 8 cases ou moins, sans provoquer d’attaque d’opportunité ; ou il fait une attaque sans dégâts (Whips, portée 8) : 2 réussites, la cible est tirée sur une case adjacente au porteur",
      {
        type: "atlas",
        file: "cyberware-arms-v2.webp",
        columns: 3,
        rows: 2,
        index: 4,
      },
      activeMechanics["cable-arm"],
    ),
    "ram-fist": implant(
      "ram-fist",
      "Poing-bélier",
      3,
      35000,
      3,
      "arms",
      "bras",
      "Arme intégrée : Unarmed, contact, 5 dés d’effets ; Lourde ; Perforant 1 ; ⚡ +3 dégâts ; ⚡⚡ À terre ; 1 action, 2 fatigue : défonce une porte, une cloison ou une serrure non blindée adjacente, sans test",
      {
        type: "atlas",
        file: "cyberware-arms-v2.webp",
        columns: 3,
        rows: 2,
        index: 5,
      },
      activeMechanics["ram-fist"],
    ),
    "spring-heels": implant(
      "spring-heels",
      "Talons à ressort",
      1,
      1800,
      1,
      "legs",
      "jambes",
      "Pendant un déplacement, le porteur franchit sans test un obstacle ou un vide de 2 cases au plus",
      {
        type: "atlas",
        file: "cyberware-legs.webp",
        columns: 3,
        rows: 1,
        index: 0,
      },
      activeMechanics["spring-heels"],
    ),
    "sprint-pistons": implant(
      "sprint-pistons",
      "Pistons de course",
      2,
      6000,
      2,
      "legs",
      "jambes",
      "1 fatigue : une action de déplacement donne +2 points de déplacement",
      {
        type: "atlas",
        file: "cyberware-legs.webp",
        columns: 3,
        rows: 1,
        index: 1,
      },
      activeMechanics["sprint-pistons"],
    ),
    "blur-legs": implant(
      "blur-legs",
      "Jambes fulgurantes",
      3,
      40000,
      3,
      "legs",
      "jambes",
      "2 fatigue : ce tour, une seule action de déplacement suffit pour bénéficier du Sprint (−1 en précision pour les attaques qui visent le porteur, jusqu’au début de son prochain tour)",
      {
        type: "atlas",
        file: "cyberware-legs.webp",
        columns: 3,
        rows: 1,
        index: 2,
      },
      activeMechanics["blur-legs"],
    ),
  },
};
