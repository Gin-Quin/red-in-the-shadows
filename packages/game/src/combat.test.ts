import { expect, test } from "bun:test";
import {
  bestiaryCatalog,
  equipmentCatalog,
  spellsCatalog,
  techniquesCatalog,
} from "../../../content/catalogs";
import {
  applyStatus,
  activeOptions,
  switchWeaponSet,
  attack,
  canAct,
  characterCombatant,
  createCombat,
  creatureCombatant,
  current,
  endTurn,
  find,
  heal,
  inflict,
  move,
  place,
  reachable,
  react,
  startCombat,
  summon,
  type CharacterSheet,
  type Combat,
} from "./combat";

const catalogs = {
  bestiary: bestiaryCatalog.definitions,
  equipment: equipmentCatalog.definitions,
  spells: spellsCatalog.definitions,
  techniques: techniquesCatalog.definitions,
};
/** Dés pipés, dans l’ordre ; 1 ensuite. */
const dice =
  (...faces: number[]) =>
  () =>
    faces.shift() ?? 1;
const terrain = (heights: Record<number, number> = {}) => ({
  id: "L",
  columns: 6,
  rows: 6,
  cells: Array.from({ length: 36 }, (_, i) => ({
    height: heights[i] ?? 0,
    walkable: true,
    element: 0,
  })),
});
const croc: CharacterSheet = {
  id: "croc",
  name: "Croc",
  attributes: {
    muscle: 6,
    finesse: 2,
    grit: 4,
    mind: 1,
    will: 2,
    cool: 3,
    magic: 0,
  },
  metal: 0,
  health: 22,
  fatigue: 8,
  skills: { melee: 4 },
  specializations: { blades: 2 },
  equipment: ["katana", "armored-coat"],
  spells: [],
  techniques: ["precise-strike"],
};
const lys: CharacterSheet = {
  ...croc,
  id: "lys",
  name: "Lys",
  attributes: { ...croc.attributes, muscle: 1, finesse: 4, magic: 4 },
  skills: { sorcery: 3, summoning: 2 },
  specializations: { destruction: 2, restoration: 1 },
  equipment: [],
  spells: ["force-bolt", "minor-heal", "rat-spirit"],
  techniques: [],
};
const ganger = (x: number, y: number, id = "ganger") =>
  creatureCombatant(catalogs.bestiary.ganger!, { id, level: "L", x, y });
/** Croc en (0, 0), le ganger ailleurs ; le ganger gagne l’initiative. */
function fight(gx = 1, gy = 0, heights?: Record<number, number>): Combat {
  const c = createCombat(
    [terrain(heights)],
    [
      characterCombatant(croc, catalogs, {
        id: "croc",
        level: "L",
        x: 0,
        y: 0,
      }),
      ganger(gx, gy),
    ],
  );
  startCombat(c, dice(1, 1, 6, 6));
  return c;
}

test("l’initiative ordonne les tours : 2 actions et 1 réaction chacun", () => {
  const c = fight(5, 5);
  expect(c.order).toEqual(["ganger", "croc"]);
  expect(find(c, "croc")!.initiative).toBe(1 + 1 + 2 + 3);
  expect(current(c)!.id).toBe("ganger");
  expect(canAct(c, "croc")).toBe(false);
  endTurn(c);
  expect(current(c)).toMatchObject({ id: "croc", actions: 2, reactions: 1 });
  endTurn(c);
  expect(c.round).toBe(2);
});

test("la 2e diagonale du tour coûte 2, monter 2 par case de hauteur", () => {
  const c = fight(5, 5, { 1: 1 });
  endTurn(c);
  const croc = find(c, "croc")!;
  expect(croc.movement).toBe(4);
  const at = (x: number, y: number) => reachable(c, "croc").get(y * 6 + x);
  expect(at(1, 0)).toMatchObject({ cost: 3, actions: 1 });
  expect(at(2, 2)).toMatchObject({ cost: 3, actions: 1 });
  const path = at(2, 2)!.path;
  move(c, "croc", 2, 2);
  expect(c.log.at(-1)?.movement?.path).toEqual(path);
  expect(croc).toMatchObject({
    x: 2,
    y: 2,
    actions: 1,
    moves: 1,
    diagonals: 2,
  });
  // 3e diagonale : 1 point, sur ceux qui restent.
  expect(at(3, 3)).toMatchObject({ cost: 1, actions: 0 });
  move(c, "croc", 3, 3);
  move(c, "croc", 3, 4);
  expect(croc).toMatchObject({ actions: 0, sprint: true });
});

