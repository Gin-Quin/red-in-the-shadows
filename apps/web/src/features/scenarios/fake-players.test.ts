import { expect, test } from "bun:test";
import {
  bestiaryCatalog,
  cyberwareCatalog,
  equipmentCatalog,
  hackingCatalog,
  spellsCatalog,
  techniquesCatalog,
} from "../../../../../content/catalogs";
import {
  activeOptions,
  characterCombatant,
  type CharacterSheet,
} from "../../../../../packages/game/src/combat";
import type { BaseDefinition } from "../../../../../packages/game/src/shared";
import { fakePlayers, type FakePlayer } from "./fake-players";

const catalogs = {
  bestiary: bestiaryCatalog.definitions,
  equipment: equipmentCatalog.definitions,
  spells: spellsCatalog.definitions,
  techniques: techniquesCatalog.definitions,
};
const player = (id: string) => fakePlayers.find((p) => p.id === id)!;
const combatant = (sheet: CharacterSheet) =>
  characterCombatant(sheet, catalogs, { id: sheet.id, level: "L", x: 0, y: 0 });
const sorted = (ids: Iterable<string>) => [...new Set(ids)].sort();
const sets = (p: FakePlayer) =>
  p.weaponSets ?? [
    p.equipment.filter((id) => catalogs.equipment[id]?.type === "weapon"),
  ];

test("les cinq profils ne référencent que des cartes existantes, sans doublons", () => {
  expect(fakePlayers).toHaveLength(5);
  expect(new Set(fakePlayers.map((p) => p.id)).size).toBe(5);
  for (const p of fakePlayers) {
    for (const [ids, definitions] of [
      [p.equipment, catalogs.equipment],
      [p.spells, catalogs.spells],
      [p.techniques, catalogs.techniques],
      [p.scripts, hackingCatalog.definitions],
      [p.implants, cyberwareCatalog.definitions],
    ] as const) {
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids)
        expect(definitions, `${p.name} : ${id}`).toHaveProperty(id);
    }
    for (const id of p.scripts)
      expect(hackingCatalog.definitions[id]!.kind).toBe("script");
    expect(p.metal).toBe(
      p.implants.reduce(
        (total, id) => total + cyberwareCatalog.definitions[id]!.metal,
        0,
      ),
    );
  }
});

test("chaque technique, sort, invocation et script du catalogue est attribué", () => {
  expect(sorted(fakePlayers.flatMap((p) => p.techniques))).toEqual(
    Object.keys(catalogs.techniques).sort(),
  );
  expect(sorted(player("fake-lys").spells)).toEqual(
    Object.keys(catalogs.spells).sort(),
  );
  expect(sorted(player("fake-brindille").scripts)).toEqual(
    Object.values(hackingCatalog.definitions)
      .filter((d) => d.kind === "script")
      .map((d) => d.id)
      .sort(),
  );
  const ownsSection = (id: string, section: string) => {
    const ids = Object.values(catalogs.techniques)
      .filter((t) => t.source.section === section)
      .map((t) => t.id);
    expect(ids.length).toBeGreaterThan(0);
    for (const technique of ids)
      expect(player(id).techniques).toContain(technique);
  };
  ownsSection("fake-lys", "sorcellerie-et-invocation");
  ownsSection("fake-silex", "techniques-d-adepte");
  ownsSection("fake-wok", "bouclier");
  ownsSection("fake-croc", "arme-seule");
});

type Requirement = BaseDefinition["requirements"][number];
function meets(p: FakePlayer, r: Requirement): boolean {
  switch (r.type) {
    case "attribute":
      return (
        (p.attributes[r.attributeId as keyof typeof p.attributes] ?? 0) >=
        r.minimum
      );
    case "skill":
      return (p.skills[r.skillId] ?? 0) >= r.minimum;
    case "specialization":
      return (p.specializations[r.specializationId] ?? 0) >= r.minimum;
    case "condition": {
      if (r.conditionId === "hacking-module-equipped")
        return p.implants.some(
          (id) =>
            cyberwareCatalog.definitions[id]!.slot.id === "hacking-module",
        );
      return sets(p).some((ids) => {
        const items = ids.map((id) => catalogs.equipment[id]!);
        const weapons = items.filter((d) => d.type === "weapon");
        const shield = items.some((d) => d.type === "shield");
        const styles: Record<string, boolean> = {
          "active-style-dual-wield":
            !shield &&
            weapons.length === 2 &&
            weapons.every((w) => w.hands === 1),
          "active-style-single-weapon": !shield && weapons.length === 1,
          "active-style-shield":
            shield && weapons.length === 1 && weapons[0]!.hands === 1,
        };
        return styles[r.conditionId] ?? false;
      });
    }
    default:
      return false;
  }
}

