import {
  array,
  object,
  optional,
  union,
  type InferType,
} from "@gin-quin/codec";
import {
  assertRegistryId,
  attackProfileSchema,
  createCatalogCodec,
  definitionFields,
  definitionReferenceSchema,
} from "../shared";

/** Vocabulaires propres aux véhicules : IDs stables, libellés du livre. */
export const vehicleCategories = {
  motorcycle: "Motos",
  car: "Voitures",
  combat: "Véhicules de combat",
  aircraft: "Hélicoptères et avions",
} as const;
export const vehicleTraits = {
  open: "Découvert",
  armored: "Blindé",
  hover: "Vol stationnaire",
} as const;

export const vehicleDefinitionSchema = union("string", {
  vehicle: {
    ...definitionFields,
    categoryId: "string",
    /** Cases occupées sur la carte tactique. */
    size: object({ width: "uint", length: "uint" }),
    speed: "uint",
    handling: "int",
    armor: "uint",
    health: "uint",
    /** Places à bord, en plus du pilote. */
    passengers: "uint",
    /** Absent : le véhicule ne s’achète pas. */
    price: optional("uint"),
    traitIds: array("string"),
    /** « Piste N » : cases dégagées pour décoller et atterrir. */
    runway: optional("uint"),
    mountedWeapons: array(definitionReferenceSchema),
  },
  "mounted-weapon": { ...definitionFields, attack: attackProfileSchema },
});
const baseCodec = createCatalogCodec("vehicles", vehicleDefinitionSchema);
export type VehicleDefinition = InferType<typeof vehicleDefinitionSchema>;
export type VehiclesCatalog = ReturnType<typeof baseCodec.decode>;

function validate(catalog: VehiclesCatalog): void {
  baseCodec.validate(catalog);
  for (const item of Object.values(catalog.definitions)) {
    if (item.type !== "vehicle") continue;
    const fail = (message: string): never => {
      throw new Error(`${item.id} : ${message}`);
    };
    // Le Pare-feu d’un véhicule vaut Tier − 1.
    if (item.tier === undefined) fail("tier attendu");
    assertRegistryId(vehicleCategories, item.categoryId, `${item.id}.category`);
    for (const id of item.traitIds)
      assertRegistryId(vehicleTraits, id, `${item.id}.traitIds`);
    if (!item.size.width || !item.size.length || !item.health)
      fail("taille et PV positifs attendus");
    for (const { catalogType, definitionId } of item.mountedWeapons)
      if (
        catalogType !== "vehicles" ||
        catalog.definitions[definitionId]?.type !== "mounted-weapon"
      )
        fail(`arme montée inconnue « ${definitionId} »`);
    // Chaque arme montée a son poste de tir, tenu par un passager.
    if (item.mountedWeapons.length > item.passengers)
      fail("plus d’armes montées que de passagers");
  }
}
export const vehiclesCatalogCodec = {
  ...baseCodec,
  validate,
  encode(catalog: VehiclesCatalog) {
    validate(catalog);
    return baseCodec.encode(catalog);
  },
  decode(bytes: Uint8Array) {
    const catalog = baseCodec.decode(bytes);
    validate(catalog);
    return catalog;
  },
};
