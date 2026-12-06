import { array, object, optional, record, union } from "@gin-quin/codec";
import {
  definitionFields,
  numericValueSchema,
  durationSchema,
  createCatalogCodec,
} from "../shared";
export const coreDefinitionSchema = union("string", {
  attribute: { ...definitionFields, attributeId: "string", initial: "uint" },
  skill: {
    ...definitionFields,
    skillId: "string",
    attributeIds: array("string"),
    combination: "string",
  },
  specialization: {
    ...definitionFields,
    specializationId: "string",
    skillId: "string",
  },
  status: {
    ...definitionFields,
    statusId: "string",
    stackable: "boolean",
    duration: durationSchema,
  },
  stat: {
    ...definitionFields,
    statId: "string",
    formula: numericValueSchema,
    roll: optional(object({ count: "uint", sides: "uint" })),
  },
  keyword: {
    ...definitionFields,
    keywordId: "string",
    parameters: record(numericValueSchema),
  },
  rule: { ...definitionFields, value: numericValueSchema },
});
export const coreCatalogCodec = createCatalogCodec(
  "core",
  coreDefinitionSchema,
);
export type CoreCatalog = ReturnType<typeof coreCatalogCodec.decode>;
