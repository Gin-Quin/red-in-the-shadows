import { describe, expect, test } from "bun:test";
import { techniquesCatalog } from "../../../../content/catalogs/techniques";
import { renderTechniquesChapter } from "../../../../content/catalogs/techniques-editorial";
import { renderSpellsChapter } from "../../../../content/catalogs/spells-editorial";
import { equipmentCatalog } from "../../../../content/catalogs/equipment";
import { techniquesCatalogCodec, type TechniqueDefinition } from "./techniques";

const expectedIds = [
  "low-blow",
  "shoulder-charge",
  "deep-cut",
  "lash-pull",
  "grapple",
  "riposte",
  "precise-strike",
  "feint",
  "disarming-strike",
  "sweeping-blow",
  "flurry",
  "blade-dance",
  "crushing-blow",
  "point-blank-shot",
  "pinning-bolt",
  "controlled-burst",
  "suppressive-fire",
  "called-shot",
  "snap-shot",
  "piercing-shot",
  "deadly-shot",
  "fan-fire",
  "bullet-storm",
  "dive",
  "spot-target",
  "silent-takedown",
  "danger-sense",
  "vanish",
  "off-hand-strike",
  "opening-strike",
  "crossfire",
  "twin-strike",
  "twin-barrage",
  "relentless-assault",
  "duelist-stance",
  "free-hand-shove",
  "heavy-swing",
  "lunge",
  "braced-shot",
  "weapon-mastery",
  "shield-bash",
  "high-guard",
  "interpose",
  "shielded-advance",
  "double-parry",
  "shield-charge",
];
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const bytes = techniquesCatalogCodec.encode(techniquesCatalog);
const get = (id: string): TechniqueDefinition =>
  techniquesCatalog.definitions[id]!;
const use = (id: string) => get(id).abilities[0]!;
const attack = (id: string) => get(id).attacks[0]!;
/** Compare le texte des règles indépendamment des renvois et de l’alignement. */
const normalizeMarkdown = (markdown: string) =>
  markdown
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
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

