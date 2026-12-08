import { readFileSync } from "node:fs";
import { join } from "node:path";
import cyberwareAtlases from "../../../content/rulebook/cyberware-icons.json";
import equipmentAtlases from "../../../content/rulebook/equipment-icons.json";
import hackingAtlases from "../../../content/rulebook/hacking-icons.json";
import spellAtlases from "../../../content/rulebook/spell-icons.json";
import techniqueAtlases from "../../../content/rulebook/technique-icons.json";
import vehicleAtlases from "../../../content/rulebook/vehicle-icons.json";
import { equipmentCatalog } from "../../../content/catalogs/equipment";
import { renderEquipmentChapter } from "../../../content/catalogs/equipment-editorial";
import { renderSpellsChapter } from "../../../content/catalogs/spells-editorial";
import { renderTechniquesChapter } from "../../../content/catalogs/techniques-editorial";
import { renderBestiaryChapter } from "../../../content/catalogs/bestiary-editorial";
import { bestiaryCatalog } from "../../../content/catalogs/bestiary";
import { renderCyberwareChapter } from "../../../content/catalogs/cyberware-editorial";
import { renderHackingChapter } from "../../../content/catalogs/hacking-editorial";
import { renderMetatypesSection } from "../../../content/catalogs/metatypes-editorial";
import { renderVehiclesChapter } from "../../../content/catalogs/vehicles-editorial";

/** Chapitres du livre des règles, dans l’ordre de lecture. */
export const CHAPTERS = [
  "introduction",
  "creation",
  "fiche",
  "attributs",
  "competences",
  "combat",
  "techniques",
  "equipement",
  "cyberware",
  "magie",
  "hacking",
  "vehicules",
  "bestiaire",
] as const;

// Le build copie content/rulebook dans dist/rulebook ; le serveur compilé
// s’exécute depuis dist/ (voir scripts/start.ts).
export const rulebookDir =
  process.env.NODE_ENV === "production"
    ? "rulebook"
    : join(import.meta.dir, "../../../content/rulebook");

export interface Chapter {
  coverUrl: string;
  slug: string;
  title: string;
  sections: { id: string; title: string }[];
  html: string;
}

/** Identifiant → chapitre et nom de sa carte ou de sa fiche. */
export type CardIndex = Record<string, { slug: string; name: string }>;

export const slugify = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const cells = (line: string) =>
  line
    .split("|")
    .slice(1, -1)
    .map((cell) => cell.trim());
const inline = (markdown: string) =>
  Bun.markdown.html(markdown).replace(/^<p>|<\/p>\n?$/g, "");
const unquote = (code: string) => code.replaceAll("`", "");
const isCardTable = (line: string) => line.startsWith("| Identifiant ");
// Emplacement d’une fiche du bestiaire, rempli dans le navigateur.
const npcSlot = /^<article class="npc" id="([a-z0-9-]+)"/;

// Une planche par famille ; l’ordre du manifeste suit les cases de gauche à
// droite, puis de haut en bas. Le navigateur n’affiche que la case voulue.
interface IllustrationAtlas {
  /** Chapitre qui affiche ces cartes, s’il diffère de celui du manifeste. */
  chapter?: string;
  file: string;
  columns: number;
  rows: number;
  ids: string[];
}

const techniqueSheets: IllustrationAtlas[] = techniqueAtlases;
const magical = (atlas: IllustrationAtlas) => atlas.chapter === "magie";
export const atlasRegistry: Record<string, IllustrationAtlas[]> = {
  techniques: techniqueSheets.filter((atlas) => !magical(atlas)),
  equipement: equipmentAtlases,
  cyberware: cyberwareAtlases,
  // Les techniques magiques sont des techniques présentées avec les sorts.
  magie: [...spellAtlases, ...techniqueSheets.filter(magical)],
  hacking: hackingAtlases,
  vehicules: vehicleAtlases,
};

// Version dans l’URL : le serveur met les images en cache 24 h.
const imageVersion = (file: string) =>
  Bun.hash(readFileSync(join(rulebookDir, "images", file))).toString(16);

const illustrations = new Map(
  Object.entries(atlasRegistry).flatMap(([chapter, atlases]) =>
    atlases.flatMap(({ file, columns, rows, ids }) => {
      const version = imageVersion(file);
      return ids.map((id, index) => {
        const x = columns > 1 ? ((index % columns) / (columns - 1)) * 100 : 0;
        const y =
          rows > 1 ? (Math.floor(index / columns) / (rows - 1)) * 100 : 0;
        return [
          `${chapter}/${id}`,
          `<div class="card-art card-art--illustrated" aria-hidden="true" style="background-image:url('/regles/images/${file}?v=${version}');background-size:${columns * 100}% ${rows * 100}%;background-position:${x}% ${y}%"></div>`,
        ] as const;
      });
    }),
  ),
);

const illustration = (chapter: string, id: string) =>
  illustrations.get(`${chapter}/${id}`) ?? '<div class="card-art"></div>';

