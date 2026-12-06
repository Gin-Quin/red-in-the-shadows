import {
  array,
  object,
  optional,
  union,
  type InferType,
} from "@gin-quin/codec";
import { abilitySchema, costSchema } from "./abilities";
import { numericValueSchema } from "./values";
import { rangeSchema, targetingSchema } from "./targeting";
import { ruleEffectSchema } from "./effects";

export const attackPoolSchema = union("string", {
  calculated: {
    attributeIds: array("string"),
    attributeCombination: "string",
    skillId: "string",
    specializationId: optional("string"),
    bonus: optional(numericValueSchema),
  },
  fixed: { dice: "uint" },
});
export const attackProfileSchema = object({
  id: "string",
  name: "string",
  pool: attackPoolSchema,
  range: rangeSchema,
  targeting: targetingSchema,
  dice: union("string", {
    none: {},
    effects: { count: "uint" },
    power: { count: "uint" },
  }),
  damage: union("string", {
    none: {},
    successes: { resourceId: "string", bonus: numericValueSchema },
    fixed: { resourceId: "string", amount: numericValueSchema },
  }),
  piercing: "uint",
  precision: "int",
  keywords: array(
    object({ keywordId: "string", amount: optional(numericValueSchema) }),
  ),
  costs: array(costSchema),
  abilities: array(abilitySchema),
  rulesText: "string",
});
export type AttackProfile = InferType<typeof attackProfileSchema>;

/** Une technique peut modifier une attaque héritée sans inventer ses valeurs. */
export const attackPlanSchema = union("string", {
  inherited: {
    id: "string",
    base: "string",
    attackCount: "uint",
    targeting: optional(targetingSchema),
    effects: array(ruleEffectSchema),
    rulesText: "string",
  },
  fixed: { profile: attackProfileSchema },
});
