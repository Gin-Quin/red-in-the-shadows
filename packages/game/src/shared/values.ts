import {
  array,
  object,
  optional,
  union,
  type InferType,
} from "@gin-quin/codec";

export const numericSourceSchema = union("string", {
  attribute: { attributeId: "string", subject: "string" },
  "highest-attribute": { attributeIds: array("string"), subject: "string" },
  skill: { skillId: "string", subject: "string" },
  specialization: { specializationId: "string", subject: "string" },
  stat: { statId: "string", subject: "string" },
  context: { key: "string" },
  counter: { counterId: "string", subject: "string" },
});

/** (base + somme des termes) / divisor, puis arrondi explicite si demandé. */
export const numericValueSchema = union("string", {
  fixed: { value: "int" },
  reference: { source: numericSourceSchema },
  formula: {
    base: "int",
    terms: array(object({ source: numericSourceSchema, coefficient: "int" })),
    divisor: optional("uint"),
    rounding: optional("string"),
  },
  unspecified: { reason: "string" },
});
export type NumericValue = InferType<typeof numericValueSchema>;
export const fixed = (value: number): NumericValue => ({
  type: "fixed",
  value,
});

export const requirementSchema = union("string", {
  attribute: { attributeId: "string", minimum: "uint" },
  skill: { skillId: "string", minimum: "uint" },
  specialization: { specializationId: "string", minimum: "uint" },
  keyword: { keywordId: "string" },
  condition: { conditionId: "string" },
  unspecified: { reason: "string" },
});
/** Chaque groupe interne est AND, les groupes externes sont OR. */
export const requirementAlternativesSchema = array(array(requirementSchema));

export const testSchema = object({
  id: "string",
  subject: "string",
  attributeIds: array("string"),
  attributeCombination: "string",
  skillId: optional("string"),
  specializationId: optional("string"),
  bonusDice: optional(numericValueSchema),
  difficulty: numericValueSchema,
  successThreshold: optional("uint"),
});
export type RuleTest = InferType<typeof testSchema>;
