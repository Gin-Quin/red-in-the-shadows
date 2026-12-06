import { describe, expect, test } from "bun:test";
import { spellsCatalog } from "../../../../content/catalogs/spells";
import { renderSpellsChapter } from "../../../../content/catalogs/spells-editorial";
import { spellsCatalogCodec } from "./spells";
import { fixed, type RuleEffect } from "../shared";
import atlases from "../../../../content/rulebook/spell-icons.json";

const original = await Bun.file(
  new URL("./fixtures/spells-rulebook-v0.md", import.meta.url),
).text();
const originalRows = original
  .split("\n")
  .filter((line) => line.startsWith("| `"))
  .map((line) =>
    line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim()),
  );
const definitions = spellsCatalog.definitions;
const get = (id: string) => {
  const value = definitions[id];
  if (!value) throw new Error(`Définition manquante : ${id}`);
  return value;
};
const effects = (id: string): RuleEffect[] =>
  get(id).abilities.flatMap((ability) => ability.effects);
const findEffect = (id: string, effectId: string): RuleEffect => {
  const value = effects(id).find((effect) => effect.id === effectId);
  if (!value) throw new Error(`Effet manquant : ${id}/${effectId}`);
  return value;
};
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
function normalizeChapter(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .split("\n")
    .filter((line) => !/^\|[\s:|-]+\|$/.test(line))
    .map((line) =>
      line.startsWith("|")
        ? line
            .split("|")
            .map((cell) => cell.trim())
            .join("|")
        : line,
    )
    .join("\n")
    .trim();
}

