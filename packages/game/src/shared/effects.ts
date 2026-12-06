import {
  array,
  object,
  optional,
  record,
  union,
  type InferType,
} from "@gin-quin/codec";
import { definitionReferenceSchema } from "./ids";
import { numericValueSchema, testSchema } from "./values";
import {
  conditionSchema,
  durationSchema,
  targetingSchema,
  triggerSchema,
} from "./targeting";

/** Paramètres inspectables d’une règle dont l’arbitrage reste explicite. */
export const adjudicationParameterSchema = union("string", {
  number: { value: "float64" },
  text: { value: "string" },
  boolean: { value: "boolean" },
  texts: { values: array("string") },
  reference: { value: definitionReferenceSchema },
  test: { value: testSchema },
});

export const operationSchema = union("string", {
  damage: {
    amount: numericValueSchema,
    resourceId: "string",
    ignoresArmor: "boolean",
  },
  heal: {
    amount: numericValueSchema,
    resourceId: "string",
    maximum: optional(numericValueSchema),
  },
  "inflict-fatigue": {
    amount: numericValueSchema,
    overflowToHealth: "boolean",
  },
  "apply-status": {
    statusId: "string",
    levels: optional(numericValueSchema),
    strength: optional(numericValueSchema),
  },
  "remove-status": { statusId: "string", levels: optional(numericValueSchema) },
  "remove-status-choice": {
    statusIds: array("string"),
    count: "uint",
    levels: optional(numericValueSchema),
  },
  "prevent-status": { statusId: "string" },
  modifier: {
    statId: "string",
    amount: numericValueSchema,
    mode: "string",
    scope: optional("string"),
  },
  "attribute-modifier": { attributeId: "string", amount: numericValueSchema },
  "skill-modifier": { skillId: "string", amount: numericValueSchema },
  keyword: { keywordId: "string", amount: optional(numericValueSchema) },
  movement: {
    kind: "string",
    distance: numericValueSchema,
    direction: "string",
    preventsOpportunityAttacks: optional("boolean"),
  },
  teleport: {
    destination: "string",
    maximumDistance: optional(numericValueSchema),
    requiresFreeCell: "boolean",
    preventsOpportunityAttacks: optional("boolean"),
  },
  "modify-rule": {
    ruleId: "string",
    amount: optional(numericValueSchema),
    enabled: optional("boolean"),
  },
  vision: { mode: "string" },
  "counter-change": {
    counterId: "string",
    amount: numericValueSchema,
    mode: "string",
  },
  "set-position": { stateId: "string", position: "string" },
  "bind-instance": { bindingId: "string", selection: "string" },
  summon: { creature: definitionReferenceSchema, count: "uint" },
  "grant-action": {
    actionIds: array("string"),
    immediate: "boolean",
    spendsTargetActions: "boolean",
  },
  "perform-test": { test: testSchema },
  /** Règle non automatisée : explicite et visible, sans inventer sa résolution. */
  adjudicate: {
    handlerId: "string",
    instruction: "string",
    references: array(definitionReferenceSchema),
    parameters: optional(record(adjudicationParameterSchema)),
  },
});

export const ruleEffectSchema = object({
  id: "string",
  target: targetingSchema,
  duration: durationSchema,
  trigger: optional(triggerSchema),
  conditions: array(conditionSchema),
  operation: operationSchema,
  onExpire: array(operationSchema),
  endsOn: array(object({ eventId: "string", subject: "string" })),
});
export type RuleOperation = InferType<typeof operationSchema>;
export type RuleEffect = InferType<typeof ruleEffectSchema>;

export function effect(
  id: string,
  operation: RuleOperation,
  options: Partial<Omit<RuleEffect, "id" | "operation">> = {},
): RuleEffect {
  return {
    id,
    target: { type: "self" },
    duration: { type: "immediate" },
    conditions: [],
    operation,
    onExpire: [],
    endsOn: [],
    ...options,
  };
}
