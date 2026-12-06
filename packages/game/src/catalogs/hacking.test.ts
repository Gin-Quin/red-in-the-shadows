import { describe, expect, test } from "bun:test";
import { hackingCatalog } from "../../../../content/catalogs/hacking";
import {
  hackingEditorial,
  renderHackingChapter,
} from "../../../../content/catalogs/hacking-editorial";
import { hackingCatalogCodec, type HackingScript } from "./hacking";
import { renderEquipmentChapter } from "../../../../content/catalogs/equipment-editorial";
import pendingArt from "../../../../content/rulebook/pending-art.json";

const source = await Bun.file(
  new URL("./fixtures/hacking-v0.md", import.meta.url),
).text();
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
const scripts = Object.values(hackingCatalog.definitions).filter(
  (d): d is HackingScript => d.kind === "script",
);
const getScript = (id: string) => {
  const d = hackingCatalog.definitions[id];
  if (!d || d.kind !== "script") throw new Error("Script absent : " + id);
  return d;
};
const effects = (id: string) =>
  getScript(id).abilities.find((a) => a.id === "use-script")!.effects;

describe("Catalogue hacking V1", () => {
  test("25 scripts explicites : les 24 cartes de la source et Angle mort", () => {
    expect(scripts).toHaveLength(25);
    expect(
      scripts.filter((d) => d.specializationId === "backdoor"),
    ).toHaveLength(9);
    expect(
      scripts.filter((d) => d.specializationId === "cyber-attack"),
    ).toHaveLength(9);
    expect(
      scripts.filter((d) => d.specializationId === "cyber-defense"),
    ).toHaveLength(7);
    const sourceIds = [
      ...source.matchAll(/^\|\s*`([^`]+)`\s*\|\s*[123]\s*\|/gm),
    ].map((m) => m[1]!);
    expect(
      scripts.map((d) => d.id).filter((id) => id !== "blind-spot"),
    ).toEqual(sourceIds);
    const pendingIcons = pendingArt
      .filter((entry) => entry.chapter === "hacking")
      .flatMap((entry) => entry.ids);
    expect(pendingIcons).toEqual(["blind-spot"]);
    for (const script of scripts) {
      expect(script.revision).toBe(1);
      expect(script.requirements).toContainEqual({
        type: "specialization",
        specializationId: script.specializationId,
        minimum: script.tier!,
      });
      // Une icône en attente garde son emplacement réservé, sans illustration.
      expect(script.illustration === undefined).toBe(
        pendingIcons.includes(script.id),
      );
      expect(script.abilities[0]!.costs).toContainEqual({
        type: "fatigue",
        amount: { type: "fixed", value: script.tier! },
        overflow: "forbidden",
      });
    }
  });
  test("chapitre réécrit : Pare-feu universel, sans Équilibre ni règles de cibles câblées", async () => {
    const chapter = renderHackingChapter();
    const projection = await Bun.file(
      new URL("../../../../content/rulebook/hacking.md", import.meta.url),
    ).text();
    expect(normalize(chapter).trim()).toBe(
      normalize(
        projection.replace(/\n<!-- Généré depuis [^\n]+ -->\n/, ""),
      ).trim(),
    );
    expect(chapter.match(/^## .+$/gm)).toEqual([
      "## Vocabulaire",
      "## Test de hacking",
      "## Pirater en combat",
      "## Connexion",
      "## Réseaux",
      "## Spectres",
      "## Traps",
      "## Pirates adverses",
      "## Scripts",
      "## Matériel",
      "## Exemple de réseau",
    ]);
    expect(chapter).toContain("(Hacking + Cyber Defense − Métal) / 3");
    expect(chapter).toContain("Un Pare-feu négatif ajoute des dés");
    expect(chapter).toContain("(2 + 2 − 1) / 3 = 1");
    for (const removed of ["tranche", "Perforant 1 par", "Snare"])
      expect(chapter).not.toContain(removed);
    // L’effet du Trap, écrit dans le texte, reste celui du catalogue.
    expect(hackingCatalog.definitions["snare-level-1"]!.rulesText).toBe(
      "1 point de fatigue par réussite",
    );
    expect(chapter).toContain("Chaque réussite inflige **1 point de fatigue**");
    expect(chapter).toContain("<!-- equipment-catalog:hacking-material -->");
    expect(hackingEditorial.template).not.toContain("| `node-ping`");
    expect(hackingEditorial.template).not.toMatch(/^\| Warden/m);
  });
  test("round-trip complet, octets stables et copie indépendante", () => {
    const bytes = hackingCatalogCodec.encode(hackingCatalog);
    const copy = hackingCatalogCodec.decode(bytes);
    expect(JSON.parse(JSON.stringify(copy))).toEqual(
      JSON.parse(JSON.stringify(hackingCatalog)),
    );
    expect(hackingCatalogCodec.encode(copy)).toEqual(bytes);
    copy.definitions["static-jolt"]!.name = "Copie éditée";
    expect(hackingCatalog.definitions["static-jolt"]!.name).toBe(
      "Décharge parasite",
    );
    expect(renderHackingChapter(copy)).toContain("| Copie éditée |");
  });
  test("49 modèles sans personnages d’exemple, gadgets ou implants dupliqués", () => {
    const defs = Object.values(hackingCatalog.definitions);
    expect(defs).toHaveLength(49);
    expect(defs.filter((d) => d.kind === "node")).toHaveLength(7);
    expect(defs.filter((d) => d.kind === "security")).toHaveLength(3);
    expect(defs.filter((d) => d.kind === "spectre")).toHaveLength(9);
    expect(defs.filter((d) => d.kind === "trap")).toHaveLength(3);
    for (const id of [
      "tap-clamp",
      "signal-sniffer",
      "neural-interface",
      "combat-deck",
      "moineau",
      "depot-halden",
      "parking-orme",
    ])
      expect(hackingCatalog.definitions[id]).toBeUndefined();
    expect(hackingCatalog.definitions["network-protocol"]!.references).toEqual(
      expect.arrayContaining([
        { catalogType: "equipment", definitionId: "tap-clamp", revision: 1 },
        {
          catalogType: "equipment",
          definitionId: "signal-sniffer",
          revision: 1,
        },
      ]),
    );
    const material = renderEquipmentChapter(undefined, "hacking");
    expect(material).toContain("`tap-clamp`");
    expect(material).toContain("`signal-sniffer`");
  });
  test("niveaux et ripostes : ressources, fatigue, armure et seuils distincts", () => {
    for (const [level, dice, integrity, firewall] of [
      [1, 4, 6, 0],
      [2, 6, 10, 1],
      [3, 8, 14, 2],
    ]) {
      const security = hackingCatalog.definitions[`security-level-${level}`]!;
      expect(security).toMatchObject({
        kind: "security",
        level,
        dice,
        integrity,
        firewall,
        defaultDifficulty: level! + 1,
        coreDifficulty: level! + 2,
      });
      const warden = hackingCatalog.definitions[`warden-level-${level}`]!;
      expect(warden).toMatchObject({
        kind: "spectre",
        securityLevel: level,
        integrity,
        firewall,
        attackResolution: {
          armor: "ignored",
          minimumDice: 1,
          successThreshold: 4,
          sixSuccesses: 2,
        },
      });
      expect(warden.abilities[0]!.effects[0]!.operation).toMatchObject({
        type: "damage",
        resourceId: "health",
        ignoresArmor: true,
      });
      const snare = hackingCatalog.definitions[`snare-level-${level}`]!;
      expect(snare).not.toHaveProperty("integrity");
      expect(snare.abilities[0]!.effects[0]!.operation).toMatchObject({
        type: "inflict-fatigue",
        overflowToHealth: true,
      });
      expect(snare.abilities[0]!.limits).toEqual([
        { id: "one-trigger-per-scene", uses: 1, resetsOn: "scene-end" },
      ]);
    }
    const reaper = hackingCatalog.definitions["reaper-level-1"]!;
    expect(
      reaper.abilities[0]!.effects.find((e) => e.id === "disconnect-intruder")!
        .conditions,
    ).toContainEqual({
      type: "comparison",
      left: {
        type: "reference",
        source: { type: "context", key: "hacking-successes" },
      },
      operator: ">=",
      right: { type: "fixed", value: 3 },
    });
  });
  test("attaques, Pare-feu universel et effets conditionnés aux réussites", () => {
    const network = hackingCatalog.definitions["network-protocol"]!;
    const wired = hackingCatalog.definitions["wired-target-protocol"]!;
    if (network.kind !== "protocol" || wired.kind !== "protocol")
      throw new Error("Protocoles attendus");
    // (Hacking + Cyber Defense − Métal) / 3, arrondi vers zéro.
    expect(network.values).toContainEqual({
      id: "hacker-firewall-base",
      value: {
        type: "formula",
        base: 0,
        terms: [
          {
            source: { type: "skill", skillId: "hacking", subject: "self" },
            coefficient: 1,
          },
          {
            source: {
              type: "specialization",
              specializationId: "cyber-defense",
              subject: "self",
            },
            coefficient: 1,
          },
          {
            source: { type: "stat", statId: "metal", subject: "self" },
            coefficient: -1,
          },
        ],
        divisor: 3,
        rounding: "truncate",
      },
    });
    // Le Métal n’agit plus que par le Pare-feu : ni Perforant ni seuil réduit.
    expect(JSON.stringify(hackingCatalog)).not.toContain("metal-thirds");
    expect(wired.values.map((v) => v.id)).toEqual([
      "disable-implant-successes",
    ]);
    expect(getScript("static-jolt").attacks[0]!.keywords).toEqual([]);
    expect(getScript("static-jolt").attacks[0]!.damage).toMatchObject({
      type: "successes",
      resourceId: "fatigue",
    });
    expect(getScript("feedback-surge").attacks[0]!).toMatchObject({
      dice: { type: "effects", count: 2 },
      damage: { type: "successes", resourceId: "health" },
    });
    expect(getScript("cascade-burn").attacks[0]!).toMatchObject({
      dice: { type: "effects", count: 4 },
      precision: 1,
      damage: {
        type: "successes",
        resourceId: "health",
        bonus: { type: "fixed", value: 0 },
      },
    });
    // Le script porte seul son seuil de Court-circuité.
    expect(effects("induced-short")[0]!.conditions[0]).toMatchObject({
      right: { type: "fixed", value: 5 },
    });
    expect(getScript("induced-short").rulesText).toContain(
      "5 réussites : Court-circuité",
    );
    expect(
      effects("implant-lockout").find((e) => e.id === "disable-implant"),
    ).toMatchObject({
      target: { type: "bound-instance", bindingId: "target-implant" },
      duration: { type: "turns", anchor: "target", expiresAt: "turn-end" },
      conditions: [
        {
          right: {
            type: "formula",
            base: 1,
            terms: [
              {
                source: { type: "context", key: "target-implant-tier" },
                coefficient: 1,
              },
            ],
          },
        },
      ],
    });
    expect(effects("servo-lock")[0]!.conditions).toHaveLength(2);
    expect(
      getScript("iron-chorus").attackResolution?.separateRollPerTarget,
    ).toBe(true);
    expect(getScript("iron-chorus").attacks[0]!.range.type).toBe(
      "hacking-link",
    );
    expect(effects("trigger-lock")[0]!.operation).toMatchObject({
      type: "modifier",
      scope: "triggering-attack-minimum-one-die",
    });
  });
  test("Angle mort : Caché un tour par réussite, jusqu’à la première attaque", () => {
    const script = getScript("blind-spot");
    expect(script).toMatchObject({
      tier: 2,
      specializationId: "backdoor",
      rulesText:
        "Test de Backdoor : vous êtes Caché pendant autant de tours que de réussites, ou jusqu’à ce que vous attaquiez",
    });
    expect(script.tests[0]).toMatchObject({
      specializationId: "backdoor",
      difficulty: { type: "unspecified" },
    });
    expect(effects("blind-spot").at(-1)).toMatchObject({
      id: "hide-self",
      target: { type: "self" },
      endsOn: [{ eventId: "attack", subject: "self" }],
      operation: {
        type: "adjudicate",
        parameters: {
          statusId: { type: "text", value: "hidden" },
          turnsPerSuccess: { type: "number", value: 1 },
        },
      },
    });
    expect(script.unresolved).toEqual([]);
  });
  test("complexités inspectables, durées et réactions sans données inventées", () => {
    const mask = effects("false-credentials").find(
      (e) => e.id === "mask-team",
    )!;
    expect(mask.duration).toEqual({
      type: "turns",
      count: 1,
      anchor: "self",
      expiresAt: "turn-end",
    });
    expect(mask.operation).toMatchObject({
      type: "adjudicate",
      parameters: {
        protected: { type: "texts", values: ["self", "allies"] },
        devices: { type: "texts", values: ["camera", "drone", "turret"] },
      },
    });
    expect(getScript("dead-zone").unresolved).toHaveLength(1);
    expect(effects("dead-zone")[0]).toMatchObject({
      target: {
        type: "area",
        shape: { type: "square", width: 5, height: 5 },
        includesSelf: true,
      },
      duration: { type: "turns", anchor: "self", expiresAt: "turn-start" },
    });
    expect(effects("shared-firewall")[0]!.operation).toMatchObject({
      type: "modifier",
      statId: "firewall",
      mode: "replace",
      amount: {
        type: "formula",
        base: 1,
        terms: [
          {
            source: { type: "stat", statId: "firewall", subject: "self" },
            coefficient: 1,
          },
        ],
      },
    });
    expect(getScript("quiet-knock").abilities[0]!).toMatchObject({
      activation: {
        type: "triggered",
        eventId: "node-test-failed",
        choice: "optional",
      },
    });
    expect(getScript("clean-exit").abilities[0]!.costs).toContainEqual({
      type: "reaction-points",
      amount: 1,
    });
  });
});
