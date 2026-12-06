import { describe, expect, test } from "bun:test";
import { cyberwareCatalog } from "../../../../content/catalogs/cyberware";
import {
  renderCyberwareChapter,
  cyberwareEditorial,
} from "../../../../content/catalogs/cyberware-editorial";
import { cyberwareCatalogCodec, type CyberwareDefinition } from "./cyberware";

const original = await Bun.file(
  new URL("./fixtures/cyberware-rulebook-v0.md", import.meta.url),
).text();
const atlas = (await Bun.file(
  new URL("../../../../content/rulebook/cyberware-icons.json", import.meta.url),
).json()) as { file: string; columns: number; rows: number; ids: string[] }[];
const expectedIds = [
  "data-jack",
  "subdermal-antenna",
  "neural-interface",
  "integrated-deck",
  "longwave-core",
  "mirror-core",
  "logic-coprocessor",
  "split-mind",
  "reflex-trigger",
  "wired-reflexes",
  "synaptic-tuning",
  "borrowed-time-node",
  "zoom-optics",
  "recorder-eye",
  "broad-spectrum-eyes",
  "deep-scan-eyes",
  "toxin-filter",
  "clot-pump",
  "auxiliary-heart",
  "stasis-core",
  "chroma-skin",
  "dermal-weave",
  "pheromone-glands",
  "null-skin",
  "retractable-blade",
  "grip-servo",
  "forearm-gun",
  "reinforced-arms",
  "cable-arm",
  "ram-fist",
  "spring-heels",
  "sprint-pistons",
  "blur-legs",
];
const get = (id: string): CyberwareDefinition => {
  const result = cyberwareCatalog.definitions[id];
  if (!result) throw new Error(id);
  return result;
};
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const normalize = (text: string) =>
  text
    .split("\n")
    .map((line) =>
      line.startsWith("|")
        ? line
            .split("|")
            .map((cell) => (/^\s*[-:]+\s*$/.test(cell) ? "---" : cell.trim()))
            .join("|")
        : line,
    )
    .join("\n");
const getAbility = (id: string, abilityId: string) => {
  const found = get(id).abilities.find((item) => item.id === abilityId);
  if (!found) throw new Error(`${id}/${abilityId}`);
  return found;
};

