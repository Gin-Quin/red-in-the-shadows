import { array, object, optional, type InferType } from "@gin-quin/codec";
import { definitionReferenceSchema } from "./ids";

/** Valeurs de template ; les machines peuvent ne pas posséder de Will. */
export const attributeBlockSchema = object({
  muscle: "uint",
  finesse: "uint",
  grit: "uint",
  mind: "uint",
  will: optional("uint"),
  cool: "uint",
  magic: "uint",
});
export const playerAttributeBlockSchema = object({
  muscle: "uint",
  finesse: "uint",
  grit: "uint",
  mind: "uint",
  will: "uint",
  cool: "uint",
  magic: "uint",
});
export const skillRanksSchema = array(
  object({ skillId: "string", rank: "uint" }),
);
export const specializationRanksSchema = array(
  object({ specializationId: "string", rank: "uint" }),
);
export const fixedCharacterProfileSchema = object({
  health: "uint",
  armor: "uint",
  dodge: "uint",
  movement: "uint",
  initiative: "int",
  fatigue: optional("uint"),
  metal: "uint",
  firewall: "int",
  movementMode: optional("string"),
});
/** Identité d’une future instance, distincte de l’ID/révision de sa définition. */
export const definitionInstanceReferenceSchema = object({
  instanceId: "string",
  definition: definitionReferenceSchema,
});
export type AttributeBlock = InferType<typeof attributeBlockSchema>;
export type PlayerAttributeBlock = InferType<typeof playerAttributeBlockSchema>;
export type FixedCharacterProfile = InferType<
  typeof fixedCharacterProfileSchema
>;
export type DefinitionInstanceReference = InferType<
  typeof definitionInstanceReferenceSchema
>;
