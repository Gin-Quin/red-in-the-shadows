import { describe, expect, test } from "bun:test";

import {
  decodeEquipmentCatalog,
  encodeEquipmentCatalog,
  renderEquipmentChapter,
  validateEquipmentCatalog,
} from "./equipment-legacy";

const equipmentCatalog = decodeEquipmentCatalog(
  new Uint8Array(
    await Bun.file(
      new URL("./fixtures/equipment-v1.codec", import.meta.url),
    ).arrayBuffer(),
  ),
);
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const bytes = encodeEquipmentCatalog(equipmentCatalog);

describe("catalogue d’équipements V1", () => {
  test("les 103 équipements et toutes leurs données survivent à la sauvegarde", () => {
    const restored = decodeEquipmentCatalog(bytes);
    expect(Object.keys(restored.equipment)).toHaveLength(103);
    expect(plain(restored)).toEqual(plain(equipmentCatalog));
    expect(encodeEquipmentCatalog(restored)).toEqual(bytes);
    expect(renderEquipmentChapter(restored, "equipement")).toBe(
      renderEquipmentChapter(equipmentCatalog, "equipement"),
    );
  });

  test("une copie éditée reste indépendante du catalogue source et des anciennes sauvegardes", () => {
    const copy = decodeEquipmentCatalog(bytes);
    copy.equipment.katana!.name = "Katana de campagne";
    copy.contentRevision++;
    const saved = encodeEquipmentCatalog(copy);
    expect(decodeEquipmentCatalog(saved).equipment.katana!.name).toBe(
      "Katana de campagne",
    );
    expect(decodeEquipmentCatalog(bytes).equipment.katana!.name).toBe("Katana");
    expect(equipmentCatalog.equipment.katana!.name).toBe("Katana");
  });

  test("le fichier témoin V1 reste lisible indépendamment de la source actuelle", async () => {
    const fixture = new Uint8Array(
      await Bun.file(
        new URL("./fixtures/equipment-v1.codec", import.meta.url),
      ).arrayBuffer(),
    );
    const restored = decodeEquipmentCatalog(fixture);
    expect(restored.schemaVersion).toBe(1);
    expect(restored.contentRevision).toBe(1);
    expect(Object.keys(restored.equipment)).toHaveLength(103);
    expect(restored.equipment.katana).toMatchObject({
      name: "Katana",
      type: "weapon",
      effectDice: 3,
      price: 3000,
    });
    expect(encodeEquipmentCatalog(restored)).toEqual(fixture);
  });

  test("les versions inconnues, fichiers tronqués et octets supplémentaires sont refusés", () => {
    expect(() =>
      decodeEquipmentCatalog(new Uint8Array([99, ...bytes.slice(1)])),
    ).toThrow();
    expect(() => decodeEquipmentCatalog(bytes.slice(0, -1))).toThrow();
    expect(() => decodeEquipmentCatalog(new Uint8Array([...bytes, 0]))).toThrow(
      "Octets supplémentaires",
    );
  });

  test("les références cassées et les identifiants répétés sont refusés", () => {
    const copy = decodeEquipmentCatalog(bytes);
    const table = copy.chapters.equipement!.find(
      (block) => block.type === "table",
    )!;
    if (table.type !== "table") throw new Error("Table attendue");
    table.equipmentIds.push("does-not-exist");
    expect(() => validateEquipmentCatalog(copy)).toThrow("référence inconnue");
    table.equipmentIds.pop();
    table.equipmentIds.push("katana");
    expect(() => validateEquipmentCatalog(copy)).toThrow("identifiant répété");
  });

  test("un autre type de catalogue ou une valeur de coût invalide est refusé", () => {
    const copy = decodeEquipmentCatalog(bytes);
    copy.catalogType = "spells";
    expect(() => encodeEquipmentCatalog(copy)).toThrow("mauvais type");
    copy.catalogType = "equipment";
    copy.equipment.katana!.price = -1;
    expect(() => encodeEquipmentCatalog(copy)).toThrow("entier non négatif");
  });

  test("les mots-clés et effets payés restent distincts et les effets combinés sont atomiques", () => {
    const catalog = decodeEquipmentCatalog(bytes);
    const hammer = catalog.equipment["piston-hammer"]!;
    expect(hammer).toMatchObject({
      type: "weapon",
      hands: 2,
      effectDice: 6,
      piercing: 1,
    });
    expect(
      hammer.abilities.find((ability) => ability.lightning === 2)?.operations,
    ).toEqual([
      { type: "apply-status", status: "prone", levels: undefined },
      { type: "push", cells: 2 },
    ]);
    const whip = catalog.equipment["filament-whip"]!;
    expect(whip).toMatchObject({ type: "weapon", piercing: 0 });
    expect(
      whip.abilities.find((ability) =>
        ability.operations.some((op) => op.type === "piercing"),
      ),
    ).toMatchObject({ lightning: 1 });
    expect(catalog.rules.lightning).toMatchObject({
      repeatable: true,
      requiresAttackSuccess: true,
      requiresDamage: false,
    });
    expect(catalog.keywords.reach?.rangeCells).toBe(2);
    expect(catalog.keywords["automatic-fire"]).toMatchObject({
      actionPoints: 2,
      areaWidth: 3,
      areaHeight: 3,
    });
    expect(catalog.equipment["riot-shield"]!.abilities[0]).toMatchObject({
      trigger: "parried-attack-missed",
      conditions: ["attacker-adjacent"],
      operations: [{ type: "push", cells: 1 }],
    });
  });

  test("les coûts, sauvegardes, alliés et effets différés des consommables sont structurés", () => {
    const catalog = decodeEquipmentCatalog(bytes);
    expect(catalog.equipment["fury-inhaler"]!.abilities[0]).toMatchObject({
      actionPoints: 1,
      duration: { type: "turns", count: 3 },
      conditions: ["melee-attack", "attack-deals-damage"],
      expirationOperations: [{ type: "spend-fatigue", amount: 3 }],
    });
    expect(catalog.equipment["flash-charge"]!.abilities[0]).toMatchObject({
      rangeCells: 6,
      area: { width: 3, height: 3, includesAllies: true },
      save: { skill: "Perception", successes: 3 },
    });
    expect(catalog.equipment["tremor-boots"]!.abilities[0]).toMatchObject({
      actionPoints: 1,
      fatigue: 3,
      limit: { count: 1, period: "combat" },
      target: "each-adjacent-character",
      save: { attributes: ["Muscle", "Finesse"], successes: 4 },
    });
    expect(
      catalog.equipment["lazarus-serum"]!.abilities[0]?.operations[0],
    ).toMatchObject({
      type: "resurrect",
      health: 0,
      unconscious: true,
      deadSinceAtMost: "end-of-target-last-turn",
    });
  });

  test("les décisions manquantes ne sont pas remplacées par des règles inventées", () => {
    const catalog = decodeEquipmentCatalog(bytes);
    const belts = Object.values(catalog.equipment).filter(
      (item) => item.type === "accessory" && item.slot === "belt",
    );
    expect(belts).toHaveLength(9);
    for (const belt of belts) expect(belt.unresolved.length).toBeGreaterThan(0);
    expect(catalog.equipment["fox-anklets"]!.abilities[0]).toMatchObject({
      activation: "unspecified",
      actionPoints: undefined,
      fatigue: 1,
    });
    expect(
      catalog.equipment["dead-voices-torc"]!.abilities[0]?.actionPoints,
    ).toBeUndefined();
    expect(
      catalog.equipment["smuggler-belt"]!.abilities[0]?.operations[0],
    ).not.toHaveProperty("itemCount");
  });

  test("les gadgets du hacking sont des équipements, les scripts et implants restent exclus", () => {
    expect(equipmentCatalog.equipment["tap-clamp"]).toMatchObject({
      type: "gadget",
      destroyedAfterUse: true,
      price: 600,
    });
    expect(equipmentCatalog.equipment["signal-sniffer"]).toMatchObject({
      type: "gadget",
      destroyedAfterUse: false,
      price: 1500,
    });
    expect(equipmentCatalog.equipment["neural-interface"]).toBeUndefined();
    expect(equipmentCatalog.equipment["feedback-surge"]).toBeUndefined();
  });
});
