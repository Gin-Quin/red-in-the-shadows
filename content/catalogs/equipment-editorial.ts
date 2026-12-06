import type { EquipmentCatalog } from "../../packages/game/src/catalogs/equipment";
import { formatPrice, specializations } from "../../packages/game/src/shared";
import { equipmentCatalog } from "./equipment";
import { equipmentChapterBlocks } from "./equipment-editorial-data";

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
/** Prose éditoriale séparée ; les cartes sont rendues depuis les définitions. */
export function renderEquipmentChapter(
  catalog: EquipmentCatalog = equipmentCatalog,
  chapter: "equipement" | "hacking" = "equipement",
): string {
  return equipmentChapterBlocks[chapter]
    .map((block) => {
      if (block.type === "prose") return block.markdown;
      const header = headers[block.layout];
      const table: string[][] = [header, header.map(() => "---")];
      for (const id of block.equipmentIds) {
        const item = catalog.definitions[id];
        if (!item) throw new Error(`Équipement absent : ${id}`);
        const row = [`\`${id}\``, String(item.tier), item.name];
        if (block.layout === "weapon") {
          if (item.type !== "weapon") throw new Error(`Arme attendue : ${id}`);
          const p = item.attack;
          const spec =
            p.pool.type === "calculated" ? p.pool.specializationId : undefined;
          const range =
            p.range.type === "contact"
              ? "contact"
              : p.range.type === "cells" && p.range.distance.type === "fixed"
                ? String(p.range.distance.value)
                : "À définir";
          row.push(
            spec
              ? specializations[spec as keyof typeof specializations].name
              : "À définir",
            range,
            p.dice.type !== "none" ? String(p.dice.count) : "0",
          );
        }
        if (block.layout === "armor") {
          if (item.type !== "armor") throw new Error(`Armure attendue : ${id}`);
          row.push(String(item.armor));
        }
        row.push(formatPrice(item.price));
        if (block.layout === "consumable") {
          const use = item.abilities[0];
          if (!use) throw new Error(`Utilisation manquante : ${id}`);
          const ap = use.costs.find((cost) => cost.type === "action-points");
          row.push(
            use.activation.type === "triggered"
              ? "Déclenchée"
              : ap && ap.type === "action-points"
                ? `${ap.amount} action${ap.amount === 1 ? "" : "s"}`
                : "À définir",
          );
        }
        row.push(item.rulesText);
        table.push(row);
      }
      return table.map((row) => `| ${row.join(" | ")} |`).join("\n") + "\n";
    })
    .join("");
}
