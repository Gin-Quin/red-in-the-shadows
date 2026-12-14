import { expect, test } from "bun:test";
import {
  bestiaryCatalog,
  equipmentCatalog,
  spellsCatalog,
  techniquesCatalog,
} from "../../../../../content/catalogs";
import {
  characterCombatant,
  createCombat,
  creatureCombatant,
  current,
  endTurn,
  startCombat,
} from "../../../../../packages/game/src/combat";
import { newLevel } from "../scenarios/combat-map";
import { fakePlayers } from "../scenarios/fake-players";
import { combatView } from "./combat-view";

test("le tour d’un garde sur un autre niveau ne déplace ni le MJ ni le joueur", () => {
  const hall = newLevel("Hall");
  const roof = newLevel("Toit");
  const sheet = fakePlayers[0]!;
  const player = characterCombatant(
    sheet,
    {
      bestiary: bestiaryCatalog.definitions,
      equipment: equipmentCatalog.definitions,
      spells: spellsCatalog.definitions,
      techniques: techniquesCatalog.definitions,
    },
    { id: sheet.id, level: hall.id, x: 0, y: 0 },
  );
  const guards = [hall, roof].map(({ id }) =>
    creatureCombatant(bestiaryCatalog.definitions["corp-guard"]!, {
      id: `guard-${id}`,
      level: id,
      x: 1,
      y: 1,
    }),
  );
  const c = createCombat([hall, roof], [player, ...guards]);
  startCombat(c, () => 3);
  const away: string[] = [];
  for (let turn = 0; turn < c.order.length; turn++) {
    const view = combatView(c, undefined, hall.id);
    expect(view.shown).toBe(hall.id);
    expect(combatView(c, player.id, roof.id)).toEqual({
      shown: hall.id,
      elsewhere: undefined,
    });
    if (view.elsewhere) {
      expect(view.elsewhere).toBe(current(c)!);
      away.push(view.elsewhere.id);
      expect(combatView(c, undefined, roof.id)).toEqual({
        shown: roof.id,
        elsewhere: undefined,
      });
    }
    endTurn(c);
  }
  expect(away).toEqual([guards[1]!.id]);
});
