import { array, object, optional, type InferType } from "@gin-quin/codec";
import {
  attackProfileSchema,
  conditionSchema,
  createCatalogCodec,
  definitionFields,
  numericValueSchema,
  requirementAlternativesSchema,
  ruleEffectSchema,
  targetingSchema,
} from "../shared";

/**
 * A technique describes changes to an existing attack, never a replacement weapon.
 * Omitted weapon parameters (range, pool, damage, keywords and lightning abilities)
 * remain inherited, including restrictions such as Heavy and automatic-fire rules.
 * These plans are data for a future resolver, not an implementation of combat.
 */
export const techniqueAttackPlanSchema = object({
  id: "string",
  base: "string",
  skillId: optional("string"),
  specializationId: optional("string"),
  weaponSelection: "string",
  fallbackProfile: optional(attackProfileSchema),
  count: numericValueSchema,
  targeting: targetingSchema,
  rollMode: "string",
  damageMode: "string",
  effectDiceMode: "string",
  lightningAbilitiesMode: "string",
  requiredConditions: array(conditionSchema),
  effects: array(ruleEffectSchema),
  oncePerTargetPerActivation: "boolean",
});

export const techniqueDefinitionSchema = object({
  ...definitionFields,
  /** All common requirements AND one of these alternatives, when present. */
  requirementAlternatives: requirementAlternativesSchema,
  style: optional("string"),
  attacks: array(techniqueAttackPlanSchema),
});

export type TechniqueDefinition = InferType<typeof techniqueDefinitionSchema>;
export type TechniqueAttackPlan = InferType<typeof techniqueAttackPlanSchema>;
export const techniquesCatalogCodec = createCatalogCodec(
  "techniques",
  techniqueDefinitionSchema,
);
export type TechniquesCatalog = ReturnType<
  typeof techniquesCatalogCodec.decode
>;