describe("Catalogue sorts et invocations V1", () => {
  test("les 63 IDs, toutes les valeurs initiales et la prose du livre sont préservés", () => {
    expect(originalRows).toHaveLength(63);
    expect(Object.keys(definitions).sort()).toEqual(
      originalRows.map((row) => row[0]!.replaceAll("`", "")).sort(),
    );
    expect(
      Object.values(definitions).filter((value) => value.kind === "spell"),
    ).toHaveLength(30);
    expect(
      Object.values(definitions).filter((value) => value.kind === "invocation"),
    ).toHaveLength(33);
    // Le chapitre « Sorts » est devenu « Magie » : son titre, son introduction
    // et l’accès par rang de Magic mentionnent aussi les techniques magiques,
    // présentées après les invocations.
    const chapter = renderSpellsChapter();
    expect(
      normalizeChapter(
        chapter.slice(0, chapter.indexOf("\n## Techniques magiques")),
      ),
    ).toBe(
      normalizeChapter(
        original
          .replace(
            "l’**Essence restante** (6 − Charge des [implants](cyberware#implants-et-magie))",
            "**6 − [Métal](cyberware#implants-et-magie)**, avec un minimum de 0",
          )
          .replace(
            "# Sorts\n\nLe coût des sorts et des invocations se mesure",
            "# Magie\n\nUn mage lance des sorts, invoque des créatures ou renforce son propre corps. Le coût des sorts, des invocations et des techniques magiques se mesure",
          )
          .replace("## Magie\n", "## Accès à la magie\n")
          .replace(
            "**Summoning** (invocations).",
            "**Summoning** (invocations). Les adeptes y associent leurs compétences de combat.",
          )
          .replace(
            "sorts et invocations de tier 1",
            "sorts, invocations et techniques magiques de tier 1",
          )
          .replace(
            "tous les sorts (tiers 2 et 3)",
            "tous les sorts, invocations et techniques magiques (tiers 2 et 3)",
          ),
      ),
    );
    for (const row of originalRows) {
      const value = get(row[0]!.replaceAll("`", ""));
      expect(value.id).toBe(row[0]!.replaceAll("`", ""));
      expect(value.name).toBe(row[2]!);
      expect(value.tier).toBe(Number(row[1]));
      expect(value.revision).toBe(1);
      expect(value.fatigue).toBe(Number(row[value.kind === "spell" ? 3 : 4]));
      expect(value.rulesText).toBe(row[value.kind === "spell" ? 5 : 6]!);
      expect(value.requirements).toContainEqual({
        type: "attribute",
        attributeId: "magic",
        minimum: value.tier === 1 ? 2 : 3,
      });
    }
  });

  test("round-trip complet, octets stables et copies indépendantes", () => {
    const bytes = spellsCatalogCodec.encode(spellsCatalog);
    const first = spellsCatalogCodec.decode(bytes);
    const second = spellsCatalogCodec.decode(bytes);
    expect(plain(first)).toEqual(plain(spellsCatalog));
    expect(spellsCatalogCodec.encode(first)).toEqual(bytes);
    first.definitions["force-bolt"]!.name = "Copie de campagne";
    first.definitions["force-bolt"]!.abilities[0]!.effects.push(
      findEffect("night-eyes", "night-vision"),
    );
    expect(second.definitions["force-bolt"]!.name).toBe("Trait de force");
    expect(
      second.definitions["force-bolt"]!.abilities[0]!.effects,
    ).toHaveLength(0);
    expect(get("force-bolt").name).toBe("Trait de force");
    expect(() =>
      spellsCatalogCodec.decode(new Uint8Array([...bytes, 0])),
    ).toThrow();
  });

  test("coûts d’action et de fatigue, dépassement en PV et restriction des sorts puissants", () => {
    for (const value of Object.values(definitions)) {
      const cast = value.abilities[0]!;
      expect(cast.costs).toEqual([
        { type: "action-points", amount: 1 },
        { type: "fatigue", amount: fixed(value.fatigue), overflow: "health" },
      ]);
      expect(cast.activation).toEqual({ type: "action" });
      if (value.powerful) {
        expect(cast.activationConditions).toContainEqual({
          type: "fact",
          factId: "other-offensive-action-this-turn",
          subject: value.kind === "spell" ? "caster" : "summoner",
          expected: false,
        });
        expect(
          cast.effects.some(
            (effect) =>
              effect.operation.type === "modify-rule" &&
              effect.operation.ruleId === "no-other-offensive-action-this-turn",
          ),
        ).toBe(true);
      }
    }
    expect(
      Object.values(definitions)
        .filter((value) => value.kind === "spell" && value.powerful)
        .map((value) => value.id),
    ).toEqual(["fireball", "chain-lightning", "inferno"]);
  });

  test("tous les dés de pouvoir, Perforant et effets en éclairs sont structurés", () => {
    const expected = {
      "force-bolt": [1, 0],
      spark: [1, 0],
      "frost-shard": [1, 0],
      fireball: [3, 0],
      "lightning-bolt": [3, 2],
      shockwave: [2, 0],
      "chain-lightning": [4, 0],
      inferno: [4, 0],
    };
    for (const [id, [count, piercing]] of Object.entries(expected)) {
      const value = get(id);
      const attack = value.attacks[0]!;
      expect(attack.dice).toEqual({ type: "power", count: count! });
      expect(attack.piercing).toBe(piercing!);
      expect(attack.pool).toEqual({
        type: "calculated",
        attributeIds: ["magic"],
        attributeCombination: "sum",
        skillId: "sorcery",
        specializationId: "destruction",
      });
      expect(attack.damage).toEqual({
        type: "successes",
        resourceId: "health",
        bonus: fixed(0),
      });
      expect(
        value.abilities.find((ability) => ability.id === "power-backlash")
          ?.effects[0]?.operation,
      ).toEqual({
        type: "inflict-fatigue",
        amount: fixed(1),
        overflowToHealth: true,
      });
      const text = value.rulesText
        .split(" ; ")
        .filter((part) => part.startsWith("⚡"));
      expect(attack.abilities).toHaveLength(text.length);
      text.forEach((part, index) => {
        expect(attack.abilities[index]!.costs).toEqual([
          { type: "lightning", amount: part.match(/^⚡+/u)![0].length },
        ]);
        expect(attack.abilities[index]!.activationConditions).toContainEqual({
          type: "fact",
          factId: "attack-hit",
          subject: "target",
          expected: true,
        });
      });
    }
    for (const [id, amount] of [
      ["force-bolt", 1],
      ["fireball", 1],
      ["lightning-bolt", 1],
      ["chain-lightning", 3],
      ["inferno", 2],
    ] as const) {
      expect(
        get(id).attacks[0]!.abilities.find(
          (ability) => ability.id === "lightning-damage",
        )?.effects[0]?.operation,
      ).toMatchObject({
        type: "modifier",
        statId: "damage",
        amount: fixed(amount),
        scope: "incoming-attack",
      });
    }
    expect(
      get("shockwave").attacks[0]!.abilities[0]!.effects[0]!.operation,
    ).toEqual({
      type: "movement",
      kind: "forced",
      distance: fixed(1),
      direction: "away-from-source",
    });
    const bounce = get("chain-lightning").attacks[0]!.abilities.find(
      (ability) => ability.id === "lightning-bounce",
    )!;
    expect(bounce.targeting).toMatchObject({
      type: "selected",
      range: { type: "cells", distance: fixed(3) },
    });
    expect(
      bounce.effects.find((effect) => effect.operation.type === "adjudicate")
        ?.operation,
    ).toMatchObject({
      parameters: {
        origin: { type: "text", value: "previous-target" },
        reuseSuccesses: { type: "boolean", value: true },
        reuseLightning: { type: "boolean", value: true },
        ownArmor: { type: "boolean", value: true },
      },
    });
  });

  test("géométries, relations et inclusion du lanceur sont explicites", () => {
    for (const [id, width, relation, includesSelf, origin] of [
      ["fireball", 3, "any", true, "selected-cell"],
      ["inferno", 5, "any", true, "selected-cell"],
      ["gravity-well", 3, "any", true, "selected-cell"],
      ["terror", 5, "enemy", false, "selected-cell"],
      ["mass-veil", 3, "ally", false, "caster"],
      ["healing-wave", 5, "ally", false, "caster"],
    ] as const) {
      expect(get(id).abilities[0]!.targeting).toMatchObject({
        type: "area",
        shape: { type: "square", width, height: width },
        relation,
        includesSelf,
        origin,
      });
    }
    expect(get("shockwave").attacks[0]!.targeting).toEqual({
      type: "area",
      shape: { type: "adjacent" },
      origin: "caster",
      relation: "any",
      includesSelf: false,
    });
  });

  test("résistance mentale, seuils et difficultés variables conservent leurs paramètres", () => {
    for (const [id, minimum] of [
      ["dazzle", 2],
      ["telltale-aura", 2],
      ["phantom-pain", 2],
      ["terror", 2],
    ] as const) {
      expect(get(id).tests[0]).toMatchObject({
        subject: "caster",
        skillId: "sorcery",
        specializationId: "illusion",
        difficulty: fixed(minimum),
        successThreshold: 4,
        bonusDice: {
          type: "formula",
          divisor: 3,
          rounding: "ceiling",
          terms: [
            {
              source: {
                type: "attribute",
                attributeId: "will",
                subject: "target",
              },
              coefficient: -1,
            },
          ],
        },
      });
    }
    expect(findEffect("phantom-pain", "knock-target-prone").conditions).toEqual(
      [
        {
          type: "comparison",
          left: {
            type: "reference",
            source: { type: "context", key: "spell-successes" },
          },
          operator: ">=",
          right: fixed(4),
        },
      ],
    );
    expect(
      findEffect("phantom-noise", "recognize-illusion").operation,
    ).toMatchObject({
      type: "perform-test",
      test: {
        skillId: "perception",
        difficulty: {
          type: "reference",
          source: { type: "context", key: "spell-successes" },
        },
      },
    });
    expect(get("invisibility").resolution).toBe("automatic");
    expect(get("gravity-well").attacks[0]!.damage).toEqual({ type: "none" });
    expect(get("stone-prison").attacks[0]!.damage).toEqual({ type: "none" });
    expect(
      findEffect("stone-prison", "restrain-target").operation,
    ).toMatchObject({
      type: "apply-status",
      statusId: "restrained",
      strength: {
        type: "reference",
        source: { type: "context", key: "spell-successes" },
      },
    });
  });

  test("soins, plafonnement, choix de purification et durées", () => {
    expect(
      findEffect("second-wind", "restore-fatigue").operation,
    ).toMatchObject({ type: "heal", resourceId: "fatigue", maximum: fixed(3) });
    expect(get("second-wind").abilities[0]!.targeting).toMatchObject({
      type: "selected",
      allowSelf: false,
    });
    expect(findEffect("purify", "purify-status").operation).toEqual({
      type: "remove-status-choice",
      statusIds: ["poisoned", "blinded"],
      count: 1,
    });
    expect(findEffect("heal", "heal-health").operation).toMatchObject({
      type: "heal",
      amount: {
        type: "formula",
        terms: [
          {
            source: { type: "context", key: "spell-successes" },
            coefficient: 2,
          },
        ],
      },
    });
    expect(findEffect("healing-wave", "remove-all-bleeding").operation).toEqual(
      { type: "remove-status", statusId: "bleeding" },
    );
    expect(findEffect("regeneration", "periodic-heal")).toMatchObject({
      duration: { type: "turns", count: 3, anchor: "caster" },
      trigger: { eventId: "turn-start", subject: "target" },
      operation: { type: "heal", amount: fixed(2) },
    });
    expect(findEffect("mirror-images", "mirror-precision")).toMatchObject({
      target: { type: "self" },
      operation: {
        type: "modifier",
        statId: "precision",
        amount: fixed(-1),
        scope: "incoming-attack",
      },
      duration: { type: "turns", count: 3 },
      endsOn: [{ eventId: "damaging-attack-hit", subject: "caster" }],
    });
    expect(findEffect("invisibility", "hide-target")).toMatchObject({
      duration: {
        type: "turns",
        count: 1,
        anchor: "target",
        expiresAt: "turn-end",
      },
      endsOn: [{ eventId: "attack", subject: "target" }],
    });
    expect(findEffect("night-eyes", "night-vision").duration).toEqual({
      type: "scene",
    });
    expect(findEffect("haste", "next-turn-action-point")).toMatchObject({
      trigger: { eventId: "next-turn-start", subject: "target" },
      operation: {
        type: "modifier",
        statId: "action-points",
        amount: fixed(1),
      },
    });
    expect(
      effects("iron-skin")
        .filter((effect) => effect.operation.type === "prevent-status")
        .map((effect) => effect.operation),
    ).toEqual([
      { type: "prevent-status", statusId: "prone" },
      { type: "prevent-status", statusId: "restrained" },
    ]);
  });

  test("les 33 invocations référencent leur fiche existante, sans recopier le bestiaire", async () => {
    const bestiary = await Bun.file(
      new URL("../../../../content/rulebook/bestiaire.md", import.meta.url),
    ).text();
    for (const value of Object.values(definitions).filter(
      (value) => value.kind === "invocation",
    )) {
      expect(bestiary).toContain("`" + value.id + "`");
      expect(value.references).toContainEqual({
        catalogType: "bestiary",
        definitionId: value.id,
        revision: 1,
      });
      expect(value.requirements).toContainEqual({
        type: "skill",
        skillId: "summoning",
        minimum: value.tier!,
      });
      if (value.tier! > 1)
        expect(value.requirements).toContainEqual({
          type: "specialization",
          specializationId: value.specializationId,
          minimum: value.tier! - 1,
        });
      expect(value.duration).toEqual({
        type: "turns",
        count: value.tier! + 2,
        anchor: "summoner",
        expiresAt: "turn-end-including-arrival",
      });
      expect(value.attacks).toHaveLength(0);
      expect(value.tests).toHaveLength(0);
      expect(value.state).toMatchObject([
        { type: "instance-binding", id: "summoned-creature" },
      ]);
      expect(findEffect(value.id, "summon-creature")).toMatchObject({
        operation: { type: "summon", count: 1, creature: value.references[0] },
        endsOn: [{ eventId: "health-zero", subject: "summoned-creature" }],
      });
      expect(
        findEffect(value.id, "arrival-action-points").operation,
      ).toMatchObject({
        statId: "action-points",
        amount: fixed(2),
        mode: "set",
      });
    }
    expect(findEffect("soot-hound", "will-test").operation).toMatchObject({
      type: "perform-test",
      test: { attributeIds: ["will"], difficulty: fixed(2) },
    });
    expect(findEffect("shadow-leech", "summoner-bleeding").operation).toEqual({
      type: "apply-status",
      statusId: "bleeding",
      levels: fixed(1),
    });
    expect(findEffect("hive-spirit", "summon-hostile-swarm")).toMatchObject({
      duration: { type: "turns", count: 3 },
      operation: {
        type: "summon",
        creature: {
          catalogType: "bestiary",
          definitionId: "swarm-spirit",
          revision: 1,
        },
      },
    });
  });

  test("les contreparties séparent paiement, conditions et arbitrage sans modifier les chiffres", () => {
    const debt = get("debt-collector");
    expect(
      debt.abilities.find((ability) => ability.id === "upkeep-fatigue"),
    ).toMatchObject({
      activation: {
        eventId: "summoner-turn-start-after-arrival",
        choice: "optional",
      },
      costs: [{ type: "fatigue", amount: fixed(1), overflow: "unspecified" }],
      effects: [],
    });
    expect(
      debt.abilities.find((ability) => ability.id === "unpaid-upkeep"),
    ).toMatchObject({
      activationConditions: [
        {
          type: "fact",
          factId: "upkeep-paid",
          subject: "summoner",
          expected: false,
        },
      ],
    });
    expect(findEffect("debt-collector", "dismiss-if-unpaid").operation).toEqual(
      { type: "modify-rule", ruleId: "dismiss-summon", enabled: true },
    );
    expect(
      get("spite-shade").abilities.find(
        (ability) => ability.id === "damage-fatigue-cost",
      ),
    ).toMatchObject({
      activation: { eventId: "damaging-attack-on-summon", choice: "automatic" },
      costs: [{ type: "fatigue", amount: fixed(1), overflow: "unspecified" }],
    });
    expect(
      get("shadow-leech").abilities.find(
        (ability) => ability.id === "no-damage-bleeding",
      ),
    ).toMatchObject({
      activationConditions: [
        {
          type: "fact",
          factId: "dealt-damage-this-turn",
          subject: "summoned-creature",
          expected: false,
        },
      ],
    });
    expect(findEffect("whisperer", "mark-summoner")).toMatchObject({
      target: { type: "self" },
      duration: {
        type: "while",
        conditionId: "summon-present",
        subject: "summoned-creature",
      },
      operation: { type: "apply-status", statusId: "marked" },
    });
    expect(
      findEffect("pact-brute", "attack-nearest-reachable-character").operation,
    ).toMatchObject({
      type: "adjudicate",
      parameters: {
        relation: { type: "text", value: "any" },
        includesSummoner: { type: "boolean", value: true },
      },
    });
    for (const [id, effectId] of [
      ["soot-hound", "turn-against-summoner"],
      ["oath-eater", "turn-if-unpaid"],
      ["flayer", "turn-on-severe-wound"],
    ] as const) {
      expect(findEffect(id, effectId).operation).toMatchObject({
        type: "adjudicate",
        parameters: {
          controller: { type: "text", value: "game-master" },
          hostileTo: { type: "text", value: "summoner" },
          until: { type: "text", value: "summon-duration-end" },
        },
      });
    }
    expect(findEffect("dread-herald", "cannot-breathe").operation).toEqual({
      type: "modify-rule",
      ruleId: "breathe",
      enabled: false,
    });
    expect(
      get("swarm-spirit").abilities.find(
        (ability) => ability.id === "idle-swarm-attack",
      ),
    ).toMatchObject({
      activation: { eventId: "summon-turn-end" },
      activationConditions: [
        {
          type: "fact",
          factId: "attacked-this-turn",
          subject: "summoned-creature",
          expected: false,
        },
      ],
    });
    expect(
      findEffect("mantis-spirit", "attack-nearest-severely-wounded").operation,
    ).toMatchObject({
      type: "adjudicate",
      parameters: {
        relation: { type: "text", value: "any" },
        includesSummoner: { type: "boolean", value: true },
      },
    });
    expect(
      findEffect("spider-spirit", "attack-summoner-once").operation,
    ).toEqual({
      type: "grant-action",
      actionIds: ["attack-summoner"],
      immediate: true,
      spendsTargetActions: false,
    });
    expect(get("hive-spirit").references).toContainEqual({
      catalogType: "bestiary",
      definitionId: "swarm-spirit",
      revision: 1,
    });
    expect(
      findEffect("hive-spirit", "hostile-swarm-control").operation,
    ).toMatchObject({
      type: "adjudicate",
      parameters: {
        position: { type: "text", value: "expired-or-destroyed-summon-cell" },
        controller: { type: "text", value: "game-master" },
        relation: { type: "text", value: "hostile-to-all" },
        durationTurns: { type: "number", value: 3 },
      },
    });
  });

  test("les références d’illustrations et tous les IDs locaux sont conservés", () => {
    const ids = atlases.flatMap((atlas) => atlas.ids);
    expect(ids).toHaveLength(63);
    for (const atlas of atlases)
      for (const [index, id] of atlas.ids.entries()) {
        expect(get(id).illustration).toEqual({
          type: "atlas",
          file: atlas.file,
          columns: atlas.columns,
          rows: atlas.rows,
          index,
        });
      }
    spellsCatalogCodec.validate(spellsCatalog);
    const invalid = structuredClone(spellsCatalog);
    invalid.definitions["force-bolt"]!.requirements.push({
      type: "attribute",
      attributeId: "invented",
      minimum: 1,
    });
    expect(() => spellsCatalogCodec.encode(invalid)).toThrow();
  });

  test("l’éditorial utilise bien le catalogue fourni", () => {
    const copy = spellsCatalogCodec.decode(
      spellsCatalogCodec.encode(spellsCatalog),
    );
    copy.definitions["force-bolt"]!.fatigue = 5;
    expect(renderSpellsChapter(copy)).toContain(
      "| `force-bolt` | 1 | Trait de force | 5 | 8 |",
    );
    expect(renderSpellsChapter()).toContain(
      "| `force-bolt` | 1 | Trait de force | 0 | 8 |",
    );
  });
});
