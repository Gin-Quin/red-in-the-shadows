import {
  array,
  object,
  optional,
  union,
  type InferType,
} from "@gin-quin/codec";
import {
  definitionFields,
  attackProfileSchema,
  conditionSchema,
  createCatalogCodec,
  numericValueSchema,
} from "../shared";

const common = {
  ...definitionFields,
  price: "uint",
  purchaseQuantity: optional("uint"),
  keywords: array(
    object({ keywordId: "string", amount: optional(numericValueSchema) }),
  ),
} as const;
export const equipmentDefinitionSchema = union("string", {
  weapon: {
    ...common,
    hands: "uint",
    attack: attackProfileSchema,
    limitations: array(conditionSchema),
  },
  armor: { ...common, armor: "uint" },
  shield: { ...common, parries: "string" },
  accessory: { ...common, slotId: "string" },
  consumable: { ...common, destroyedAfterUse: "boolean" },
  gadget: { ...common, destroyedAfterUse: "boolean" },
});
const baseCodec = createCatalogCodec("equipment", equipmentDefinitionSchema);
export type EquipmentDefinition = InferType<typeof equipmentDefinitionSchema>;
export type EquipmentCatalog = ReturnType<typeof baseCodec.decode>;
function validate(catalog: EquipmentCatalog): void {
  baseCodec.validate(catalog);
  for (const item of Object.values(catalog.definitions)) {
    if (item.type === "weapon" && ![1, 2].includes(item.hands))
      throw new Error(`${item.id}.hands : une ou deux mains attendues`);
    if (
      item.type === "shield" &&
      !["melee", "all-attacks"].includes(item.parries)
    )
      throw new Error(`${item.id}.parries : cible de parade inconnue`);
  }
}
export const equipmentCatalogCodec = {
  ...baseCodec,
  validate,
  encode(catalog: EquipmentCatalog) {
    validate(catalog);
    return baseCodec.encode(catalog);
  },
  decode(bytes: Uint8Array) {
    const catalog = baseCodec.decode(bytes);
    validate(catalog);
    return catalog;
  },
};
export const encodeEquipmentCatalog = equipmentCatalogCodec.encode;
export const decodeEquipmentCatalog = equipmentCatalogCodec.decode;
export const validateEquipmentCatalog = equipmentCatalogCodec.validate;