test("les profils ont les prérequis de leurs techniques, sorts et scripts", () => {
  for (const p of fakePlayers) {
    const definitions = [
      ...p.techniques.map((id) => catalogs.techniques[id]!),
      ...p.spells.map((id) => catalogs.spells[id]!),
      ...p.scripts.map((id) => hackingCatalog.definitions[id]!),
    ];
    for (const definition of definitions) {
      const label = `${p.name} : ${definition.id}`;
      for (const r of definition.requirements)
        expect(meets(p, r), label).toBe(true);
      if (
        "requirementAlternatives" in definition &&
        definition.requirementAlternatives.length
      )
        expect(
          definition.requirementAlternatives.some((group) =>
            group.every((r) => meets(p, r)),
          ),
          label,
        ).toBe(true);
    }
  }
});

test("les sets sont portés, respectent les deux mains et couvrent les armes spécialisées", () => {
  for (const p of fakePlayers) {
    for (const ids of sets(p)) {
      let hands = 0;
      for (const id of ids) {
        expect(p.equipment).toContain(id);
        const item = catalogs.equipment[id]!;
        expect(["weapon", "shield"]).toContain(item.type);
        hands += item.type === "weapon" ? item.hands : 1;
      }
      expect(hands, p.name).toBeLessThanOrEqual(2);
    }
    // Une arme portée hors des deux sets reste dans l’inventaire.
    const available = p.equipment
      .map((id) => catalogs.equipment[id]!)
      .flatMap((d) =>
        d.type === "weapon" && d.attack.pool.type === "calculated"
          ? [d.attack.pool.specializationId]
          : [],
      );
    for (const id of p.techniques) {
      for (const r of catalogs.techniques[id]!.requirements) {
        if (
          r.type === "specialization" &&
          [
            "blades",
            "whips",
            "impact",
            "pistols",
            "crossbows",
            "snipers",
            "assault-rifles",
          ].includes(r.specializationId)
        )
          expect(available, `${p.name} : ${id}`).toContain(r.specializationId);
      }
    }
  }
  expect(player("fake-croc").weaponSets).toEqual([
    ["katana", "weighted-chain"],
    ["telescopic-baton"],
  ]);
  expect(player("fake-wok").weaponSets).toEqual([
    ["katana", "heavy-pistol"],
    ["telescopic-baton", "ballistic-shield"],
  ]);
  expect(sets(player("fake-brindille"))[0]).toEqual([
    "heavy-pistol",
    "light-pistol",
  ]);
});

test("les actions déjà résolues restent disponibles, y compris avec les variantes de tir", () => {
  const mage = combatant(player("fake-lys"));
  for (const id of [
    "force-bolt",
    "spark",
    "minor-heal",
    "rat-spirit",
    "hive-spirit",
  ])
    expect(mage.options.some((o) => o.id === id)).toBe(true);
  const croc = player("fake-croc");
  const fighter = combatant(croc);
  expect(
    fighter.options.some(
      (o) =>
        o.id.startsWith("shoulder-charge:") || o.id.startsWith("blade-dance:"),
    ),
  ).toBe(false);
  expect(
    fighter.options.some((o) => o.id === "precise-strike:weighted-chain"),
  ).toBe(false);
  expect(
    fighter.options.some((o) => o.id === "deadly-shot:hand-crossbow"),
  ).toBe(false);
  expect(
    activeOptions(fighter).some((o) => o.id === "precise-strike:katana"),
  ).toBe(true);
  expect(
    activeOptions(fighter).some((o) => o.id === "deadly-shot:marksman-rifle"),
  ).toBe(false);
  fighter.loadout!.sets[1] = ["marksman-rifle"];
  fighter.loadout!.active = 1;
  expect(
    activeOptions(fighter).some((o) => o.id === "deadly-shot:marksman-rifle"),
  ).toBe(true);
  // Préparer une variante ne modifie ni la fiche source ni un autre aperçu.
  expect(croc.weaponSets![1]).toEqual(["telescopic-baton"]);
  expect(combatant(croc).loadout!.sets[1]).toEqual(["telescopic-baton"]);
});
