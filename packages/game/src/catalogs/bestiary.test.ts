import { describe, expect, test } from "bun:test";
import { bestiaryCatalog } from "../../../../content/catalogs/bestiary";
import { renderBestiaryChapter } from "../../../../content/catalogs/bestiary-editorial";
import { attributes, skills, specializations } from "../shared";
import { bestiaryCatalogCodec } from "./bestiary";
import historicalProfiles from "./fixtures/bestiary-v0-profiles.json";
import portraits from "../../../../content/rulebook/bestiary-portraits.json";

const definitions = bestiaryCatalog.definitions;
const goldenPath = `${import.meta.dir}/fixtures/bestiary-v0.md`;
const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
const normalized = (text: string) =>
  text
    .trim()
    .split("\n")
    .map((line) =>
      line.startsWith("|")
        ? line
            .split("|")
            .map((cell) => cell.trim())
            .join("|")
        : line,
    )
    .filter((line) => !/^\|[- |]+\|$/.test(line))
    .join("\n");
const profileLabels: Record<string, string> = {
  PV: "health",
  Armure: "armor",
  Esquive: "dodge",
  Déplacement: "movement",
  Initiative: "initiative",
  Fatigue: "fatigue",
  Charge: "metal",
  "Pare-feu": "firewall",
};
const registryId = (registry: object, label: string) =>
  Object.entries(registry).find(
    ([, v]) => (typeof v === "string" ? v : v.name) === label,
  )![0];

