import { array, object, optional, type InferType } from "@gin-quin/codec";
import {
  attackProfileSchema,
  attributeBlockSchema,
  fixedCharacterProfileSchema,
  skillRanksSchema,
  specializationRanksSchema,
  createCatalogCodec,
  definitionFields,
  definitionReferenceSchema,
  conditionSchema,
} from "../shared";

/** Values are the already calculated bestiary profiles, never character formulas. */
export const bestiaryDefinitionSchema = object({
  ...definitionFields,
  /** Présentation courte de la fiche ; liens Markdown et `identifiants` permis. */
  description: "string",
  creatureType: "string",
  metatype: optional("string"),
  metatypeReference: optional(definitionReferenceSchema),
  variant: optional("string"),
  summoned: "boolean",
  attributes: attributeBlockSchema,
  profile: fixedCharacterProfileSchema,
  skills: skillRanksSchema,
  specializations: specializationRanksSchema,
  fixedTests: array(
    object({
      id: "string",
      skillId: "string",
      specializationId: optional("string"),
      dice: "uint",
      conditions: array(conditionSchema),
    }),
  ),
  equipment: array(
    object({
      reference: definitionReferenceSchema,
      count: "uint",
      annotation: "string",
    }),
  ),
  capabilities: array(
    object({
      reference: definitionReferenceSchema,
      fatigue: "uint",
      pool: optional("uint"),
    }),
  ),
  attacks: array(attackProfileSchema),
  /** Context supplied explicitly by a fixed profile, e.g. local versus remote hacking. */
  attackContexts: array(
    object({
      id: "string",
      remotePool: optional("uint"),
      linkDistance: optional("uint"),
      reference: optional(definitionReferenceSchema),
    }),
  ),
});
export type BestiaryDefinition = InferType<typeof bestiaryDefinitionSchema>;

/** Libellés des types de fiches et de leurs variantes. */
export const creatureTypes: Record<string, string> = {
  person: "Personne",
  machine: "Machine",
  creature: "Créature",
  elemental: "Élémentaire",
  demon: "Démon",
  spirit: "Esprit",
};
export const creatureVariants: Record<string, string> = {
  infected: " (infectée)",
  possessed: " (possédée)",
  awakened: " éveillée",
  insect: " insecte",
};
const catalogCodec = createCatalogCodec(
  "bestiary",
  bestiaryDefinitionSchema,
  2,
);
export type BestiaryCatalog = ReturnType<typeof catalogCodec.decode>;

function validate(catalog: BestiaryCatalog): void {
  catalogCodec.validate(catalog);
  for (const d of Object.values(catalog.definitions)) {
    if (!(d.creatureType in creatureTypes))
      throw new Error(`Type de bestiaire inconnu : ${d.id}`);
    if (d.creatureType === "machine") {
      if (d.attributes.will !== undefined || d.profile.fatigue !== undefined)
        throw new Error(`Une machine n’a ni Will ni fatigue : ${d.id}`);
    } else if (
      d.attributes.will === undefined ||
      d.profile.fatigue === undefined
    )
      throw new Error(`Will et fatigue requis : ${d.id}`);
    if (d.attacks.some((a) => a.pool.type !== "fixed"))
      throw new Error(`Réserve fixe requise : ${d.id}`);
    for (const context of d.attackContexts)
      if (!d.attacks.some((a) => a.id === context.id))
        throw new Error(`Contexte sans attaque : ${d.id}/${context.id}`);
    for (const c of d.capabilities)
      if (
        !["techniques", "spells", "hacking"].includes(c.reference.catalogType)
      )
        throw new Error(`Famille de capacité invalide : ${d.id}`);
  }
}
export const bestiaryCatalogCodec = {
  ...catalogCodec,
  validate,
  encode(catalog: BestiaryCatalog) {
    validate(catalog);
    return catalogCodec.encode(catalog);
  },
  decode(bytes: Uint8Array): BestiaryCatalog {
    const catalog = catalogCodec.decode(bytes);
    validate(catalog);
    return catalog;
  },
};