test("une attaque : réserve moins l’esquive, 6 double, éclairs, armure", () => {
  const c = fight();
  endTurn(c);
  // Dés d’effets du katana (3), puis 12 − 1 d’esquive = 11 dés de base.
  attack(c, "croc", "katana", 1, 0, dice(6, 5, 1, 6, 4, 4));
  expect(c.pending).toBeUndefined();
  const entry = c.log.findLast((e) => e.strike)!;
  expect(entry.dice!.map(({ faces }) => faces.length)).toEqual([11, 3]);
  expect(entry.roll).toMatchObject({
    action: "Croc attaque Ganger avec Katana",
    result: "Touché · 6 dégâts",
  });
  expect(entry.strike).toMatchObject({
    attacker: "croc",
    option: "katana",
    x: 1,
    y: 0,
    hit: true,
    impact: "body",
  });
  expect(find(c, "croc")!.options[0]!.source).toEqual({
    family: "equipment",
    id: "katana",
  });
  // À coût égal, le premier effet de la fiche du katana est +1 dégât.
  expect(find(c, "ganger")!.health).toBe(18 - 6);
  expect(find(c, "ganger")!.statuses).toEqual([]);
  expect(find(c, "croc")!.actions).toBe(1);
});

test("une attaque ratée perd ses éclairs ; la technique ajoute Perforant", () => {
  const c = fight();
  endTurn(c);
  attack(c, "croc", "katana", 1, 0, dice(6, 6, 6));
  expect(c.pending).toBeUndefined();
  expect(c.log.at(-1)!.strike).toMatchObject({ x: 1, y: 0, hit: false });
  expect(find(c, "ganger")!.health).toBe(18);
  // Frappe précise : 2 fatigue, Perforant 2 contre l’armure 1.
  attack(c, "croc", "precise-strike:katana", 1, 0, dice(1, 1, 1, 4));
  expect(find(c, "ganger")!.health).toBe(17);
  expect(find(c, "croc")).toMatchObject({ actions: 0, fatigue: 6 });
  expect(() => attack(c, "croc", "katana", 1, 0)).toThrow("points d’action");
});

test("à 0 PV le dernier ennemi tombe : le combat est gagné", () => {
  const c = fight();
  inflict(c, "ganger", 18);
  expect(find(c, "ganger")!.health).toBe(0);
  expect(c.phase).toBe("over");
  expect(c.log.at(-1)!.text).toContain("gagné");
});

test("quitter une case menacée offre une attaque d’opportunité", () => {
  const c = fight();
  move(c, "ganger", 3, 0);
  expect(c.pending).toMatchObject({ kind: "opportunity", reactor: "croc" });
  expect(find(c, "ganger")!.x).toBe(1);
  expect(c.log.some((e) => e.movement)).toBe(false);
  react(c, true, dice(1, 1, 1));
  expect(find(c, "croc")!.reactions).toBe(0);
  expect(find(c, "ganger")).toMatchObject({ x: 3, health: 18 });
  expect(c.log.at(-1)?.movement?.path.at(-1)).toEqual([3, 0]);
});

test("Saignement au début du tour ; Sonné retire une action", () => {
  const c = fight(5, 5);
  const ganger = find(c, "ganger")!;
  applyStatus(c, ganger, "bleeding", 2);
  applyStatus(c, ganger, "stunned");
  endTurn(c);
  endTurn(c);
  expect(ganger).toMatchObject({ health: 16, actions: 1 });
  expect(ganger.statuses.map(({ id, levels }) => [id, levels])).toEqual([
    ["bleeding", 1],
    ["stunned", 1],
  ]);
  endTurn(c);
  expect(ganger.statuses.map(({ id }) => id)).toEqual(["bleeding"]);
});