describe("Cyberware catalogue Codec V2", () => {
  test("covers exactly the 33 historical IDs, all six fields, source and illustrations", () => {
    expect(Object.keys(cyberwareCatalog.definitions)).toEqual(expectedIds);
    const historicalRows = original
      .split("\n")
      .filter((line) => line.startsWith("| `"))
      .map((line) =>
        line
          .split("|")
          .slice(1, -1)
          .map((cell) => cell.trim()),
      );
    expect(historicalRows).toHaveLength(33);
    for (const [idCell, tier, name, price, metal, text] of historicalRows) {
      const id = idCell!.replaceAll("`", "");
      const value = get(id);
      expect([
        value.tier,
        value.name,
        value.price,
        value.metal,
        value.rulesText,
      ]).toEqual([
        Number(tier),
        name,
        Number(price!.replaceAll(" ", "")),
        Number(metal),
        text,
      ]);
      expect(value.id).toBe(id);
      expect(value.revision).toBe(1);
      expect(value.source.chapter).toBe("cyberware");
      expect(value.requirements).toEqual([]);
      expect(value.purchase).toEqual({ currency: "money", xpAllowed: false });
      const image = atlas.find((item) => item.ids.includes(id))!;
      expect(value.illustration).toEqual({
        type: "atlas",
        file: image.file,
        columns: image.columns,
        rows: image.rows,
        index: image.ids.indexOf(id),
      });
      expect(value.references).toContainEqual({
        catalogType: "hacking",
        definitionId: "cascade-burn",
        revision: 1,
      });
    }
  });

  test("renders implant cards and their metal costs in the rulebook", async () => {
    const chapter = renderCyberwareChapter();
    const projection = await Bun.file(
      new URL("../../../../content/rulebook/cyberware.md", import.meta.url),
    ).text();
    expect(normalize(chapter).trim()).toBe(
      normalize(
        projection.replace(/\n<!-- Généré depuis [^\n]+ -->\n/, ""),
      ).trim(),
    );
    const cards = (text: string) =>
      normalize(text.slice(text.indexOf("| Identifiant")));
    expect(cards(chapter)).toBe(
      cards(original)
        .replaceAll("|Charge|", "|Métal|")
        .replace(/^(\|`[^`]+`\|\d+\|[^|]+\|[\d ]+)\|/gm, "$1\u00a0¥|"),
    );
    expect(chapter).toContain("6 − Métal");
    expect(chapter).toContain("4 points de Métal");
    expect(
      cyberwareEditorial.tables.flatMap((table) => table.definitionIds),
    ).toEqual(expectedIds);
    const changed = cyberwareCatalogCodec.decode(
      cyberwareCatalogCodec.encode(cyberwareCatalog),
    );
    changed.definitions["data-jack"]!.price = 1234;
    changed.definitions["data-jack"]!.rulesText = "Effet révisé";
    expect(renderCyberwareChapter(changed)).toContain(
      "| `data-jack` | 1 | Port de données | 1 234\u00a0¥ | 1 | Effet révisé |",
    );
  });

  test("round-trips the complete catalogue with stable bytes and isolated copies", () => {
    const bytes = cyberwareCatalogCodec.encode(cyberwareCatalog);
    const first = cyberwareCatalogCodec.decode(bytes);
    const second = cyberwareCatalogCodec.decode(bytes);
    expect(plain(first)).toEqual(plain(cyberwareCatalog));
    expect(cyberwareCatalogCodec.encode(first)).toEqual(bytes);
    first.definitions["ram-fist"]!.attacks[0]!.dice = { type: "none" };
    first.definitions["data-jack"]!.installation.streetTest.attributeIds.push(
      "mind",
    );
    first.definitions["stasis-core"]!.state[0] = {
      type: "counter",
      id: "stasis-core-uses",
      initial: 0,
      maximum: 1,
      resetsOn: [],
    };
    expect(plain(second)).toEqual(plain(cyberwareCatalog));
    expect(get("ram-fist").attacks[0]!.dice).toEqual({
      type: "effects",
      count: 5,
    });
  });

  test("keeps installation prices based on the catalogue and exclusive discounts", () => {
    for (const value of Object.values(cyberwareCatalog.definitions)) {
      expect(value.installation).toMatchObject({
        clinicPrice: {
          type: "formula",
          divisor: 100,
          terms: [
            {
              source: { type: "context", key: "catalog-price" },
              coefficient: 20,
            },
          ],
        },
        streetPrice: {
          type: "formula",
          divisor: 100,
          terms: [
            {
              source: { type: "context", key: "catalog-price" },
              coefficient: 5,
            },
          ],
        },
        removalPrice: {
          type: "formula",
          divisor: 100,
          terms: [
            {
              source: { type: "context", key: "catalog-price" },
              coefficient: 10,
            },
          ],
        },
        secondHandPrice: { divisor: 2 },
        defectivePrice: { divisor: 4 },
        refurbishmentPrice: { divisor: 2 },
        streetTest: {
          attributeIds: ["grit"],
          difficulty: {
            type: "reference",
            source: { type: "context", key: "implant-tier" },
          },
        },
        streetFailure: { defective: true, convalescenceMultiplier: 2 },
        convalescenceDiceModifier: -1,
        inactiveDuringConvalescence: true,
        removalClinicOnly: true,
        removalUsesSameConvalescence: true,
        metalRemovedOn: "convalescence-end",
        discountsStack: false,
        feesUseCatalogPrice: true,
        creationAlreadyInstalled: true,
        creationInstallationFee: 0,
        creationConvalescenceDays: 0,
      });
      expect(value.installation.secondHandMetalIncrease).toBe(
        value.module ? 0 : 1,
      );
    }
  });

  test("defines the magic ceiling and dependent vulnerability from metal without current character state", () => {
    for (const value of Object.values(cyberwareCatalog.definitions)) {
      expect(value.hostRules).toMatchObject({
        usableMagicMinimum: 0,
        dependentMetalMinimum: 4,
        magicPurchasePreserved: true,
        spellAccessMagicThresholds: [3, 2],
      });
      expect(value.hostRules.usableMagicCeiling).toEqual({
        type: "formula",
        base: 6,
        terms: [
          {
            source: { type: "stat", statId: "metal", subject: "self" },
            coefficient: -1,
          },
        ],
      });
      expect(value.vulnerability).toMatchObject({
        disablingStatusId: "short-circuited",
        disablesAttributeBonuses: true,
        disablesIntegratedWeapons: true,
        recalculateDerivedStats: true,
        preserveCurrentHealth: true,
        preserveCurrentFatigue: true,
        defectiveOnly: true,
        failureEffectDieFace: 1,
        activationCheck: { dice: 1, sides: 6, failureFace: 1 },
        activationCheckWithoutEffectDiceOnly: true,
        passiveCheckAlwaysActiveOnly: true,
        passiveCheckEventId: "combat-start",
        failureOnShortCircuit: true,
        finishCurrentAttack: true,
        inactiveUntilRepaired: true,
        repairOutsideCombat: true,
      });
      expect(
        getAbility(value.id, "dependent-short-circuit").effects[0],
      ).toMatchObject({
        operation: { type: "apply-status", statusId: "slowed" },
        duration: { type: "while", conditionId: "short-circuited" },
        conditions: [
          {
            type: "comparison",
            operator: ">=",
            right: { type: "fixed", value: 4 },
          },
        ],
      });
      expect(value).not.toHaveProperty("currentHealth");
      expect(value).not.toHaveProperty("connectedNetworkId");
    }
  });

  test("modules declare all local/remote bonuses, ranges and exceptions", () => {
    const expected = [
      ["data-jack", 1, undefined, undefined],
      ["subdermal-antenna", 0, 3, -1],
      ["neural-interface", 1, 6, 0],
      ["integrated-deck", 2, undefined, undefined],
      ["longwave-core", 2, 15, 1],
      ["mirror-core", 1, 8, 0],
    ] as const;
    expect(
      Object.values(cyberwareCatalog.definitions)
        .filter((value) => value.module)
        .map((value) => value.id),
    ).toEqual(expected.map((row) => row[0]));
    for (const [id, local, range, remote] of expected) {
      const value = get(id);
      expect(value.metal).toBe(1);
      expect(value.slot).toEqual({
        id: "hacking-module",
        capacity: 1,
        excludesEquipment: [],
      });
      expect(value.module).toMatchObject({
        requiredForHacking: true,
        maximumModules: 1,
        fixedMetal: 1,
        maximumConnectedNetworks: 1,
        arrivalNode: "access",
        local: {
          bonusDice: local,
          connectionActions: id === "integrated-deck" ? 0 : 1,
        },
      });
      if (range === undefined) expect(value.module!.remote).toBeUndefined();
      else {
        expect(value.module!.remote).toMatchObject({
          rangeCells: range,
          bonusDice: remote,
          connectionActions: 1,
          lineOfSight: true,
        });
        expect(local - remote!).toBeGreaterThanOrEqual(1);
      }
    }
    expect(
      get("longwave-core").module!.remote!.lineOfSightWaivedForStatusId,
    ).toBe("marked");
    expect(getAbility("mirror-core", "mirror-reconnect")).toMatchObject({
      activation: { type: "reaction", eventId: "would-disconnect" },
      costs: [{ type: "reaction-points", amount: 1 }],
      limits: [
        { id: "mirror-once-per-combat", uses: 1, resetsOn: "combat-end" },
      ],
    });
  });

  test("the three integrated weapons use shared attacks and scoped disarm immunity", () => {
    expect(
      Object.values(cyberwareCatalog.definitions)
        .filter((value) => value.integratedWeapon)
        .map((value) => value.id),
    ).toEqual(["retractable-blade", "forearm-gun", "ram-fist"]);
    for (const [id, specializationId, count, piercing] of [
      ["retractable-blade", "blades", 1, 0],
      ["forearm-gun", "pistols", 2, 0],
      ["ram-fist", "unarmed", 5, 1],
    ] as const) {
      const value = get(id);
      expect(value.integratedWeapon).toEqual({
        id: "integrated-weapon",
        weaponSetHands: 1,
        immuneToStatusIds: ["disarmed"],
        followsWeaponAndStyleRules: true,
      });
      expect(value.attacks[0]).toMatchObject({
        pool: { type: "calculated", specializationId },
        dice: { type: "effects", count },
        damage: {
          type: "successes",
          resourceId: "health",
          bonus: { type: "fixed", value: 0 },
        },
        piercing,
        costs: [{ type: "action-points", amount: 1 }],
      });
    }
    expect(get("forearm-gun").attacks[0]!.range).toEqual({
      type: "cells",
      distance: { type: "fixed", value: 8 },
    });
    expect(
      get("ram-fist").attacks[0]!.abilities.find(
        (value) => value.id === "ram-lightning-prone",
      ),
    ).toMatchObject({
      costs: [{ type: "lightning", amount: 2 }],
      effects: [
        {
          operation: { type: "apply-status", statusId: "prone" },
          duration: { type: "status-default" },
        },
      ],
    });
    expect(get("cable-arm").integratedWeapon).toBeUndefined();
    expect(get("cable-arm").attacks[0]).toMatchObject({
      pool: { specializationId: "whips" },
      damage: { type: "none" },
      dice: { type: "none" },
      costs: [
        { type: "action-points", amount: 1 },
        {
          type: "fatigue",
          amount: { type: "fixed", value: 2 },
          overflow: "unspecified",
        },
      ],
    });
    expect(get("cable-arm").attacks[0]!.abilities[0]).toMatchObject({
      activationConditions: [
        {
          type: "comparison",
          operator: ">=",
          right: { type: "fixed", value: 2 },
        },
      ],
      effects: [
        { operation: { type: "movement", direction: "toward-source" } },
      ],
    });
  });

  test("keeps attribute/armor exclusivity, slot exclusions and activation limits", () => {
    const boosts = Object.values(cyberwareCatalog.definitions).filter((value) =>
      value.abilities.some((ability) =>
        ability.effects.some(
          (effect) => effect.operation.type === "attribute-modifier",
        ),
      ),
    );
    expect(boosts.map((value) => value.id)).toEqual([
      "logic-coprocessor",
      "synaptic-tuning",
      "reinforced-arms",
    ]);
    expect(
      boosts.map(
        (value) =>
          value.abilities
            .flatMap((ability) => ability.effects)
            .find((effect) => effect.operation.type === "attribute-modifier")!
            .operation,
      ),
    ).toEqual([
      {
        type: "attribute-modifier",
        attributeId: "mind",
        amount: { type: "fixed", value: 1 },
      },
      {
        type: "attribute-modifier",
        attributeId: "finesse",
        amount: { type: "fixed", value: 1 },
      },
      {
        type: "attribute-modifier",
        attributeId: "muscle",
        amount: { type: "fixed", value: 1 },
      },
    ]);
    const armor = Object.values(cyberwareCatalog.definitions).filter((value) =>
      value.abilities.some((ability) =>
        ability.effects.some(
          (effect) =>
            effect.operation.type === "modifier" &&
            effect.operation.statId === "armor",
        ),
      ),
    );
    expect(armor.map((value) => value.id)).toEqual(["dermal-weave"]);
    expect(get("logic-coprocessor").slot.excludesEquipment).toEqual(["helmet"]);
    expect(get("blur-legs").slot.excludesEquipment).toEqual(["boots"]);
    expect(getAbility("split-mind", "network-action")).toMatchObject({
      costs: [
        {
          type: "fatigue",
          amount: { type: "fixed", value: 2 },
          overflow: "unspecified",
        },
      ],
      limits: [
        { id: "network-action-once-per-turn", uses: 1, resetsOn: "turn-start" },
      ],
    });
    expect(
      getAbility("borrowed-time-node", "borrowed-time").activationConditions,
    ).toEqual([
      { type: "status", statusId: "stunned", subject: "self", present: false },
    ]);
    expect(get("stasis-core").state).toEqual([
      {
        type: "counter",
        id: "stasis-core-uses",
        initial: 1,
        maximum: 1,
        resetsOn: [],
      },
    ]);
    expect(
      getAbility("deep-scan-eyes", "deep-scan").effects.find(
        (value) => value.id === "deep-scan-boundaries",
      )!.operation,
    ).toMatchObject({
      type: "adjudicate",
      parameters: {
        maximumThicknessCells: { type: "number", value: 1 },
        rangeCells: { type: "number", value: 10 },
        attacksBlockedByWalls: { type: "boolean", value: true },
      },
    });
  });

  test("rejects malformed schemas, identities and external family headers", () => {
    const invalid = structuredClone(cyberwareCatalog);
    invalid.definitions["data-jack"]!.price = -1;
    expect(() => cyberwareCatalogCodec.encode(invalid)).toThrow();
    invalid.definitions["data-jack"]!.price = 1500;
    invalid.definitions["data-jack"]!.id = "other-id";
    expect(() => cyberwareCatalogCodec.encode(invalid)).toThrow();
    const extra = structuredClone(cyberwareCatalog);
    Object.assign(extra.definitions["data-jack"]!, { currentHealth: 10 });
    expect(() => cyberwareCatalogCodec.encode(extra)).toThrow();
    const bytes = cyberwareCatalogCodec.encode(cyberwareCatalog);
    const wrongFamily = bytes.slice();
    wrongFamily.set(
      new TextEncoder().encode("equipment"),
      Buffer.from(wrongFamily).indexOf("cyberware"),
    );
    expect(() => cyberwareCatalogCodec.decode(wrongFamily)).toThrow();
    const trailing = new Uint8Array(bytes.length + 1);
    trailing.set(bytes);
    expect(() => cyberwareCatalogCodec.decode(trailing)).toThrow();
  });
});
