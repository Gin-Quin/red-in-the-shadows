import { expect, test } from "bun:test";
import { bestiaryCatalog } from "../../../../../content/catalogs/bestiary";
import { cyberwareCatalog } from "../../../../../content/catalogs/cyberware";
import { equipmentCatalog } from "../../../../../content/catalogs/equipment";
import { creatureCombatant } from "../../../../../packages/game/src/combat";
import { optionExpress } from "./express";

test("les attaques du garde du corps cyborg affichent les icônes de ses armes", () => {
  const guard = creatureCombatant(
    bestiaryCatalog.definitions["cyber-bodyguard"]!,
    { id: "guard", level: "floor", x: 0, y: 0 },
  );
  const catalogs = {
    equipment: equipmentCatalog.definitions,
    cyberware: cyberwareCatalog.definitions,
    spells: {},
    techniques: {},
  };
  const gun = guard.options.find(({ id }) => id === "forearm-gun")!;
  const gloves = guard.options.find(({ id }) => id === "shock-gloves")!;

  expect(optionExpress(gun, catalogs).art).toEqual({
    type: "atlas",
    file: "cyberware-arms-v2.webp",
    columns: 3,
    rows: 2,
    index: 2,
  });
  expect(optionExpress(gloves, catalogs).art).toEqual(
    equipmentCatalog.definitions["shock-gloves"]!.illustration,
  );
});
