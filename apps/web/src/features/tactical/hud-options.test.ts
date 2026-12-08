import { expect, test } from "bun:test";
import {
  bestiaryCatalog,
  equipmentCatalog,
  techniquesCatalog,
  spellsCatalog,
} from "../../../../../content/catalogs";
import {
  characterCombatant,
  type Option,
} from "../../../../../packages/game/src/combat";
import { fakePlayers } from "../scenarios/fake-players";
import { orderedHudOptions } from "./hud-options";

test("le HUD trie par origine et conserve l’ordre dans chaque famille", () => {
  const catalogs = {
    equipment: equipmentCatalog.definitions,
    spells: spellsCatalog.definitions,
    techniques: techniquesCatalog.definitions,
    bestiary: bestiaryCatalog.definitions,
  };
  const options = fakePlayers.flatMap(
    (player) =>
      characterCombatant(player, catalogs, {
        id: player.id,
        x: 0,
        y: 0,
        level: "L",
      }).options,
  );
  const named = (id: string) => options.find((o) => o.id === id)!;
  // Ces deux familles n’ont pas encore de résolution propre dans le moteur.
  const item = (id: string): Option => ({
    ...named("light-pistol"),
    id,
    source: { family: "equipment", id },
  });
  const source = [
    item("stim-tab"),
    named("spark"),
    named("precise-strike:katana"),
    item("signal-sniffer"),
    named("katana"),
    named("force-bolt"),
    named("unarmed"),
    named("light-pistol"),
  ];
  expect(orderedHudOptions(source, catalogs).map((o) => o.id)).toEqual([
    "unarmed",
    "katana",
    "light-pistol",
    "precise-strike:katana",
    "spark",
    "force-bolt",
    "signal-sniffer",
    "stim-tab",
  ]);
});
