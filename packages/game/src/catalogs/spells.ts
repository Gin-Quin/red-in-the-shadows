import { array, object, optional, type InferType } from "@gin-quin/codec";
import {
  attackProfileSchema,
  createCatalogCodec,
  definitionFields,
  durationSchema,
  rangeSchema,
  testSchema,
} from "../shared";

/** Première version de stockage ; les objets restent indépendants de tout état live. */
export const spellDefinitionSchema = object({
  ...definitionFields,
  kind: "string",
  specializationId: "string",
  fatigue: "uint",
  range: rangeSchema,
  powerful: "boolean",
  resolution: "string",
  duration: optional(durationSchema),
  counterpartText: optional("string"),
  attacks: array(attackProfileSchema),
  tests: array(testSchema),
});
export type SpellDefinition = InferType<typeof spellDefinitionSchema>;
export const spellsCatalogCodec = createCatalogCodec(
  "spells",
  spellDefinitionSchema,
);
export type SpellsCatalog = Parameters<typeof spellsCatalogCodec.encode>[0];
