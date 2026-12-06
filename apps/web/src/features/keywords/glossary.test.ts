import { expect, test } from "bun:test";
import {
  attributes,
  skills,
  specializations,
  statuses,
  keywords,
} from "../../../../../packages/game/src/shared/registry";
import { buildRulebook } from "../../rulebook";
import { buildGlossary } from "./glossary";
import { indexKeywords, rulebookSource } from "./terms";

const entries = buildGlossary();
const index = indexKeywords(entries);

test("les registres et les cartes renvoient à leur règle publiée", () => {
  for (const term of [
    ...Object.values(attributes),
    ...Object.values(skills).map((s) => s.name),
    ...Object.values(specializations).map((s) => s.name),
    ...Object.values(statuses),
    ...Object.values(keywords),
  ]) {
    expect(index.find(term)?.name).toBe(term);
  }
  const { chapters } = buildRulebook();
  for (const { source, paragraphs } of entries) {
    const [page, anchor] = source.replace("/regles/", "").split("#");
    const chapter = chapters.find((c) => c.slug === page);
    expect(chapter).toBeDefined();
    if (anchor)
      expect(chapter!.html.includes('id="' + anchor + '"')).toBe(true);
    expect(paragraphs.length).toBeGreaterThan(0);
    expect(paragraphs.every((p) => p.trim().length > 0)).toBe(true);
  }
});

test("les explications citent des termes qui ont eux-mêmes une explication", () => {
  const links = (name: string) =>
    [...index.matches(index.find(name)!.paragraphs.join(" "))].map(
      (m) => m.entry.name,
    );
  expect(links("Melee")).toContain("Finesse");
  expect(links("Cyber Defense")).toContain("Hacking");
  expect(links("PV")).toContain("Grit");
  expect(links("Lame thermique")).toContain("Perforant");
  expect(index.find("Influence")!.paragraphs.join(" ")).toContain("À définir");
});

test("les termes composés priment et la détection respecte les mots français", () => {
  const text =
    "SETS D'ARMES, module de hacking, Cyber Defense et dés d’effets. Inessentiel, armurerie, volonté.";
  expect([...index.matches(text)].map((m) => [m.label, m.entry.name])).toEqual([
    ["SETS D'ARMES", "Set d’armes"],
    ["module de hacking", "Module de hacking"],
    ["Cyber Defense", "Cyber Defense"],
    ["dés d’effets", "Dés d’effets"],
  ]);
});

test("chaque renvoi du livre possède une explication pour sa cible exacte", () => {
  for (const chapter of buildRulebook().chapters) {
    for (const match of chapter.html.matchAll(
      /<a\b[^>]*href="([^"]+)"[^>]*>/g,
    )) {
      const source = rulebookSource(match[1]!, chapter.slug);
      if (source) expect(index.bySource.has(source)).toBe(true);
    }
  }
  expect(rulebookSource("#deplacement", "combat")).toBe(
    "/regles/combat#deplacement",
  );
  expect(rulebookSource("combat#deplacement", "introduction")).toBe(
    "/regles/combat#deplacement",
  );
  expect(rulebookSource("https://example.com", "combat")).toBeUndefined();
  expect(index.bySource.get("/regles/magie#cinder-wisp")?.source).toBe(
    "/regles/magie#cinder-wisp",
  );
  expect(index.bySource.get("/regles/bestiaire#cinder-wisp")?.source).toBe(
    "/regles/bestiaire#cinder-wisp",
  );
});

test("les explications ne montrent pas de balises ou de liens Markdown", () => {
  for (const entry of entries)
    for (const paragraph of entry.paragraphs)
      expect(paragraph).not.toMatch(/<[^>]+>|\[[^\]]+\]\([^)]+\)/);
  for (const term of [
    "Six double",
    "Viser",
    "Souffler",
    "Sprint",
    "Convalescence",
    "Dépendant",
    "Warden",
    "Stalker",
    "Reaper",
    "Nœud d’accès",
    "Nœud de contrôle",
  ])
    expect(index.find(term)).toBeDefined();
  expect(index.find("Accès", "hacking")?.name).toBe("Nœud d’accès");
  expect(index.find("accès", "hacking")).toBeUndefined();
  expect(index.find("Accès", "combat")).toBeUndefined();
});

test("les règles nommées dans les tableaux et les listes ont une explication ciblée", () => {
  for (const [label, chapter, excerpt] of [
    ["Se libérer", "combat", "Entravé"],
    ["Se relever", "combat", "À terre"],
    ["Attaque d’opportunité", "combat", "zone"],
    ["Alerte", "hacking", "Spectre"],
    ["Sonder", "hacking", "nœud caché"],
    ["Nœud caché", "hacking", "Sonder"],
    ["Déconnexion forcée", "hacking", "Déconnecté"],
    ["Panne", "cyberware", "défectueux"],
    ["Seconde main", "cyberware", "Métal +1"],
    ["Métal", "attributs", "part mécanique du corps"],
    ["Facile", "competences", "1"],
    ["Données", "hacking", "Fichiers"],
    ["Défense", "hacking", "Spectre"],
  ]) {
    const entry = index.find(label!, chapter!);
    expect(entry?.paragraphs.join(" ")).toContain(excerpt!);
  }
  // Le seuil de Court-circuité appartient au script, pas aux règles générales.
  expect(index.find("Court-circuité par hacking", "hacking")).toBeUndefined();
  expect(index.find("Court-circuit provoqué")?.paragraphs.join(" ")).toContain(
    "5 réussites : Court-circuité",
  );
  expect(index.find("Seconde main")?.cardId).toBe("off-hand-strike");
  expect(index.find("attaque d’opportunité", "equipement")?.source).toBe(
    "/regles/combat#reaction",
  );
  expect(index.find("Surplomb")?.name).toBe("Surplomb");
  expect(index.find("Surplomb")?.paragraphs.join(" ")).toContain("précision");
  expect(index.find("implant défectueux")?.name).toBe("Implant défectueux");
  expect(index.find("implant défectueux")?.paragraphs.join(" ")).toContain(
    "prix",
  );
});
