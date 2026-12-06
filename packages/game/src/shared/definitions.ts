import {
  array,
  object,
  optional,
  union,
  type InferType,
} from "@gin-quin/codec";
import { definitionReferenceSchema } from "./ids";
import { abilitySchema, stateDeclarationSchema } from "./abilities";
import { requirementSchema } from "./values";

export const illustrationSchema = union("string", {
  atlas: { file: "string", columns: "uint", rows: "uint", index: "uint" },
  asset: { assetId: "string", version: "uint" },
});

/** Pas de mise en page ni d’obligation de figurer dans le livre. */
export const definitionFields = {
  id: "string",
  revision: "uint",
  name: "string",
  tier: optional("uint"),
  rulesText: "string",
  source: object({ chapter: "string", section: "string" }),
  references: array(definitionReferenceSchema),
  requirements: array(requirementSchema),
  abilities: array(abilitySchema),
  state: array(stateDeclarationSchema),
  unresolved: array("string"),
  illustration: optional(illustrationSchema),
} as const;

const baseDefinitionSchema = object(definitionFields);
export type BaseDefinition = InferType<typeof baseDefinitionSchema>;
export function definition(
  id: string,
  name: string,
  source: BaseDefinition["source"],
  options: Partial<Omit<BaseDefinition, "id" | "name" | "source">> = {},
): BaseDefinition {
  return {
    id,
    revision: 1,
    name,
    rulesText: "",
    source,
    references: [],
    requirements: [],
    abilities: [],
    state: [],
    unresolved: [],
    ...options,
  };
}
