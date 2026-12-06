import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import bestiaryAtlases from "../../../content/rulebook/bestiary-portraits.json";
import { bestiaryCatalog } from "../../../content/catalogs/bestiary";
import pendingArt from "../../../content/rulebook/pending-art.json";
import { atlasRegistry, buildRulebook, rulebookDir } from "./rulebook";
import { equipmentCatalog } from "../../../content/catalogs/equipment";
import { renderEquipmentChapter } from "../../../content/catalogs/equipment-editorial";

const { chapters, cards } = buildRulebook();
const ids = new Map(
  chapters.map((chapter) => [
    chapter.slug,
    [...chapter.html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]!),
  ]),
);

test("chaque ancre est unique dans son chapitre", () => {
  for (const [slug, list] of ids) {
    const duplicates = list.filter((id, index) => list.indexOf(id) !== index);
    expect({ slug, duplicates }).toEqual({ slug, duplicates: [] });
  }
});

test("chaque lien interne mène à un chapitre et à une ancre existants", () => {
  const broken: string[] = [];
  for (const chapter of chapters) {
    for (const [, href] of chapter.html.matchAll(/ href="([^"]+)"/g)) {
      if (/^(https?:|\/)/.test(href!)) continue;
      const [page, anchor] = href!.split("#");
      const target = ids.get(page || chapter.slug);
      if (!target || (anchor && !target.includes(anchor)))
        broken.push(`${chapter.slug} → ${href}`);
    }
  }
  expect(broken).toEqual([]);
});

test("chaque identifiant cité renvoie à une carte existante", () => {
  const unknown = chapters.flatMap((chapter) =>
    [...chapter.html.matchAll(/<code>([a-z0-9-]+)<\/code>/g)].map(
      (match) => `${chapter.slug} : ${match[1]}`,
    ),
  );
  expect(unknown).toEqual([]);
});

test("les tableaux de cartes et les fiches deviennent des cartes", () => {
  const html = (slug: string) => chapters.find((c) => c.slug === slug)!.html;
  expect(html("equipement")).toContain('<article class="card" id="katana"');
  // Les fiches du bestiaire sont remplies depuis le fichier Codec.
  expect(html("bestiaire")).toContain(
    '<article class="npc" id="ganger" data-level="3"></article>',
  );
  // Une invocation renvoie de sa carte vers sa fiche du bestiaire.
  expect(html("magie")).toContain('href="bestiaire#cinder-wisp"');
});

test("les cartes présentent leur nom en clair et le lien vers la fiche reste navigable", () => {
  for (const chapter of chapters) {
    for (const [, title] of chapter.html.matchAll(
      /<h4 class="card-name">(.*?)<\/h4>/g,
    ))
      expect(title).not.toMatch(/data-keyword|<a\b/);
  }
  const spells = chapters.find((chapter) => chapter.slug === "magie")!;
  expect(spells.html).toContain(
    '<a class="card-more" data-keyword-ignore href="bestiaire#cinder-wisp">Voir la fiche</a>',
  );
});

test("le Markdown d’équipement est une vue générée du catalogue et les gadgets ne sont plus écrits à la main", () => {
  const generated = readFileSync(
    join(rulebookDir, "equipement.md"),
    "utf8",
  ).replace(
    "\n<!-- Généré depuis content/catalogs/equipment.ts ; ne pas éditer ce fichier. -->\n",
    "",
  );
  expect(Bun.markdown.html(generated)).toBe(
    Bun.markdown.html(renderEquipmentChapter(equipmentCatalog, "equipement")),
  );
  const hacking = readFileSync(join(rulebookDir, "hacking.md"), "utf8");
  expect(hacking).toContain("<!-- equipment-catalog:hacking-material -->");
  expect(hacking).not.toContain("| `tap-clamp`");
  expect(
    chapters.find((chapter) => chapter.slug === "hacking")?.html,
  ).toContain('id="tap-clamp"');
});

for (const [slug, atlases] of Object.entries(atlasRegistry)) {
  test(`${slug} : les illustrations couvrent les fiches et les planches existent`, () => {
    const chapter = chapters.find((chapter) => chapter.slug === slug)!;
    const cards = [
      ...chapter.html.matchAll(
        /<article class="card" id="([^"]+)"[^>]*>(.*?)<h[3-4]/g,
      ),
    ];
    const cardIds = cards.map((card) => card[1]!);
    const iconIds = atlases.flatMap((atlas) => atlas.ids);
    // Les lots refusés par le générateur sont explicitement documentés.
    // Ils gardent leur emplacement réservé, sans URL vers un fichier absent.
    const pendingIds = pendingArt
      .filter((entry) => entry.chapter === slug)
      .flatMap((entry) => entry.ids);
    expect(new Set([...iconIds, ...pendingIds]).size).toBe(
      iconIds.length + pendingIds.length,
    );
    expect([...iconIds, ...pendingIds].sort()).toEqual([...cardIds].sort());
    for (const card of cards) {
      if (pendingIds.includes(card[1]!)) {
        expect(card[2]).toBe('<div class="card-art"></div>');
      } else {
        expect(card[2]).toContain("card-art--illustrated");
        const atlas = atlases.find((atlas) => atlas.ids.includes(card[1]!))!;
        expect(card[2]).toContain(`/regles/images/${atlas.file}`);
      }
    }
    for (const { file, columns, rows, ids } of atlases) {
      expect(columns).toBeGreaterThan(0);
      expect(rows).toBeGreaterThan(0);
      expect(ids.length).toBeLessThanOrEqual(columns * rows);
      expect(existsSync(join(rulebookDir, "images", file))).toBe(true);
    }
    expect(chapter.html).not.toMatch(/(?:NaN|Infinity)%/);
  });
}

test("bestiaire : une fiche par définition, aucune en Markdown, portraits présents", () => {
  const html = chapters.find((chapter) => chapter.slug === "bestiaire")!.html;
  const slots = [
    ...html.matchAll(/<article class="npc" id="([^"]+)" data-level="[34]">/g),
  ].map((match) => match[1]!);
  expect(slots.sort()).toEqual(Object.keys(bestiaryCatalog.definitions).sort());
  expect(html).not.toContain("<th>Attaque</th>");
  expect(cards["street-mage"]).toEqual({
    slug: "bestiaire",
    name: "Mage de rue",
  });
  for (const { file } of bestiaryAtlases)
    expect(existsSync(join(rulebookDir, "images", file))).toBe(true);
});

test("le livre n’abrège jamais les dés de pouvoir", () => {
  for (const chapter of chapters) expect(chapter.html).not.toContain("DDP");
});
