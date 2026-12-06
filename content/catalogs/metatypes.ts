import type {
  MetatypeDefinition,
  MetatypesCatalog,
} from "../../packages/game/src/catalogs/metatypes";
import {
  ability,
  definition,
  effect,
  fixed,
  self,
  type RuleAbility,
  type RuleEffect,
} from "../../packages/game/src/shared";

const permanent = { type: "permanent" } as const;
const attributeCostReference = {
  catalogType: "core",
  definitionId: "rule:attribute-rank-cost-multiplier",
  revision: 1,
};
const attributePurchase: MetatypeDefinition["attributePurchase"] = {
  initialPurchasedRank: 1,
  displayedRankMinimum: 1,
  modifierAppliesTo: "purchased-rank",
  creationCostBasis: "purchased-rank",
};
const passive = (id: string, effects: RuleEffect[]): RuleAbility =>
  ability(id, { activation: { type: "passive" }, targeting: self, effects });
const attributeModifier = (
  id: string,
  attributeId: string,
  amount: number,
): RuleEffect =>
  effect(
    id,
    { type: "attribute-modifier", attributeId, amount: fixed(amount) },
    { duration: permanent },
  );
const vision = (id: string, mode: string): RuleAbility =>
  passive(id, [effect(id, { type: "vision", mode }, { duration: permanent })]);
const health = (id: string, amount: number): RuleAbility =>
  passive(id, [
    effect(
      id,
      {
        type: "modifier",
        statId: "max-health",
        mode: "add",
        amount: fixed(amount),
      },
      { duration: permanent },
    ),
  ]);
const narrative = (id: string, instruction: string): RuleAbility =>
  passive(id, [
    effect(
      id,
      { type: "adjudicate", handlerId: id, instruction, references: [] },
      { duration: permanent },
    ),
  ]);

export const metatypesCatalog: MetatypesCatalog = {
  catalogType: "metatypes",
  schemaVersion: 1,
  catalogId: "base-metatypes",
  contentRevision: 1,
  definitions: {
    human: {
      ...definition(
        "human",
        "Humain",
        { chapter: "metahumains", section: "humain" },
        { references: [{ ...attributeCostReference }] },
      ),
      creationCost: 0,
      attributePurchase: { ...attributePurchase },
    },
    elf: {
      ...definition(
        "elf",
        "Elfe",
        { chapter: "metahumains", section: "elfe" },
        {
          references: [{ ...attributeCostReference }],
          abilities: [
            passive("metatype-attributes", [
              attributeModifier("finesse-bonus", "finesse", 1),
              attributeModifier("grit-penalty", "grit", -1),
            ]),
            vision("night-vision", "night"),
            narrative("longevity", "longévité (plusieurs siècles)"),
          ],
        },
      ),
      creationCost: 10,
      attributePurchase: { ...attributePurchase },
    },
    dwarf: {
      ...definition(
        "dwarf",
        "Nain",
        { chapter: "metahumains", section: "nain" },
        {
          references: [{ ...attributeCostReference }],
          abilities: [
            passive("metatype-attributes", [
              attributeModifier("grit-bonus", "grit", 1),
              attributeModifier("finesse-penalty", "finesse", -1),
            ]),
            health("maximum-health-bonus", 2),
            vision("thermal-vision", "thermal"),
            ability("poison-expiry", {
              activation: {
                type: "triggered",
                eventId: "status-duration-elapsed",
                choice: "automatic",
              },
              targeting: self,
              activationConditions: [
                {
                  type: "status",
                  statusId: "poisoned",
                  subject: "self",
                  present: true,
                },
                {
                  type: "comparison",
                  left: {
                    type: "reference",
                    source: { type: "context", key: "poisoned-elapsed-turns" },
                  },
                  operator: ">=",
                  right: fixed(3),
                },
              ],
              effects: [
                effect("end-poisoned", {
                  type: "remove-status",
                  statusId: "poisoned",
                }),
              ],
              unresolved: [
                "L’ancre et l’instant de fin des trois tours ne sont pas précisés.",
              ],
            }),
          ],
          unresolved: [
            "L’ancre et l’instant de fin des trois tours d’Empoisonné ne sont pas précisés.",
          ],
        },
      ),
      creationCost: 10,
      attributePurchase: { ...attributePurchase },
      poisonExpiry: {
        id: "poison-expiry",
        statusId: "poisoned",
        afterTurns: 3,
        requiresHealing: false,
        timing: {
          type: "unspecified",
          reason:
            "L’ancre et l’instant de fin des trois tours ne sont pas précisés.",
        },
      },
    },
    ork: {
      ...definition(
        "ork",
        "Ork",
        { chapter: "metahumains", section: "ork" },
        {
          references: [{ ...attributeCostReference }],
          abilities: [
            passive("metatype-attributes", [
              attributeModifier("muscle-bonus", "muscle", 1),
              attributeModifier("mind-penalty", "mind", -1),
            ]),
            vision("night-vision", "night"),
            ability("breathe-healing", {
              activation: {
                type: "triggered",
                eventId: "breathe",
                choice: "automatic",
              },
              targeting: self,
              effects: [
                effect("breathe-health", {
                  type: "heal",
                  resourceId: "health",
                  amount: fixed(1),
                }),
              ],
            }),
          ],
        },
      ),
      creationCost: 10,
      attributePurchase: { ...attributePurchase },
    },
    troll: {
      ...definition(
        "troll",
        "Troll",
        { chapter: "metahumains", section: "troll" },
        {
          references: [{ ...attributeCostReference }],
          abilities: [
            passive("metatype-attributes", [
              attributeModifier("grit-bonus", "grit", 1),
              attributeModifier("mind-penalty", "mind", -1),
            ]),
            health("maximum-health-bonus", 3),
            vision("thermal-vision", "thermal"),
            narrative("large-size", "grande taille"),
          ],
        },
      ),
      creationCost: 10,
      attributePurchase: { ...attributePurchase },
    },
  },
};
