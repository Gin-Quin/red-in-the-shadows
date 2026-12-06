import { describe, expect, test } from "bun:test";
import { metatypesCatalog } from "../../../../content/catalogs/metatypes";
import { renderMetatypesSection } from "../../../../content/catalogs/metatypes-editorial";
import { metatypesCatalogCodec, type MetatypeDefinition } from "./metatypes";

const ids = ["human", "elf", "dwarf", "ork", "troll"];
const get = (id: string): MetatypeDefinition =>
  metatypesCatalog.definitions[id]!;
const bytes = metatypesCatalogCodec.encode(metatypesCatalog);
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const effects = (id: string) =>
  get(id).abilities.flatMap((ability) => ability.effects);
/** Ignore table alignment only, preserving every cell, paragraph, image and link. */
const normalizeMarkdown = (markdown: string) =>
  markdown
    .split("\n")
    .map((line) => {
      if (!line.startsWith("|")) return line;
      const cells = line
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim());
      return cells.every((cell) => /^-+$/.test(cell))
        ? "|separator|"
        : `|${cells.join("|")}|`;
    })
    .join("\n");

describe("catalogue de métatypes V1", () => {
  test("les cinq modèles portent les IDs convenus, les coûts et les références révisées", () => {
    expect(Object.keys(metatypesCatalog.definitions)).toEqual(ids);
    expect(ids.map((id) => get(id).creationCost)).toEqual([0, 10, 10, 10, 10]);
    for (const id of ids) {
      expect(get(id)).toMatchObject({
        id,
        revision: 1,
        source: { chapter: "creation" },
        requirements: [],
        state: [],
        references: [
          {
            catalogType: "core",
            definitionId: "rule:attribute-rank-cost-multiplier",
            revision: 1,
          },
        ],
      });
      expect(get(id).tier).toBeUndefined();
    }
    expect(get("human").abilities).toEqual([]);
  });

  test("les modificateurs exacts s’appliquent au rang acheté avec plancher affiché à 1", () => {
    const expected = {
      human: [],
      elf: [
        ["finesse", 1],
        ["grit", -1],
      ],
      dwarf: [
        ["grit", 1],
        ["finesse", -1],
      ],
      ork: [
        ["muscle", 1],
        ["mind", -1],
      ],
      troll: [
        ["grit", 1],
        ["mind", -1],
      ],
    };
    for (const id of ids) {
      const modifiers = effects(id).filter(
        (effect) => effect.operation.type === "attribute-modifier",
      );
      expect(
        modifiers.map((effect) => {
          const operation = effect.operation;
          if (operation.type !== "attribute-modifier")
            throw new Error("Attribut attendu");
          expect(effect.duration).toEqual({ type: "permanent" });
          return [
            operation.attributeId,
            operation.amount.type === "fixed"
              ? operation.amount.value
              : undefined,
          ];
        }),
      ).toEqual(expected[id as keyof typeof expected]);
      expect(get(id).attributePurchase).toEqual({
        initialPurchasedRank: 1,
        displayedRankMinimum: 1,
        modifierAppliesTo: "purchased-rank",
        creationCostBasis: "purchased-rank",
      });
    }
    const grit = effects("elf").find(
      (effect) => effect.id === "grit-penalty",
    )!.operation;
    if (grit.type !== "attribute-modifier" || grit.amount.type !== "fixed")
      throw new Error("Malus attendu");
    expect(
      Math.max(
        get("elf").attributePurchase.displayedRankMinimum,
        1 + grit.amount.value,
      ),
    ).toBe(1);
    expect(
      Math.max(
        get("elf").attributePurchase.displayedRankMinimum,
        4 + grit.amount.value,
      ),
    ).toBe(3);
    expect(renderMetatypesSection()).toContain(
      "un elfe qui veut Grit 3 achète Grit 4",
    );
  });

  test("PV, vision, poison et Souffler restent des effets communs inspectables", () => {
    for (const [id, health, vision] of [
      ["dwarf", 2, "thermal"],
      ["troll", 3, "thermal"],
    ] as const) {
      expect(effects(id)).toContainEqual(
        expect.objectContaining({
          duration: { type: "permanent" },
          operation: {
            type: "modifier",
            statId: "max-health",
            mode: "add",
            amount: { type: "fixed", value: health },
          },
        }),
      );
      expect(effects(id)).toContainEqual(
        expect.objectContaining({
          operation: { type: "vision", mode: vision },
        }),
      );
    }
    for (const id of ["elf", "ork"])
      expect(effects(id)).toContainEqual(
        expect.objectContaining({
          operation: { type: "vision", mode: "night" },
        }),
      );
    expect(get("dwarf").poisonExpiry).toMatchObject({
      id: "poison-expiry",
      statusId: "poisoned",
      afterTurns: 3,
      requiresHealing: false,
      timing: { type: "unspecified" },
    });
    expect(
      get("dwarf").abilities.find((ability) => ability.id === "poison-expiry"),
    ).toMatchObject({
      activation: {
        type: "triggered",
        eventId: "status-duration-elapsed",
        choice: "automatic",
      },
      activationConditions: [
        {
          type: "status",
          statusId: "poisoned",
          subject: "self",
          present: true,
        },
        {
          type: "comparison",
          left: {
            type: "reference",
            source: { type: "context", key: "poisoned-elapsed-turns" },
          },
          operator: ">=",
          right: { type: "fixed", value: 3 },
        },
      ],
      effects: [
        {
          operation: { type: "remove-status", statusId: "poisoned" },
          duration: { type: "immediate" },
        },
      ],
    });
    expect(
      get("ork").abilities.find((ability) => ability.id === "breathe-healing"),
    ).toMatchObject({
      activation: {
        type: "triggered",
        eventId: "breathe",
        choice: "automatic",
      },
      costs: [],
      targeting: { type: "self" },
      effects: [
        {
          operation: {
            type: "heal",
            resourceId: "health",
            amount: { type: "fixed", value: 1 },
          },
        },
      ],
    });
  });

  test("longévité et grande taille n’ajoutent aucune durée chiffrée ni règle de taille", () => {
    for (const [id, handlerId, instruction] of [
      ["elf", "longevity", "longévité (plusieurs siècles)"],
      ["troll", "large-size", "grande taille"],
    ] as const) {
      expect(
        effects(id).find((effect) => effect.id === handlerId)!.operation,
      ).toEqual({
        type: "adjudicate",
        handlerId,
        instruction,
        references: [],
      });
    }
  });

  test("le round-trip conserve toutes les données et des octets stables", () => {
    const restored = metatypesCatalogCodec.decode(bytes);
    expect(plain(restored)).toEqual(plain(metatypesCatalog));
    expect(metatypesCatalogCodec.encode(restored)).toEqual(bytes);
    expect(renderMetatypesSection(restored)).toBe(renderMetatypesSection());
  });

  test("les copies restent indépendantes de la source et leurs changements sont rendus", () => {
    const first = metatypesCatalogCodec.decode(bytes);
    const second = metatypesCatalogCodec.decode(bytes);
    first.definitions.ork!.creationCost = 11;
    first.definitions.ork!.abilities.find(
      (ability) => ability.id === "breathe-healing",
    )!.effects[0]!.operation = {
      type: "heal",
      resourceId: "health",
      amount: { type: "fixed", value: 2 },
    };
    first.definitions.elf!.attributePurchase.displayedRankMinimum = 2;
    first.definitions.elf!.references[0]!.revision = 2;
    expect(plain(second)).toEqual(plain(metatypesCatalog));
    expect(renderMetatypesSection(first)).toContain(
      "l’action Souffler rend aussi 2 PV",
    );
    expect(renderMetatypesSection(first)).toContain("| Ork | 11 |");
    expect(renderMetatypesSection(first)).toContain("sans descendre sous 2");
    expect(
      metatypesCatalogCodec.decode(metatypesCatalogCodec.encode(first))
        .definitions.ork!.creationCost,
    ).toBe(11);
  });

  test("la section de création restitue le tableau, les règles et les fiches de l’ancien chapitre", async () => {
    const historical = await Bun.file(
      new URL("./fixtures/metatypes-v0.md", import.meta.url),
    ).text();
    const section = normalizeMarkdown(renderMetatypesSection());
    for (const line of normalizeMarkdown(historical).split("\n"))
      if (/^(\||- |!\[)/.test(line))
        expect(section).toContain(line.replace("(creation#couts)", "(#couts)"));
  });

  test("le témoin binaire V1 se décode avec ses propres données", async () => {
    const historical = new Uint8Array(
      await Bun.file(
        new URL("./fixtures/metatypes-v1.codec", import.meta.url),
      ).arrayBuffer(),
    );
    const restored = metatypesCatalogCodec.decode(historical);
    expect(Object.keys(restored.definitions)).toEqual(ids);
    expect(restored.definitions.dwarf!.poisonExpiry!.afterTurns).toBe(3);
    expect(metatypesCatalogCodec.encode(restored)).toEqual(historical);
  });
});