export const readChapter = (slug: string) =>
  slug === "equipement"
    ? renderEquipmentChapter(equipmentCatalog, "equipement")
    : slug === "magie"
      ? renderSpellsChapter()
      : slug === "techniques"
        ? renderTechniquesChapter()
        : slug === "bestiaire"
          ? renderBestiaryChapter(undefined, { sheets: "embed" })
          : slug === "cyberware"
            ? renderCyberwareChapter()
            : slug === "vehicules"
              ? renderVehiclesChapter()
              : slug === "hacking"
                ? renderHackingChapter().replace(
                    "<!-- equipment-catalog:hacking-material -->",
                    renderEquipmentChapter(
                      equipmentCatalog,
                      "hacking",
                    ).trimEnd(),
                  )
                : readFileSync(join(rulebookDir, `${slug}.md`), "utf8").replace(
                    "<!-- metatypes-catalog:creation -->",
                    renderMetatypesSection(),
                  );

/**
 * Convertit les chapitres Markdown en HTML.
 *
 * Les tableaux dont la première colonne est « Identifiant » deviennent des
 * cartes, avec un emplacement d’image. Les fiches du bestiaire sont des
 * emplacements `<article class="npc">` : le navigateur les remplit depuis le
 * fichier Codec du bestiaire, sans Markdown intermédiaire.
 * Tout identifiant cité entre accents graves devient un lien vers sa carte.
 */
export function buildRulebook(read = readChapter): {
  chapters: Chapter[];
  cards: CardIndex;
} {
  const sources = CHAPTERS.map((slug) => ({
    slug,
    lines: read(slug).split("\n"),
  }));

  // Index : identifiant → chapitre et nom. Une invocation existe en carte
  // (magie) et en fiche (bestiaire) : le dernier chapitre l’emporte.
  const cards = new Map<string, { slug: string; name: string }>();
  for (const { slug, lines } of sources) {
    let nameColumn = -1;
    for (const line of lines) {
      const npc = npcSlot.exec(line)?.[1];
      if (npc)
        cards.set(npc, { slug, name: bestiaryCatalog.definitions[npc]!.name });
      if (!line.startsWith("|")) nameColumn = -1;
      else if (isCardTable(line)) nameColumn = cells(line).indexOf("Nom");
      else if (nameColumn >= 0 && line.startsWith("| `")) {
        const row = cells(line);
        cards.set(unquote(row[0]!), { slug, name: row[nameColumn]! });
      }
    }
  }

  const link = (markdown: string) =>
    markdown
      // « Boule de feu (`fireball`) » : le nom est déjà écrit, on le lie.
      .replace(/([\p{L}’ -]+) \(`([a-z0-9-]+)`\)/gu, (match, name, id) => {
        const card = cards.get(id);
        return card && card.name === name.trim()
          ? ` [${card.name}](${card.slug}#${id})`
          : match;
      })
      .replace(/`([a-z0-9-]+)`/g, (match, id) => {
        const card = cards.get(id);
        return card ? `[${card.name}](${card.slug}#${id})` : match;
      });

  const chapters = sources.map(({ slug, lines }) => {
    const out: string[] = [];
    let fenced = false;

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i]!;
      if (line.startsWith("```")) fenced = !fenced;
      if (fenced) {
        out.push(line);
        continue;
      }

      if (isCardTable(line)) {
        const header = cells(line);
        const nameColumn = header.indexOf("Nom");
        const tierColumn = header.indexOf("Tier");
        const last = header.length - 1;
        out.push('<div class="cards">');
        for (i += 2; lines[i]?.startsWith("|"); i++) {
          const row = cells(lines[i]!);
          const id = unquote(row[0]!);
          const tier = row[tierColumn];
          const fields = header
            .map((label, column) => {
              if ([0, nameColumn, tierColumn].includes(column)) return "";
              const resource =
                label === "PV"
                  ? "health"
                  : label === "Fatigue"
                    ? "fatigue"
                    : undefined;
              return `<div${column === last ? ' class="wide"' : ""}${resource ? ` data-resource="${resource}"` : ""}><dt>${label}</dt><dd>${inline(link(row[column]!))}</dd></div>`;
            })
            .join("");
          const sheet = cards.get(id);
          const art = illustration(slug, id);
          out.push(
            `<article class="card" id="${id}"${tier ? ` data-tier="${tier}"` : ""}>` +
              `${art}<h4 class="card-name">${inline(row[nameColumn]!)}</h4>` +
              (tier ? `<span class="tier">Tier ${tier}</span>` : "") +
              `<dl>${fields}</dl>` +
              (sheet && sheet.slug !== slug
                ? `<a class="card-more" data-keyword-ignore href="${sheet.slug}#${id}">Voir la fiche</a>`
                : "") +
              "</article>",
          );
        }
        i--;
        out.push("</div>", "");
        continue;
      }

      out.push(link(line));
    }

    const sections: Chapter["sections"] = [];
    const html = Bun.markdown
      .html(out.join("\n"))
      .replace(/<h([2-4])>(.*?)<\/h\1>/g, (_, level, inner: string) => {
        const title = inner.replace(/<[^>]+>/g, "");
        const id = slugify(title);
        if (level === "2") sections.push({ id, title });
        return `<h${level} id="${id}">${inner}</h${level}>`;
      })
      .replace(
        /src="images\/([^"?]+)"/g,
        (_, file: string) => `src="images/${file}?v=${imageVersion(file)}"`,
      );
    const coverFile = `${slug}.webp`;
    const version = imageVersion(coverFile);
    return {
      slug,
      coverUrl: `/regles/images/${coverFile}?v=${version}`,
      title: lines[0]!.replace(/^# /, ""),
      sections,
      html,
    };
  });
  return { chapters, cards: Object.fromEntries(cards) };
}
