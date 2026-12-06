import type {
  MetatypeDefinition,
  MetatypesCatalog,
} from "../../packages/game/src/catalogs/metatypes";
import {
  attributes,
  markdownTable,
  type NumericValue,
} from "../../packages/game/src/shared";
import { metatypesCatalog } from "./metatypes";

/** Chapter order and illustration paths are editorial, outside the binary. */
export const metatypesEditorial = [
  { definitionId: "human", image: "images/metatype-humain.webp" },
  { definitionId: "elf", image: "images/metatype-elfe.webp" },
  { definitionId: "dwarf", image: "images/metatype-nain.webp" },
  { definitionId: "ork", image: "images/metatype-ork.webp" },
  { definitionId: "troll", image: "images/metatype-troll.webp" },
];

const number = (value: NumericValue): number => {
  if (value.type !== "fixed")
    throw new Error("Le chapitre attend une valeur de métatype fixe");
  return value.value;
};
const signed = (value: number) => (value < 0 ? `−${-value}` : `+${value}`);
const upperFirst = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);
const attributeEffects = (definition: MetatypeDefinition) =>
  definition.abilities
    .flatMap((ability) => ability.effects)
    .map((effect) => effect.operation)
    .filter((operation) => operation.type === "attribute-modifier");

function renderAttributes(definition: MetatypeDefinition): string {
  return attributeEffects(definition)
    .map(
      (operation) =>
        `${signed(number(operation.amount))} ${attributes[operation.attributeId as keyof typeof attributes]}`,
    )
    .join(", ");
}

function renderSpecials(definition: MetatypeDefinition): string {
  return definition.abilities
    .filter((ability) => ability.id !== "metatype-attributes")
    .map((ability) => {
      const operation = ability.effects[0]?.operation;
      if (!operation) throw new Error(`Capacité sans effet : ${ability.id}`);
      if (operation.type === "vision") {
        if (operation.mode === "night") return "vision nocturne";
        if (operation.mode === "thermal") return "vision thermique";
      }
      if (operation.type === "modifier" && operation.statId === "max-health")
        return `${signed(number(operation.amount))} PV maximum`;
      if (
        operation.type === "heal" &&
        ability.activation.type === "triggered" &&
        ability.activation.eventId === "breathe"
      )
        return `l’action Souffler rend aussi ${number(operation.amount)} PV`;
      if (operation.type === "remove-status" && definition.poisonExpiry) {
        const expiry = definition.poisonExpiry;
        return `Empoisonné prend fin au bout de ${expiry.afterTurns} tours${expiry.requiresHealing ? "" : ", même sans soin"}`;
      }
      if (operation.type === "adjudicate") return operation.instruction;
      throw new Error(`Effet sans rendu de métatype : ${ability.id}`);
    })
    .join(" ; ");
}

/** Section « Métatype » du chapitre de création, sans son titre. */
export function renderMetatypesSection(
  catalog: MetatypesCatalog = metatypesCatalog,
): string {
  const get = (id: string) => {
    const definition = catalog.definitions[id];
    if (!definition) throw new Error(`Métatype absent : ${id}`);
    return definition;
  };
  const elf = get("elf");
  const minimum = elf.attributePurchase.displayedRankMinimum;
  const initial = elf.attributePurchase.initialPurchasedRank;
  const modifiers = attributeEffects(elf);
  const bonus = number(
    modifiers.find((operation) => number(operation.amount) > 0)!.amount,
  );
  const penalty = number(
    modifiers.find((operation) => operation.attributeId === "grit")!.amount,
  );
  const table = markdownTable(
    ["Métatype", "Coût", "Attributs", "Effets spéciaux"],
    metatypesEditorial.map(({ definitionId }) => {
      const definition = get(definitionId);
      return [
        definition.name,
        String(definition.creationCost),
        renderAttributes(definition) || "Aucun",
        upperFirst(renderSpecials(definition)) || "Aucun",
      ];
    }),
  ).trimEnd();
  const sections = metatypesEditorial
    .map(({ definitionId, image }) => {
      const definition = get(definitionId);
      const cost = `${definition.creationCost}${definition.creationCost ? " points de création" : ""}`;
      return `### ${definition.name}\n\n![${definition.name}](${image})\n\n- **Coût** : ${cost}\n- **Attributs** : ${renderAttributes(definition) || "aucun bonus, aucun malus"}\n- **Effets spéciaux** : ${renderSpecials(definition) || "aucun"}`;
    })
    .join("\n\n");
  return `Un humain ne coûte rien ; tout autre métatype coûte **${elf.creationCost} points de création**, à la création uniquement. Il modifie deux attributs et donne des effets spéciaux.

${table}

- Un **bonus de ${signed(bonus)}** fait partir l’attribut de ${initial + bonus} au lieu de ${initial}.
- Un **malus de ${signed(penalty)}** s’applique à la valeur achetée, sans descendre sous ${minimum}.
- Le [coût](#couts) suit toujours le rang **acheté**, pas le rang affiché : un elfe qui veut Grit 3 achète Grit ${3 - penalty}.

${sections}`;
}