describe("catalogue de techniques V1", () => {
  test("les 46 identifiants historiques, révisions et références d’images sont conservés", () => {
    // Les techniques ajoutées ensuite suivent les 46 historiques.
    expect(Object.keys(techniquesCatalog.definitions).slice(0, 46)).toEqual(
      expectedIds,
    );
    for (const id of expectedIds) {
      const definition = get(id);
      expect(definition.id).toBe(id);
      expect(definition.revision).toBe(1);
      expect(definition.source.chapter).toBe("techniques");
      expect(definition.illustration?.type).toBe("atlas");
      if (definition.illustration?.type === "atlas")
        expect(definition.illustration.file).toStartWith("techniques-");
    }
  });

  test("le texte et les valeurs du chapitre historique sont restitués", async () => {
    const historical = await Bun.file(
      new URL("./fixtures/techniques-v0.md", import.meta.url),
    ).text();
    // La prose a accueilli les techniques passives ; chaque carte historique
    // reste rendue à l’identique.
    const rendered = normalizeMarkdown(renderTechniquesChapter()).split("\n");
    const rows = normalizeMarkdown(historical)
      .split("\n")
      .filter((line) => line.startsWith("|`"));
    expect(rows).toHaveLength(46);
    for (const row of rows) expect(rendered).toContain(row);
  });

  test("chaque prérequis, utilisation et fatigue vient des définitions", async () => {
    const historical = await Bun.file(
      new URL("./fixtures/techniques-v0.md", import.meta.url),
    ).text();
    for (const line of historical
      .split("\n")
      .filter((line) => line.startsWith("| `"))) {
      const [raw, , , , usage, fatigue] = line
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim());
      const id = raw!.slice(1, -1);
      const ability = use(id);
      expect(ability.costs.find((cost) => cost.type === "fatigue")).toEqual({
        type: "fatigue",
        amount: { type: "fixed", value: Number(fatigue) },
        overflow: "forbidden",
      });
      const actionCost = ability.costs.find(
        (cost) => cost.type === "action-points",
      );
      if (usage === "Action" || usage === "2 actions") {
        expect(ability.activation.type).toBe("action");
        expect(actionCost).toEqual({
          type: "action-points",
          amount: usage === "Action" ? 1 : 2,
        });
      } else {
        expect(actionCost).toBeUndefined();
        expect(ability.activation.type).toBe(
          usage === "Réaction" ? "reaction" : "triggered",
        );
      }
      if (usage === "Réaction")
        expect(
          ability.costs.some((cost) => cost.type === "reaction-points"),
        ).toBe(id !== "double-parry");
      expect(
        get(id).requirements.some(
          (requirement) => requirement.type === "unspecified",
        ),
      ).toBe(false);
      expect(
        get(id).requirements.length + get(id).requirementAlternatives.length,
      ).toBeGreaterThan(0);
    }
  });

  test("les alternatives restent des OU, les styles sont des conditions supplémentaires", () => {
    expect(get("off-hand-strike").requirementAlternatives).toEqual([
      [{ type: "skill", skillId: "melee", minimum: 1 }],
      [{ type: "skill", skillId: "ranged", minimum: 1 }],
    ]);
    expect(get("weapon-mastery").requirementAlternatives).toEqual([
      [{ type: "skill", skillId: "melee", minimum: 4 }],
      [{ type: "skill", skillId: "ranged", minimum: 4 }],
    ]);
    expect(get("dive").requirements).toContainEqual({
      type: "attribute",
      attributeId: "finesse",
      minimum: 3,
    });
    expect(get("deep-cut").requirements).toContainEqual({
      type: "specialization",
      specializationId: "blades",
      minimum: 1,
    });
    for (const definition of Object.values(
      techniquesCatalog.definitions,
    ).filter((definition) => definition.style)) {
      expect(definition.requirements).toContainEqual({
        type: "condition",
        conditionId: `active-style-${definition.style}`,
      });
    }
  });

  test("le round-trip conserve intégralement les données, le rendu et les octets", () => {
    const restored = techniquesCatalogCodec.decode(bytes);
    expect(plain(restored)).toEqual(plain(techniquesCatalog));
    expect(techniquesCatalogCodec.encode(restored)).toEqual(bytes);
    expect(renderTechniquesChapter(restored)).toBe(renderTechniquesChapter());
    expect(
      restored.definitions["low-blow"]!.attacks[0]!.fallbackProfile,
    ).toMatchObject({
      id: "bare-hands",
      dice: { type: "none" },
      damage: {
        type: "successes",
        resourceId: "health",
        bonus: { type: "fixed", value: -1 },
      },
    });
  });

  test("le fichier témoin V1 reste décodable indépendamment du catalogue courant", async () => {
    const historical = new Uint8Array(
      await Bun.file(
        new URL("./fixtures/techniques-v1.codec", import.meta.url),
      ).arrayBuffer(),
    );
    const restored = techniquesCatalogCodec.decode(historical);
    expect(restored.schemaVersion).toBe(1);
    expect(restored.contentRevision).toBe(1);
    expect(Object.keys(restored.definitions)).toEqual(expectedIds);
    expect(restored.definitions["deep-cut"]).toMatchObject({
      id: "deep-cut",
      revision: 1,
      name: "Entaille profonde",
      tier: 1,
      requirements: [
        { type: "specialization", specializationId: "blades", minimum: 1 },
      ],
    });
    expect(techniquesCatalogCodec.encode(restored)).toEqual(historical);
  });

  test("une copie modifiée n’altère ni la source ni une seconde copie", () => {
    const first = techniquesCatalogCodec.decode(bytes);
    const second = techniquesCatalogCodec.decode(bytes);
    first.definitions["crushing-blow"]!.name = "Coup de campagne";
    first.definitions["crushing-blow"]!.attacks[0]!.effects.pop();
    first.definitions["off-hand-strike"]!.requirementAlternatives[0]!.pop();
    first.contentRevision++;
    expect(second.definitions["crushing-blow"]!.name).toBe("Coup dévastateur");
    expect(get("crushing-blow").attacks[0]!.effects).toHaveLength(3);
    expect(get("off-hand-strike").requirementAlternatives[0]).toHaveLength(1);
    expect(
      techniquesCatalogCodec.decode(techniquesCatalogCodec.encode(first))
        .definitions["crushing-blow"]!.name,
    ).toBe("Coup de campagne");
    const rendered = renderTechniquesChapter(first);
    expect(rendered).toContain("Coup de campagne");
    expect(rendered).not.toContain("Coup dévastateur");
  });

  test("les seuils et états sont mécaniques, pas cachés dans un arbitrage", () => {
    expect(attack("low-blow").effects[0]).toMatchObject({
      target: { type: "event-target" },
      duration: { type: "status-default" },
      operation: { type: "apply-status", statusId: "prone" },
      conditions: [
        {
          type: "comparison",
          left: {
            type: "reference",
            source: { type: "context", key: "attack-successes" },
          },
          operator: ">=",
          right: { type: "fixed", value: 2 },
        },
      ],
    });
    expect(attack("deep-cut").effects[0]).toMatchObject({
      operation: {
        type: "apply-status",
        statusId: "bleeding",
        levels: { type: "fixed", value: 2 },
      },
      conditions: [{ type: "fact", factId: "attack-dealt-damage" }],
    });
    expect(attack("grapple")).toMatchObject({
      damageMode: "none",
      effects: [
        {
          operation: {
            type: "apply-status",
            statusId: "restrained",
            strength: {
              type: "reference",
              source: { type: "context", key: "attack-successes" },
            },
          },
        },
      ],
    });
    expect(attack("lash-pull").effects[0]!.operation).toMatchObject({
      type: "movement",
      distance: { type: "fixed", value: 2 },
      direction: "toward-source",
    });
    expect(use("spot-target").effects[0]!.operation).toMatchObject({
      type: "perform-test",
      test: {
        skillId: "perception",
        attributeIds: ["cool"],
        difficulty: { type: "fixed", value: 2 },
        successThreshold: 4,
      },
    });
    expect(JSON.stringify(techniquesCatalog)).not.toContain(
      '"type":"adjudicate"',
    );
  });

  test("l’attaque garde son arme, sa portée, ses effets et ses limites lors des combinaisons", () => {
    const katana = equipmentCatalog.definitions.katana!;
    const hammer = equipmentCatalog.definitions["piston-hammer"]!;
    const original = plain([katana, hammer]);
    const mastery = use("weapon-mastery");
    expect(mastery.effects.map((effect) => effect.operation)).toEqual([
      {
        type: "modifier",
        statId: "precision",
        amount: { type: "fixed", value: 1 },
        mode: "add",
        scope: "outgoing-attack",
      },
      {
        type: "modifier",
        statId: "effect-dice",
        amount: { type: "fixed", value: 2 },
        mode: "add",
        scope: "outgoing-attack",
      },
      {
        type: "keyword",
        keywordId: "piercing",
        amount: { type: "fixed", value: 1 },
      },
    ]);
    for (const id of [
      "precise-strike",
      "crushing-blow",
      "deadly-shot",
      "controlled-burst",
    ]) {
      const plan = attack(id);
      expect(plan.base).toBe("active-weapon");
      expect(plan.fallbackProfile).toBeUndefined();
      expect(plan.effectDiceMode).toBe("inherited");
      expect(plan.lightningAbilitiesMode).toBe("inherited");
      expect(plan.requiredConditions).toEqual([]);
    }
    expect(attack("disarming-strike").effects[0]!.operation).toEqual({
      type: "keyword",
      keywordId: "disarm",
    });
    expect(attack("lunge").effects[0]!.operation).toEqual({
      type: "keyword",
      keywordId: "reach",
    });
    expect(
      attack("controlled-burst").effects.map((effect) => effect.operation),
    ).toContainEqual({
      type: "modify-rule",
      ruleId: "counts-toward-burst-recoil",
      enabled: false,
    });
    // Neither a technique nor a triggered bonus supplies a replacement weapon profile.
    expect(plain([katana, hammer])).toEqual(original);
    expect(attack("precise-strike").specializationId).toBeUndefined();
    expect(attack("relentless-assault").skillId).toBeUndefined();
  });

  test("les jets communs et les séquences à deux armes gardent leurs paramètres", () => {
    expect(attack("sweeping-blow")).toMatchObject({
      rollMode: "single-shared-attack-roll",
      targeting: { type: "selected", count: 2, relation: "enemy" },
    });
    expect(attack("flurry")).toMatchObject({
      count: { type: "fixed", value: 2 },
      requiredConditions: [
        { type: "fact", factId: "same-target-for-all-attacks" },
      ],
    });
    expect(attack("twin-barrage")).toMatchObject({
      count: { type: "fixed", value: 1 },
      rollMode: "single-shared-attack-roll",
      effectDiceMode: "sum-both-weapons",
      lightningAbilitiesMode: "either-weapon",
    });
    expect(
      get("relentless-assault").attacks.map((plan) => plan.weaponSelection),
    ).toEqual(["chosen-first", "other-than-first", "same-as-first"]);
    expect(
      get("relentless-assault").attacks[2]!.effects[0]!.operation,
    ).toMatchObject({
      type: "modifier",
      statId: "attack-dice",
      amount: { type: "fixed", value: -2 },
    });
    expect(attack("bullet-storm")).toMatchObject({
      targeting: {
        type: "area",
        shape: { type: "square", width: 5, height: 5 },
        includesSelf: true,
        relation: "any",
      },
      effectDiceMode: "once-shared-across-area",
    });
  });

  test("les réactions, déclenchements et limites de tour ne consomment pas une action", () => {
    expect(use("off-hand-strike")).toMatchObject({
      activation: {
        type: "triggered",
        eventId: "attack-declared",
        choice: "optional",
      },
      activationConditions: [
        { factId: "second-attack-of-turn" },
        { factId: "weapon-differs-from-first-attack" },
      ],
    });
    expect(use("riposte").activation).toEqual({
      type: "reaction",
      eventId: "melee-attack-missed-self",
    });
    expect(use("high-guard").effects[0]!.operation).toMatchObject({
      type: "modifier",
      statId: "damage",
      amount: { type: "fixed", value: -2 },
      scope: "incoming-attack",
    });
    expect(use("double-parry").costs.map((cost) => cost.type)).toEqual([
      "fatigue",
    ]);
    expect(use("double-parry").limits).toEqual([
      { id: "double-parry-per-turn", uses: 1, resetsOn: "turn-start" },
    ]);
    expect(use("twin-strike").limits).toEqual([
      { id: "twin-strike-per-turn", uses: 1, resetsOn: "turn-start" },
    ]);
    expect(use("interpose").effects[0]!.operation).toMatchObject({
      type: "modifier",
      statId: "precision",
      amount: { type: "fixed", value: -1 },
      scope: "incoming-attack",
    });
    expect(use("double-parry").effects[0]!.operation).toMatchObject({
      type: "modifier",
      statId: "precision",
      amount: { type: "fixed", value: -1 },
      scope: "incoming-attack",
    });
  });

  test("les bonus futurs sont bornés et filtrés sans interdire l’activation", () => {
    const opening = attack("opening-strike").effects[0]!;
    expect(opening).toMatchObject({
      duration: {
        type: "until",
        eventId: "next-attack-resolved",
        subject: "self",
      },
      trigger: {
        eventId: "attack-resolved",
        conditions: [{ factId: "attack-dealt-damage" }],
      },
      conditions: [{ factId: "attack-uses-other-weapon-than-opening" }],
      endsOn: [{ eventId: "turn-start", subject: "self" }],
    });
    expect(use("opening-strike").activationConditions).toEqual([]);
    const suppression = use("suppressive-fire").effects[0]!;
    expect(suppression).toMatchObject({
      duration: { type: "until", eventId: "turn-start", subject: "self" },
      trigger: { eventId: "movement-in-area" },
      operation: { type: "grant-action", actionIds: ["suppression-attack"] },
    });
    expect(use("suppressive-fire").effects).toHaveLength(1); // No immediate attack when creating the zone.
    expect(attack("suppressive-fire").oncePerTargetPerActivation).toBe(true);
    expect(use("shielded-advance").effects[1]).toMatchObject({
      duration: { type: "until", eventId: "turn-start", subject: "self" },
      conditions: [{ factId: "incoming-attack-is-ranged" }],
    });
    expect(attack("lunge").effects[1]!.operation).toMatchObject({
      type: "movement",
      preventsOpportunityAttacks: true,
      kind: "optional",
    });
  });

  test("les ambiguïtés réelles restent visibles sans portée ni effets inventés", () => {
    expect(get("feint").unresolved.length).toBeGreaterThan(0);
    expect(use("feint").targeting).toMatchObject({
      type: "selected",
      range: { type: "unspecified" },
    });
    expect(get("twin-barrage").unresolved[0]).toContain(
      "profils incompatibles",
    );
    expect(get("dive").unresolved[0]).toContain("couvert");
    expect(get("suppressive-fire").unresolved[0]).toContain("ligne de vue");
    expect(get("sweeping-blow").unresolved[0]).toContain("entre eux");
  });

  test("les techniques passives n’ont ni action ni fatigue et gardent un prérequis", () => {
    const passives = Object.values(techniquesCatalog.definitions).filter(
      (definition) => definition.abilities[0]!.activation.type === "passive",
    );
    expect(passives).toHaveLength(28);
    const chapters = renderTechniquesChapter() + renderSpellsChapter();
    for (const definition of passives) {
      expect(expectedIds).not.toContain(definition.id);
      expect(definition.abilities[0]!.costs).toEqual([]);
      expect(definition.abilities[0]!.effects.length).toBeGreaterThan(0);
      expect(
        definition.requirements.length +
          definition.requirementAlternatives.length,
      ).toBeGreaterThan(0);
      expect(chapters).toContain(
        `| \`${definition.id}\` | ${definition.tier} | ${definition.name} |`,
      );
      expect(
        chapters
          .split("\n")
          .find((line) => line.startsWith(`| \`${definition.id}\` |`)),
      ).toContain(`| Passive | — | ${definition.rulesText} |`);
    }
    // Arts martiaux fournit le fait attendu par le profil à mains nues.
    expect(use("martial-arts").effects[0]!.operation).toEqual({
      type: "modify-rule",
      ruleId: "martial-arts-expert",
      enabled: true,
    });
    expect(
      attack("low-blow").fallbackProfile!.abilities[0]!.effects[0]!.conditions,
    ).toContainEqual({
      type: "fact",
      factId: "martial-arts-expert",
      subject: "self",
      expected: true,
    });
    expect(use("constant-guard").limits).toEqual([
      { id: "constant-guard-per-turn", uses: 1, resetsOn: "turn-start" },
    ]);
  });

  test("les trois actions d’adepte paient leur fatigue et affectent les bonnes cibles", () => {
    for (const [id, fatigue] of [
      ["snake-molt", 1],
      ["afterimage-step", 2],
      ["thunder-heel", 3],
    ] as const) {
      expect(get(id).source.section).toBe("techniques-d-adepte");
      expect(use(id).activation).toEqual({ type: "action" });
      expect(use(id).costs).toEqual([
        {
          type: "fatigue",
          amount: { type: "fixed", value: fatigue },
          overflow: "forbidden",
        },
        { type: "action-points", amount: 1 },
      ]);
    }
    expect(use("snake-molt")).toMatchObject({
      activationConditions: [
        {
          type: "status",
          subject: "self",
          statusId: "restrained",
          present: true,
        },
      ],
      effects: [
        {
          target: { type: "self" },
          operation: { type: "remove-status", statusId: "restrained" },
        },
      ],
    });
    expect(use("afterimage-step").effects[0]).toMatchObject({
      target: { type: "self" },
      operation: {
        type: "movement",
        kind: "up-to",
        distance: {
          type: "reference",
          source: { type: "stat", statId: "movement", subject: "self" },
        },
        preventsOpportunityAttacks: true,
      },
    });
    expect(use("thunder-heel")).toMatchObject({
      targeting: {
        type: "area",
        shape: { type: "adjacent" },
        origin: "self",
        relation: "enemy",
        includesSelf: false,
      },
      effects: [
        {
          target: { type: "event-target" },
          operation: {
            type: "movement",
            kind: "forced",
            distance: { type: "fixed", value: 2 },
            direction: "away-from-source",
          },
        },
        {
          target: { type: "event-target" },
          operation: { type: "apply-status", statusId: "prone" },
        },
      ],
    });
  });

  test("les techniques magiques exigent Magic et figurent dans le chapitre Magie", () => {
    const magical = Object.values(techniquesCatalog.definitions).filter(
      (definition) => definition.source.chapter === "magie",
    );
    expect(magical).toHaveLength(21);
    for (const definition of magical)
      expect(definition.illustration).toMatchObject({
        type: "atlas",
        file: expect.stringMatching(
          /^magic-(techniques|adepts|adept-actions)\.webp$/,
        ),
      });
    const techniques = renderTechniquesChapter();
    const magic = renderSpellsChapter();
    for (const definition of Object.values(techniquesCatalog.definitions)) {
      const isMagical = definition.source.chapter === "magie";
      // Même seuil que les sorts : Magic 2 au tier 1, Magic 3 ensuite.
      expect(
        definition.requirements.some(
          (requirement) =>
            requirement.type === "attribute" &&
            requirement.attributeId === "magic" &&
            requirement.minimum === (definition.tier === 1 ? 2 : 3),
        ),
      ).toBe(isMagical);
      const row = `| \`${definition.id}\` |`;
      expect(techniques.includes(row)).toBe(!isMagical);
      expect(magic.includes(row)).toBe(isMagical);
    }
    // Mains nues : Magic utilisable − 1 dés de pouvoir, au choix, et leur contrecoup.
    expect(use("living-weapon").effects[1]).toMatchObject({
      duration: { type: "permanent" },
      conditions: [{ type: "fact", factId: "attack-is-bare-hands" }],
      operation: {
        type: "modifier",
        statId: "power-dice",
        scope: "outgoing-attack",
        amount: {
          type: "formula",
          base: -1,
          terms: [
            {
              source: { type: "attribute", attributeId: "magic" },
              coefficient: 1,
            },
          ],
        },
      },
    });
    expect(get("living-weapon").abilities.map((ability) => ability.id)).toEqual(
      ["use-technique", "lightning-damage", "power-backlash"],
    );
    expect(get("breaking-fists").abilities[1]).toMatchObject({
      costs: [{ type: "lightning", amount: 2 }],
      effects: [{ operation: { type: "apply-status", statusId: "stunned" } }],
    });
    for (const id of ["awakened-weapon", "surging-strike", "soul-strike"])
      expect(get(id).abilities.at(-1)!.effects[0]!.operation).toEqual({
        type: "inflict-fatigue",
        amount: { type: "fixed", value: 1 },
        overflowToHealth: true,
      });
    expect(use("storm-reflexes").effects[0]!.operation).toMatchObject({
      type: "modifier",
      statId: "reaction-points",
      amount: { type: "fixed", value: 1 },
      scope: "entity",
    });
    // Les techniques magiques actives restent des techniques : fatigue obligatoire.
    expect(use("soul-strike").costs).toEqual([
      {
        type: "fatigue",
        amount: { type: "fixed", value: 3 },
        overflow: "forbidden",
      },
      { type: "action-points", amount: 2 },
    ]);
    // Un renfort de sort se déclenche au lancement et se paie en fatigue.
    for (const [id, fatigue] of [
      ["extended-reach", 1],
      ["soothing-touch", 1],
      ["lingering-spell", 1],
      ["shaped-spell", 2],
      ["mind-grip", 2],
      ["vital-link", 2],
    ] as const) {
      expect(use(id).activation).toEqual({
        type: "triggered",
        eventId: id === "vital-link" ? "invocation-cast" : "spell-cast",
        choice: "optional",
      });
      expect(use(id).costs).toEqual([
        {
          type: "fatigue",
          amount: { type: "fixed", value: fatigue },
          overflow: "forbidden",
        },
      ]);
      expect(use(id).effects[0]!.duration).toEqual({
        type: "until",
        eventId: "spell-resolved",
        subject: "self",
      });
    }
    expect(use("mastered-flow").activation).toEqual({ type: "passive" });
    expect(use("deflecting-palm").activation).toEqual({
      type: "reaction",
      eventId: "melee-attack-targets-self",
    });
  });

  test("les fichiers corrompus et les références incohérentes sont rejetés", () => {
    expect(() => techniquesCatalogCodec.decode(bytes.slice(0, -1))).toThrow();
    expect(() =>
      techniquesCatalogCodec.decode(new Uint8Array([...bytes, 0])),
    ).toThrow("Octets supplémentaires");
    const wrongFamily = techniquesCatalogCodec.decode(bytes);
    Object.assign(wrongFamily, { catalogType: "spells" });
    expect(() => techniquesCatalogCodec.encode(wrongFamily)).toThrow(
      "Catalogue techniques attendu",
    );
    const wrongRegistry = techniquesCatalogCodec.decode(bytes);
    wrongRegistry.definitions["low-blow"]!.requirements = [
      { type: "specialization", specializationId: "unknown", minimum: 1 },
    ];
    expect(() => techniquesCatalogCodec.encode(wrongRegistry)).toThrow(
      "référence inconnue",
    );
    const wrongId = techniquesCatalogCodec.decode(bytes);
    wrongId.definitions["low-blow"]!.id = "different-id";
    expect(() => techniquesCatalogCodec.encode(wrongId)).toThrow(
      "ID ou révision incohérente",
    );
    const duplicate = techniquesCatalogCodec.decode(bytes);
    duplicate.definitions["deadly-shot"]!.attacks[0]!.effects.push(
      duplicate.definitions["deadly-shot"]!.attacks[0]!.effects[0]!,
    );
    expect(() => techniquesCatalogCodec.encode(duplicate)).toThrow();
  });
});
