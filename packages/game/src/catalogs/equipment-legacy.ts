import {
  createCodec,
  createDecoder,
  union,
  type InferType,
} from "@gin-quin/codec";
import { equipmentCatalogFieldsV1 } from "./equipment-v1";
import { validateSchema } from "../shared/validation";

export const equipmentCatalogSchema = union({
  tagName: "schemaVersion",
  tagType: "uint",
  variants: { 1: equipmentCatalogFieldsV1 },
});

export type EquipmentCatalog = InferType<typeof equipmentCatalogSchema>;
export type EquipmentCatalogV1 = Extract<
  EquipmentCatalog,
  { schemaVersion: 1 }
>;
export type {
  EquipmentDefinitionV1,
  EquipmentAbilityV1,
  EquipmentOperationV1,
} from "./equipment-v1";

const codec = createCodec(equipmentCatalogSchema);

/** Vérifications métier indépendantes du typage et de la sérialisation. */
export function validateEquipmentCatalog(catalog: EquipmentCatalog): void {
  validateSchema(equipmentCatalogSchema, catalog);
  const fail = (message: string): never => {
    throw new Error(`Catalogue d’équipements : ${message}`);
  };
  if (catalog.catalogType !== "equipment") fail("mauvais type de catalogue");
  if (
    !Number.isSafeInteger(catalog.contentRevision) ||
    catalog.contentRevision < 1
  )
    fail("révision invalide");
  const seen = new Set<string>();
  for (const [chapter, blocks] of Object.entries(catalog.chapters)) {
    for (const block of blocks) {
      if (block.type !== "table") continue;
      for (const id of block.equipmentIds) {
        const equipment = catalog.equipment[id];
        if (!equipment) fail(`référence inconnue : ${id}`);
        if (equipment!.source.chapter !== chapter)
          fail(`chapitre incorrect : ${id}`);
        if (seen.has(id)) fail(`identifiant répété : ${id}`);
        seen.add(id);
      }
    }
  }
  for (const [id, equipment] of Object.entries(catalog.equipment)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))
      fail(`identifiant invalide : ${id}`);
    if (!seen.has(id)) fail(`équipement absent du livre : ${id}`);
    if (!equipment.name.trim() || !equipment.rulesText.trim())
      fail(`texte manquant : ${id}`);
    if (![1, 2, 3].includes(equipment.tier)) fail(`tier invalide : ${id}`);
    if (!Number.isSafeInteger(equipment.price) || equipment.price < 0)
      fail(`coût invalide : ${id}`);
    if (new Set(equipment.traits).size !== equipment.traits.length)
      fail(`mots-clés répétés : ${id}`);
    for (const trait of equipment.traits)
      if (!catalog.keywords[trait]) fail(`mot-clé inconnu : ${trait}`);
    if (
      equipment.type === "accessory" &&
      equipment.slot === "belt" &&
      !equipment.unresolved.length
    )
      fail(`emplacement de ceinture non résolu : ${id}`);
    if (equipment.illustration) {
      const { columns, rows, index } = equipment.illustration;
      if (
        !Number.isSafeInteger(index) ||
        index < 0 ||
        columns < 1 ||
        rows < 1 ||
        index >= columns * rows
      )
        fail(`illustration invalide : ${id}`);
    }
    if (equipment.type === "weapon") {
      if (
        !Number.isSafeInteger(equipment.effectDice) ||
        equipment.effectDice < 1
      )
        fail(`dés d’effets invalides : ${id}`);
      if (
        equipment.range.type === "cells" &&
        (!Number.isSafeInteger(equipment.range.count) ||
          equipment.range.count < 1)
      )
        fail(`portée invalide : ${id}`);
    }
    for (const ability of equipment.abilities) {
      if (!ability.operations.length) fail(`capacité sans effet : ${id}`);
      if (
        ability.activation === "action" &&
        (!Number.isSafeInteger(ability.actionPoints) || !ability.actionPoints)
      )
        fail(`coût d’action manquant : ${id}`);
      if (ability.activation === "unspecified" && !equipment.unresolved.length)
        fail(`utilisation à préciser : ${id}`);
      for (const operation of [
        ...ability.operations,
        ...ability.expirationOperations,
      ]) {
        if (
          operation.type === "swap-positions" &&
          !catalog.equipment[operation.linkedItemId]
        )
          fail(`anneau lié inconnu : ${id}`);
        if (
          operation.type === "silent-communication" &&
          !catalog.equipment[operation.matchingItemId]
        )
          fail(`équipement lié inconnu : ${id}`);
      }
    }
  }
}

export function encodeEquipmentCatalog(
  catalog: EquipmentCatalog,
): Uint8Array<ArrayBuffer> {
  validateEquipmentCatalog(catalog);
  return codec.encode(catalog);
}

export function decodeEquipmentCatalog(bytes: Uint8Array): EquipmentCatalogV1 {
  const decoder = createDecoder(bytes);
  const catalog = codec.decode(decoder);
  if (decoder.pos !== bytes.byteLength)
    throw new Error("Octets supplémentaires après le catalogue d’équipements");
  validateEquipmentCatalog(catalog);
  // Ajouter ici les migrations quand une deuxième version de schéma existera.
  return catalog;
}

const headers = {
  weapon: [
    "Identifiant",
    "Tier",
    "Nom",
    "Spécialisation",
    "Portée",
    "Dés d’effets",
    "Coût",
    "Mots-clés et effets",
  ],
  armor: ["Identifiant", "Tier", "Nom", "Armure", "Coût", "Effets"],
  standard: ["Identifiant", "Tier", "Nom", "Coût", "Effets"],
  consumable: ["Identifiant", "Tier", "Nom", "Coût", "Utilisation", "Effets"],
};

/** Vue éditoriale ; aucune donnée du jeu n’est lue depuis le Markdown généré. */
export function renderEquipmentChapter(
  catalog: EquipmentCatalog,
  chapter: "equipement" | "hacking",
): string {
  return (catalog.chapters[chapter] ?? [])
    .map((block) => {
      if (block.type === "prose") return block.markdown;
      const header = headers[block.layout];
      const table = [header, header.map(() => "---")];
      for (const id of block.equipmentIds) {
        const item = catalog.equipment[id]!;
        const row = [`\`${id}\``, String(item.tier), item.name];
        if (block.layout === "weapon") {
          if (item.type !== "weapon") throw new Error(`Arme attendue : ${id}`);
          row.push(
            item.specialization,
            item.range.type === "contact"
              ? "contact"
              : String(item.range.count),
            String(item.effectDice),
          );
        }
        if (block.layout === "armor") {
          if (item.type !== "armor") throw new Error(`Armure attendue : ${id}`);
          row.push(String(item.armor));
        }
        row.push(String(item.price).replace(/\B(?=(\d{3})+(?!\d))/g, " "));
        if (block.layout === "consumable") {
          const usage = item.abilities[0];
          if (!usage) throw new Error(`Utilisation manquante : ${id}`);
          row.push(
            usage.activation === "triggered"
              ? "Déclenchée"
              : `${usage.actionPoints} action${usage.actionPoints === 1 ? "" : "s"}`,
          );
        }
        row.push(item.rulesText);
        table.push(row);
      }
      return table.map((row) => `| ${row.join(" | ")} |`).join("\n") + "\n";
    })
    .join("");
}
