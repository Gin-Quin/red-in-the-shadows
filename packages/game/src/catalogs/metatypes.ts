import { object, optional, type InferType } from "@gin-quin/codec";
import {
  createCatalogCodec,
  definitionFields,
  durationSchema,
} from "../shared";

/** Definitions only: purchased ranks and displayed ranks remain distinct. */
export const metatypeDefinitionSchema = object({
  ...definitionFields,
  creationCost: "uint",
  attributePurchase: object({
    initialPurchasedRank: "uint",
    displayedRankMinimum: "uint",
    modifierAppliesTo: "string",
    creationCostBasis: "string",
  }),
  poisonExpiry: optional(
    object({
      id: "string",
      statusId: "string",
      afterTurns: "uint",
      requiresHealing: "boolean",
      timing: durationSchema,
    }),
  ),
});

export type MetatypeDefinition = InferType<typeof metatypeDefinitionSchema>;
export const metatypesCatalogCodec = createCatalogCodec(
  "metatypes",
  metatypeDefinitionSchema,
);
export type MetatypesCatalog = ReturnType<typeof metatypesCatalogCodec.decode>;
