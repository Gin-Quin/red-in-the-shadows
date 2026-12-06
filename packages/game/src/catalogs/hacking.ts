import {
  array,
  object,
  optional,
  union,
  type InferType,
} from "@gin-quin/codec";
import {
  attackProfileSchema,
  createCatalogCodec,
  definitionFields,
  numericValueSchema,
  ruleEffectSchema,
  testSchema,
} from "../shared";

/** Résolution commune aux scripts, aux Spectres et aux Traps. */
const resolutionSchema = object({
  successThreshold: "uint",
  sixSuccesses: "uint",
  minimumDice: "uint",
  defense: "string",
  armor: "string",
  ignoresDodge: "boolean",
  ignoresCover: "boolean",
  ignoresDefensiveMode: "boolean",
  ignoresSprint: "boolean",
  fatigueOverflowToHealth: "boolean",
  separateRollPerTarget: "boolean",
});
const combatFields = {
  attacks: array(attackProfileSchema),
  tests: array(testSchema),
  attackResolution: optional(resolutionSchema),
};
export const hackingDefinitionSchema = union({
  tagName: "kind",
  tagType: "string",
  variants: {
    script: {
      ...definitionFields,
      ...combatFields,
      specializationId: "string",
    },
    node: {
      ...definitionFields,
      role: "string",
      blocksPassage: "boolean",
      difficultyBonus: "uint",
    },
    security: {
      ...definitionFields,
      level: "uint",
      dice: "uint",
      integrity: "uint",
      firewall: "uint",
      defaultDifficulty: "uint",
      coreDifficulty: "uint",
    },
    spectre: {
      ...definitionFields,
      ...combatFields,
      securityLevel: "uint",
      integrity: "uint",
      firewall: "uint",
      archetype: "string",
      responseText: "string",
    },
    trap: {
      ...definitionFields,
      ...combatFields,
      securityLevel: "uint",
      firewall: "uint",
      archetype: "string",
      responseText: "string",
    },
    protocol: {
      ...definitionFields,
      ...combatFields,
      values: array(object({ id: "string", value: numericValueSchema })),
      rules: array(ruleEffectSchema),
    },
  },
});
export type HackingDefinition = InferType<typeof hackingDefinitionSchema>;
export type HackingScript = Extract<HackingDefinition, { kind: "script" }>;
export const hackingCatalogCodec = createCatalogCodec(
  "hacking",
  hackingDefinitionSchema,
);
export type HackingCatalog = Parameters<typeof hackingCatalogCodec.encode>[0];