test("une invocation joue au tour de son invocatrice, puis disparaît", () => {
  const c = createCombat(
    [terrain()],
    [
      characterCombatant(lys, catalogs, { id: "lys", level: "L", x: 0, y: 0 }),
      ganger(5, 5),
    ],
  );
  startCombat(c, dice(6, 6, 1, 1));
  expect(current(c)!.id).toBe("lys");
  const rat = creatureCombatant(catalogs.bestiary["rat-spirit"]!, {
    id: "rat",
    level: "",
    x: 0,
    y: 0,
  });
  summon(c, "lys", "rat-spirit", 1, 1, rat);
  expect(find(c, "rat")).toMatchObject({
    side: "players",
    player: "lys",
    actions: 2,
    summonTurns: 3,
  });
  expect(canAct(c, "rat")).toBe(true);
  // Sort puissant : plus d’autre action offensive ce tour.
  expect(() => attack(c, "lys", "force-bolt", 5, 5)).toThrow("puissant");
  // Tours de Lys : arrivée, 2e, puis fin du 3e.
  for (let turn = 0; turn < 4; turn++) endTurn(c);
  expect(find(c, "rat")).toBeDefined();
  endTurn(c);
  expect(find(c, "rat")).toBeUndefined();
});

test("un soin rend des PV par réussite et retire un niveau de plus", () => {
  const c = createCombat(
    [terrain()],
    [
      characterCombatant(lys, catalogs, { id: "lys", level: "L", x: 0, y: 0 }),
      characterCombatant(croc, catalogs, {
        id: "croc",
        level: "L",
        x: 1,
        y: 0,
      }),
      ganger(5, 5),
    ],
  );
  startCombat(c, dice(6, 6, 1, 1, 1, 1));
  const wounded = find(c, "croc")!;
  wounded.health = 10;
  applyStatus(c, wounded, "bleeding", 3);
  // Magic 4 + Sorcery 3 + Restoration 1 = 8 dés : 3 réussites.
  heal(c, "lys", "minor-heal", 1, 0, dice(4, 5, 4));
  expect(wounded.health).toBe(13);
  expect(wounded.statuses).toEqual([{ id: "bleeding", levels: 1, until: 0 }]);
  expect(find(c, "lys")!.fatigue).toBe(7);
});

test("le marteau déclenche son effet à deux éclairs avant les dégâts et dépense le reliquat", () => {
  const c = fight();
  const hammer = characterCombatant(
    { ...croc, equipment: ["piston-hammer"] },
    catalogs,
    { id: "croc", level: "L", x: 0, y: 0 },
  );
  c.combatants[0] = hammer;
  endTurn(c);
  const target = find(c, "ganger")!;
  attack(c, "croc", "piston-hammer", 1, 0, dice(6, 5, 1, 1, 1, 1, 4));
  expect(c.pending).toBeUndefined();
  expect(target).toMatchObject({
    health: 14,
    x: 3,
    y: 0,
    statuses: [{ id: "prone" }],
  });
  expect(c.log.findLast((e) => e.strike)?.roll?.result).toBe(
    "Touché · 4 dégâts",
  );
});

test("un désarmement résout le test défensif et retire seulement l’arme subtilisée", () => {
  const c = fight();
  c.combatants[0] = characterCombatant(
    { ...croc, equipment: ["filament-whip"] },
    catalogs,
    { id: "croc", level: "L", x: 0, y: 0 },
  );
  endTurn(c);
  attack(c, "croc", "filament-whip", 1, 0, dice(6, 1, 6));
  const target = find(c, "ganger")!;
  expect(target.health).toBe(18);
  expect(target.statuses.map((s) => s.id)).toContain("disarmed");
  expect(target.options.map((o) => o.id)).toEqual(["telescopic-baton"]);
  expect(c.log.findLast((e) => e.roll)?.roll?.result).toBe("Arme subtilisée");
});

test("le rebond reprend les réussites contre l’armure de la seconde cible", () => {
  const caster = characterCombatant(
    { ...lys, spells: ["chain-lightning"] },
    catalogs,
    { id: "lys", level: "L", x: 0, y: 0 },
  );
  const first = ganger(2, 0),
    second = ganger(3, 0, "autre");
  second.armor = 3;
  const c = createCombat([terrain()], [caster, first, second]);
  startCombat(c, dice(6, 6, 1, 1, 1, 1));
  attack(c, "lys", "chain-lightning", 2, 0, dice(6, 5, 1, 1, 6));
  expect(first.health).toBe(14);
  expect(second.health).toBe(16);
  expect(c.log.filter((e) => e.strike)).toHaveLength(1);
});

