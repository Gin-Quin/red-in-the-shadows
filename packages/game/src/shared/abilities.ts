import {
  array,
  object,
  optional,
  union,
  type InferType,
} from "@gin-quin/codec";
import { conditionSchema, targetingSchema } from "./targeting";
import { numericValueSchema } from "./values";
import { ruleEffectSchema } from "./effects";

export const costSchema = union("string", {
  "action-points": { amount: "uint" },
  "reaction-points": { amount: "uint" },
  fatigue: { amount: numericValueSchema, overflow: "string" },
  lightning: { amount: "uint" },
  counter: {
    counterId: "string",
    amount: optional(numericValueSchema),
    consumeAll: "boolean",
  },
});
export const activationSchema = union("string", {
  passive: {},
  action: {},
  reaction: { eventId: "string" },
  free: {},
  triggered: { eventId: "string", choice: "string" },
  timing: { eventId: "string", choice: "string" },
  unspecified: { reason: "string" },
});
export const stateDeclarationSchema = union("string", {
  counter: {
    id: "string",
    initial: "uint",
    maximum: optional("uint"),
    resetsOn: array("string"),
  },
  position: { id: "string", maximum: "uint" },
  "instance-binding": { id: "string", purpose: "string" },
});
export const abilitySchema = object({
  id: "string",
  name: optional("string"),
  rulesText: "string",
  activation: activationSchema,
  costs: array(costSchema),
  activationConditions: array(conditionSchema),
  targeting: targetingSchema,
  limits: array(object({ id: "string", uses: "uint", resetsOn: "string" })),
  effects: array(ruleEffectSchema),
  unresolved: array("string"),
});
export type RuleAbility = InferType<typeof abilitySchema>;
export type RuleCost = InferType<typeof costSchema>;
export type StateDeclaration = InferType<typeof stateDeclarationSchema>;

export function ability(
  id: string,
  options: Partial<Omit<RuleAbility, "id">> = {},
): RuleAbility {
  return {
    id,
    rulesText: "",
    activation: {
      type: "unspecified",
      reason: "Type d’utilisation non précisé",
    },
    costs: [],
    activationConditions: [],
    targeting: { type: "unspecified", reason: "Cible non précisée" },
    limits: [],
    effects: [],
    unresolved: [],
    ...options,
  };
}
