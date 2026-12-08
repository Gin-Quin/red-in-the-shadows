import type { Catalogs, Option } from "../../../../../packages/game/src/combat";

/** Les actions de base ont déjà leurs tuiles en tête ; Mains nues les rejoint. */
export function orderedHudOptions(
  options: readonly Option[],
  catalogs: Catalogs,
) {
  function rank(option: Option) {
    const source = option.source;
    if (source?.family === "techniques") return 2;
    if (source?.family === "spells" || option.spell) return 3;
    if (!source && option.kind === "attack" && option.unarmed) return 0;
    const item = catalogs.equipment[source?.id ?? option.id];
    if (item?.type === "consumable") return 5;
    if (item && item.type !== "weapon") return 4;
    // Les attaques naturelles du bestiaire figurent avec ses armes.
    return 1;
  }
  return options.toSorted((a, b) => rank(a) - rank(b));
}