test("l’initiative conserve les faces sommées et l’ordre présenté", () => {
  const c = fight();
  const entry = c.log.find((e) => e.roll?.kind === "initiative")!;
  expect(entry.dice?.map((pool) => pool.faces)).toEqual([
    [1, 1],
    [6, 6],
  ]);
  expect(entry.roll?.result).toBe("Ganger ouvre le combat");
});

test("l’arrivée d’un renfort est aussi un jet d’initiative", () => {
  const c = fight();
  const reinforcement = ganger(2, 0, "renfort");
  place(c, reinforcement, dice(3, 5));
  expect(c.order).toContain(reinforcement.id);
  expect(c.log.at(-1)).toMatchObject({
    dice: [{ kind: "base", faces: [3, 5] }],
    roll: {
      kind: "initiative",
      result: "Initiative " + reinforcement.initiative,
    },
  });
});

test("une zone partage ses dés de pouvoir, applique le coût de fatigue une fois et résout chaque défenseur", () => {
  const caster = characterCombatant(
    { ...lys, spells: ["fireball"] },
    catalogs,
    { id: "lys", level: "L", x: 0, y: 0 },
  );
  const first = ganger(3, 3),
    second = ganger(4, 3, "autre");
  const c = createCombat([terrain()], [caster, first, second]);
  startCombat(c, dice(6, 6, 1, 1, 1, 1));
  const spell = caster.options.find((o) => o.id === "fireball")!;
  if (spell.kind !== "attack") throw Error("Sort offensif attendu");
  const misses = Array(Math.max(1, spell.dice - first.dodge)).fill(1);
  attack(c, "lys", spell.id, 3, 3, dice(1, 6, 5, ...misses, 6));
  const entries = c.log.filter((e) => e.strike);
  expect(entries).toHaveLength(2);
  expect(entries[0]!.roll?.result).toBe("Raté");
  expect(entries[0]!.dice?.at(-1)).toEqual({ kind: "power", faces: [1, 6, 5] });
  expect(entries[1]!.dice).toHaveLength(1);
  expect(entries[1]!.roll?.result).toBe("Touché · 4 dégâts");
  expect(caster.fatigue).toBe(caster.maxFatigue! - spell.fatigue - 1);
  expect(first.health).toBe(18);
  expect(second.health).toBe(14);
});

test("changer de set coûte un point et change les armes et techniques disponibles", () => {
  const c = fight();
  const x = characterCombatant(
    {
      ...croc,
      equipment: ["heavy-pistol", "katana"],
      weaponSets: [["heavy-pistol"], ["katana"]],
    },
    catalogs,
    { id: "croc", level: "L", x: 0, y: 0 },
  );
  c.combatants[0] = x;
  expect(() => switchWeaponSet(c, x.id)).toThrow("tour");
  endTurn(c);
  const ids = () => activeOptions(x).map((o) => o.id);
  expect(ids()).toContain("heavy-pistol");
  expect(ids()).not.toContain("katana");
  expect(() => attack(c, x.id, "precise-strike:katana", 1, 0)).toThrow();
  expect(x.actions).toBe(2);
  switchWeaponSet(c, x.id);
  expect(x.actions).toBe(1);
  expect(c.log.at(-1)?.gesture?.kind).toBe("draw");
  expect(ids()).toContain("precise-strike:katana");
  expect(ids()).not.toContain("heavy-pistol");
  switchWeaponSet(c, x.id);
  expect(x.actions).toBe(0);
  expect(() => switchWeaponSet(c, x.id)).toThrow();
});

test("l’armure qui absorbe un coup produit un impact distinct de la blessure", () => {
  const c = fight();
  endTurn(c);
  find(c, "ganger")!.armor = 20;
  attack(c, "croc", "katana", 1, 0, dice(1, 1, 1, 4));
  expect(c.log.findLast((e) => e.strike)?.strike).toMatchObject({
    hit: true,
    impact: "armor",
  });
  expect(c.log.some((e) => e.gesture?.kind === "pain")).toBe(false);
});
