import { expect, test } from "bun:test";
import {
  bestiaryCatalog,
  equipmentCatalog,
  spellsCatalog,
  techniquesCatalog,
} from "../../../../../content/catalogs";
import { characterCombatant } from "../../../../../packages/game/src/combat";
import { fakePlayers } from "./fake-players";

test("l’équipement, les sorts et techniques des faux joueurs existent et deviennent des boutons", () => {
  const catalogs = {
    bestiary: bestiaryCatalog.definitions,
    equipment: equipmentCatalog.definitions,
    spells: spellsCatalog.definitions,
    techniques: techniquesCatalog.definitions,
  };
  for (const player of fakePlayers) {
    for (const id of player.equipment)
      expect(catalogs.equipment).toHaveProperty(id);
    const { options } = characterCombatant(player, catalogs, {
      id: player.id,
      level: "L",
      x: 0,
      y: 0,
    });
    const ids = options.map(({ id }) => id);
    for (const id of player.spells) expect(ids).toContain(id);
    for (const id of player.techniques)
      expect(ids.some((option) => option.startsWith(`${id}:`))).toBe(true);
  }
});