describe("bestiary catalog V2", () => {
  test("covers all 73 historical IDs once, including 33 invocations", async () => {
    const source = await Bun.file(goldenPath).text();
    const ids = [...source.matchAll(/^`([^`]+)` · /gm)].map((m) => m[1]!);
    expect(ids).toHaveLength(73);
    expect(Object.keys(definitions)).toEqual(ids);
    expect(Object.values(definitions).filter((d) => d.summoned)).toHaveLength(
      33,
    );
    for (const [id, d] of Object.entries(definitions)) {
      expect(d.id).toBe(id);
      expect(d.revision).toBe(1);
      expect(d.source.chapter).toBe("bestiaire");
      if (d.summoned)
        expect(d.references).toContainEqual({
          catalogType: "spells",
          definitionId: id,
          revision: 1,
        });
    }
  });

  test("renders historical profiles with the unified metal stat", async () => {
    const expected = (await Bun.file(goldenPath).text())
      .replace(
        "[techniques](techniques), [sorts](sorts), [invocations](sorts#invocations) ou [scripts](hacking#scripts)",
        "techniques, sorts, invocations ou scripts",
      )
      // Le chapitre « Sorts » est devenu « Magie ».
      .replace("[Sorts](sorts#invocations)", "[Magie](magie#invocations)")
      .replaceAll("(sorts#", "(magie#")
      .replace("Charge, Exposition et Pare-feu", "Métal et Pare-feu")
      .replace("une Charge", "le Métal")
      .replace(
        "Exposition 2, ou 1 si elles sont durcies.",
        "Leur Métal vaut 10.",
      )
      .replaceAll(
        /Charge (\d+)(?: · Exposition \d+|, Essence restante 1)?/g,
        "Métal $1",
      )
      .replaceAll(/ · Exposition [12]/g, " · Métal 10")
      // Le Pare-feu universel, (Hacking + Cyber Defense − Métal) / 3, remplace l’Exposition.
      .replace(
        "Leur Métal vaut 10. Court-circuitée, une machine est inactive. Voir [Cibles câblées](hacking#cibles-cablees).",
        "Leur Métal vaut 10 et leur Pare-feu est fixé par la fiche. Court-circuitée, une machine est inactive.",
      )
      .replace("Fatigue 10 · Métal 5", "Fatigue 10 · Métal 5 · Pare-feu −1")
      .replace("Métal 4 · Pare-feu 1", "Métal 4")
      .replace(" ; +2 dégâts par point d’Exposition", "")
      // Engineering a disparu : ses rangs sont devenus des rangs de Hacking.
      .replaceAll("Engineering ", "Hacking ")
      // Le chapitre Métahumains a rejoint la création de personnage.
      .replace("](metahumains)", "](creation#metatype)");
    expect(normalized(renderBestiaryChapter())).toBe(normalized(expected));
  });

  test("keeps every already calculated attribute, profile, skill and specialization", () => {
    for (const [id, source] of Object.entries(historicalProfiles)) {
      const d = definitions[id]!;
      for (const pair of source.attributes.split(" · ")) {
        const [label, raw] = pair.split(" ");
        expect(
          d.attributes[
            registryId(attributes, label!) as keyof typeof d.attributes
          ],
        ).toBe(raw === "—" ? undefined : Number(raw));
      }
      for (const pair of source.profile.split(" · ")) {
        const [label, raw] = pair.split(" ");
        if (label === "Exposition") continue; // Statistique supprimée des profils.
        if (label === "Pare-feu") continue; // Vérifié plus bas avec le Métal.
        expect(d.profile[profileLabels[label!] as keyof typeof d.profile]).toBe(
          parseInt(raw!, 10),
        );
      }
      expect(d.attributes.magic).toBe(
        Number(source.attributes.match(/Magic (\d+)/)?.[1] ?? 0),
      );
      expect(d.profile.metal).toBe(
        d.creatureType === "machine"
          ? 10
          : Number(source.profile.match(/Charge (\d+)/)?.[1] ?? 0),
      );
      // Personnes : (Hacking + Cyber Defense − Métal) / 3, arrondi vers zéro.
      // Machines : valeur de la fiche.
      const hacking = d.skills.find((s) => s.skillId === "hacking")?.rank ?? 0;
      const defense =
        d.specializations.find((s) => s.specializationId === "cyber-defense")
          ?.rank ?? 0;
      expect(d.profile.firewall).toBe(
        d.creatureType === "person"
          ? Math.trunc((hacking + defense - d.profile.metal) / 3) + 0
          : Number(source.profile.match(/Pare-feu (\d+)/)?.[1] ?? 0),
      );
      const historicalSkills = source.skills.replace("Engineering", "Hacking");
      for (const [skillId, info] of Object.entries(skills)) {
        const rank = Number(
          historicalSkills.match(
            new RegExp(`(?:^| · )${info.name} (\\d+)`),
          )?.[1] ?? 0,
        );
        expect(d.skills.find((s) => s.skillId === skillId)?.rank).toBe(rank);
      }
      for (const s of d.specializations) {
        const info =
          specializations[s.specializationId as keyof typeof specializations];
        expect(source.skills).toContain(`${info.name} ${s.rank}`);
      }
      expect(d.rulesText).toBe(
        source.special
          .replace("Charge 5, Essence restante 1", "Métal 5")
          .replace("Charge 4", "Métal 4"),
      );
    }
  });

  test("round trips the full catalog, with stable bytes and independent copies", () => {
    const bytes = bestiaryCatalogCodec.encode(bestiaryCatalog);
    const decoded = bestiaryCatalogCodec.decode(bytes);
    expect(plain(decoded)).toEqual(plain(bestiaryCatalog));
    expect(bestiaryCatalogCodec.encode(decoded)).toEqual(bytes);
    decoded.definitions["civilian"]!.attributes.muscle = 99;
    decoded.definitions[
      "corp-guard"
    ]!.attacks[0]!.abilities[0]!.effects.length = 0;
    expect(definitions["civilian"]!.attributes.muscle).toBe(2);
    expect(
      definitions["corp-guard"]!.attacks[0]!.abilities[0]!.effects.length,
    ).toBeGreaterThan(0);
    expect(
      bestiaryCatalogCodec.decode(bytes).definitions["civilian"]!.attributes
        .muscle,
    ).toBe(2);
  });

  test("preserves machine absences, immunities, fixed profiles and free capabilities", () => {
    const machines = Object.values(definitions).filter(
      (d) => d.creatureType === "machine",
    );
    expect(machines).toHaveLength(4);
    for (const machine of machines) {
      expect(machine.attributes.will).toBeUndefined();
      expect(machine.profile.fatigue).toBeUndefined();
      expect(machine.profile.metal).toBe(10);
      for (const sid of ["frightened", "poisoned", "bleeding"])
        expect(
          machine.abilities.some((a) =>
            a.effects.some(
              (e) =>
                e.operation.type === "prevent-status" &&
                e.operation.statusId === sid,
            ),
          ),
        ).toBe(true);
      expect(
        machine.abilities.some((a) => a.id === "machine-illusion-immunity"),
      ).toBe(true);
      expect(
        machine.abilities.some(
          (a) => a.id === "machine-short-circuit-inactive",
        ),
      ).toBe(true);
      expect(machine.capabilities.every((c) => c.fatigue === 0)).toBe(true);
    }
    expect(definitions["surveillance-drone"]!.capabilities).toEqual([
      {
        reference: {
          catalogType: "techniques",
          definitionId: "spot-target",
          revision: 1,
        },
        fatigue: 0,
        pool: 6,
      },
    ]);
    expect(definitions["sentry-turret"]!.profile.movement).toBe(0);
    expect(definitions["security-mech"]!.profile.health).toBe(36);
  });

  test("keeps every fixed attack reserve and distinguishes effects, power and no extra dice", () => {
    for (const [id, source] of Object.entries(historicalProfiles)) {
      const attacks = definitions[id]!.attacks;
      expect(attacks).toHaveLength(source.attacks.length);
      for (let i = 0; i < attacks.length; i++) {
        const a = attacks[i]!,
          row = source.attacks[i]!;
        expect(a.name).toBe(row[0]!);
        expect(a.pool).toEqual({ type: "fixed", dice: parseInt(row[1]!, 10) });
        const extra = row[1]!.match(/^\d+ \+ (\d+)/);
        expect(a.dice).toEqual(
          extra
            ? {
                type: row[1]!.includes("DDP") ? "power" : "effects",
                count: Number(extra[1]),
              }
            : { type: "none" },
        );
        expect(a.rulesText).toBe(
          row[3]!.replace(" ; +2 dégâts par point d’Exposition", ""),
        );
      }
    }
    expect(
      definitions["security-decker"]!.attackContexts.find(
        (c) => c.id === "cascade-burn",
      ),
    ).toMatchObject({ remotePool: 11, linkDistance: 6 });
    expect(definitions["street-hacker"]!.attacks[0]!.dice).toEqual({
      type: "none",
    });
    expect(
      definitions["street-mage"]!.attacks.find((a) => a.id === "dazzle")!
        .damage,
    ).toEqual({ type: "none" });
    expect(definitions["gang-boss"]!.attacks[0]!.pool).toEqual({
      type: "fixed",
      dice: 7,
    });
    expect(definitions["enforcer"]!.attacks[0]!.dice).toEqual({
      type: "effects",
      count: 6,
    });
  });

  test("uses stable explicit IDs for every attack, ability, effect and declared state", () => {
    const unique = (values: { id: string }[]) => {
      expect(new Set(values.map((v) => v.id)).size).toBe(values.length);
      for (const v of values)
        expect(v.id).toMatch(/^[a-z0-9]+(?:[./:-][a-z0-9]+)*$/);
    };
    for (const d of Object.values(definitions)) {
      unique(d.attacks);
      unique(d.abilities);
      unique(d.state);
      unique(d.fixedTests);
      for (const a of [
        ...d.abilities,
        ...d.attacks.flatMap((a) => a.abilities),
      ]) {
        unique(a.effects);
        unique(a.limits);
      }
    }
  });

  test("preserves portrait atlas references and exact coordinates", () => {
    for (const atlas of portraits)
      for (const [index, id] of atlas.ids.entries())
        expect(definitions[id]!.illustration).toEqual({
          type: "atlas",
          file: atlas.file,
          columns: atlas.columns,
          rows: atlas.rows,
          index,
        });
  });

  test("references existing cards in their proper families, including invocation IDs shared by spells", async () => {
    const sourceFamilies: Record<string, Set<string>> = {
      bestiary: new Set(Object.keys(definitions)),
      metatypes: new Set(["human", "elf", "dwarf", "ork", "troll"]),
    };
    for (const [family, chapter] of Object.entries({
      techniques: "techniques",
      spells: "magie",
      hacking: "hacking",
      cyberware: "cyberware",
      equipment: "equipement",
    })) {
      const source = await Bun.file(
        `${import.meta.dir}/../../../../content/rulebook/${chapter}.md`,
      ).text();
      sourceFamilies[family] = new Set(
        [...source.matchAll(/\| `([^`]+)`/g)].map((m) => m[1]!),
      );
    }
    // The equipment catalog also includes the two hacking gadgets.
    sourceFamilies.equipment!.add("extension-cable");
    sourceFamilies.equipment!.add("signal-relay");
    for (const d of Object.values(definitions)) {
      for (const r of d.references) {
        expect(sourceFamilies[r.catalogType]?.has(r.definitionId)).toBe(true);
        expect(r.revision).toBe(1);
      }
      for (const cap of d.capabilities)
        expect(["techniques", "spells", "hacking"]).toContain(
          cap.reference.catalogType,
        );
      if (d.creatureType === "person")
        expect(d.metatypeReference?.catalogType).toBe("metatypes");
    }
  });

  test("structures direct special mechanics while retaining explicit adjudication and missing rounding", () => {
    const ops = (id: string) =>
      definitions[id]!.abilities.flatMap((a) =>
        a.effects.map((e) => e.operation),
      );
    expect(ops("blood-drinker")).toContainEqual({
      type: "heal",
      resourceId: "health",
      amount: { type: "fixed", value: 2 },
    });
    expect(ops("gutter-trickle")).toContainEqual({
      type: "remove-status",
      statusId: "burning",
      levels: { type: "fixed", value: 1 },
    });
    expect(ops("undertow-elemental")).toContainEqual({
      type: "remove-status",
      statusId: "burning",
    });
    expect(definitions["soot-hound"]!.state).toContainEqual({
      type: "instance-binding",
      id: "designated-prey",
      purpose:
        "Proie désignée par l’invocateur à l’arrivée ; seule cible autorisée.",
    });
    const heal = ops("blood-drinker").find(
      (o) => o.type === "heal" && o.amount.type === "formula",
    );
    expect(heal).toMatchObject({ amount: { divisor: 2 } });
    if (heal?.type === "heal" && heal.amount.type === "formula")
      expect(heal.amount.rounding).toBeUndefined();
    expect(ops("patrol-officer").some((o) => o.type === "adjudicate")).toBe(
      true,
    );
    const snake = definitions["sewer-wyrm"]!.abilities.find(
      (a) => a.id === "constrict-prey",
    )!;
    expect(snake.effects[0]!.operation).toEqual({
      type: "damage",
      resourceId: "health",
      amount: { type: "fixed", value: 3 },
      ignoresArmor: false,
    });
    expect(snake.effects[0]!.target).toEqual({
      type: "bound-instance",
      bindingId: "restrained-prey",
    });
  });

  test("renders modified data from an independent catalog", () => {
    const copy = bestiaryCatalogCodec.decode(
      bestiaryCatalogCodec.encode(bestiaryCatalog),
    );
    copy.definitions["civilian"]!.profile.health = 42;
    copy.definitions["fixer"]!.attacks[0]!.pool = { type: "fixed", dice: 12 };
    copy.definitions["civilian"]!.name = "Passante";
    const chapter = renderBestiaryChapter(copy);
    expect(chapter).toContain("PV 42");
    expect(chapter).toContain("| Pistolet léger | 12 + 1 | 10 |");
    expect(chapter).toContain("### Passante");
    expect(chapter).toContain("[Passante](#civilian)");
    expect(renderBestiaryChapter()).not.toContain("PV 42");
  });

  test("rejects machine Will, invented fatigue and calculated bestiary attack reserves", () => {
    const copy = () =>
      bestiaryCatalogCodec.decode(bestiaryCatalogCodec.encode(bestiaryCatalog));
    const will = copy();
    will.definitions["combat-drone"]!.attributes.will = 0;
    expect(() => bestiaryCatalogCodec.encode(will)).toThrow(
      "ni Will ni fatigue",
    );
    const fatigue = copy();
    fatigue.definitions["combat-drone"]!.profile.fatigue = 0;
    expect(() => bestiaryCatalogCodec.encode(fatigue)).toThrow(
      "ni Will ni fatigue",
    );
    const calculated = copy();
    calculated.definitions["fixer"]!.attacks[0]!.pool = {
      type: "calculated",
      attributeIds: ["finesse"],
      attributeCombination: "sum",
      skillId: "ranged",
      specializationId: "pistols",
    };
    expect(() => bestiaryCatalogCodec.encode(calculated)).toThrow(
      "Réserve fixe requise",
    );
    const incomplete = copy();
    delete incomplete.definitions["civilian"]!.attributes.will;
    expect(() => bestiaryCatalogCodec.encode(incomplete)).toThrow(
      "Will et fatigue requis",
    );
  });
});
