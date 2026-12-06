import { resolve } from "node:path";
import { baseCatalogs } from "../content/catalogs";
import { validateCatalogSet } from "../packages/game/src/shared";
import { buildCoreCatalog } from "./build-core-catalog";
import { buildEquipmentCatalog } from "./build-equipment-catalog";
import { buildSpellsCatalog } from "./build-spells-catalog";
import { buildTechniquesCatalog } from "./build-techniques-catalog";
import { buildBestiaryCatalog } from "./build-bestiary-catalog";
import { buildCyberwareCatalog } from "./build-cyberware-catalog";
import { buildHackingCatalog } from "./build-hacking-catalog";
import { buildMetatypesCatalog } from "./build-metatypes-catalog";
import { buildVehiclesCatalog } from "./build-vehicles-catalog";
import { renderSpellsChapter } from "../content/catalogs/spells-editorial";
import { renderTechniquesChapter } from "../content/catalogs/techniques-editorial";
import { renderBestiaryChapter } from "../content/catalogs/bestiary-editorial";
import { renderCyberwareChapter } from "../content/catalogs/cyberware-editorial";
import { renderHackingChapter } from "../content/catalogs/hacking-editorial";
import { renderMetatypesChapter } from "../content/catalogs/metatypes-editorial";
import { renderVehiclesChapter } from "../content/catalogs/vehicles-editorial";

export async function buildCatalogs() {
  const checkedReferences = validateCatalogSet(baseCatalogs);
  const results = [];
  for (const build of [
    buildCoreCatalog,
    buildEquipmentCatalog,
    buildSpellsCatalog,
    buildTechniquesCatalog,
    buildBestiaryCatalog,
    buildCyberwareCatalog,
    buildHackingCatalog,
    buildMetatypesCatalog,
    buildVehiclesCatalog,
  ])
    results.push(await build());
  const projections = [
    ["magie", "spells", renderSpellsChapter],
    ["techniques", "techniques", renderTechniquesChapter],
    ["bestiaire", "bestiary", renderBestiaryChapter],
    ["cyberware", "cyberware", renderCyberwareChapter],
    ["hacking", "hacking", renderHackingChapter],
    ["metahumains", "metatypes", renderMetatypesChapter],
    ["vehicules", "vehicles", renderVehiclesChapter],
  ] as const;
  for (const [slug, source, render] of projections) {
    const path = resolve(import.meta.dir, `../content/rulebook/${slug}.md`);
    const markdown = render();
    const eol = markdown.indexOf("\n");
    await Bun.write(
      path,
      markdown.slice(0, eol) +
        `\n\n<!-- Généré depuis content/catalogs/${source}.ts ; ne pas éditer ce fichier. -->` +
        markdown.slice(eol),
    );
    const formatter = Bun.spawn(["bun", "fmt", path], {
      stdout: "ignore",
      stderr: "pipe",
    });
    const errors = await new Response(formatter.stderr).text();
    if ((await formatter.exited) !== 0) throw new Error(errors);
  }
  const manifest = {
    catalogs: results.map(({ artifact, manifest: m }) => ({
      catalogType: m.catalogType,
      schemaVersion: m.schemaVersion,
      contentRevision: m.contentRevision,
      definitionCount:
        "definitionCount" in m ? m.definitionCount : m.equipmentCount,
      byteLength: m.byteLength,
      sha256: m.sha256,
      artifact,
    })),
    checkedReferences,
    publication: { status: "not-published" },
  };
  await Bun.write(
    resolve(import.meta.dir, "../output/catalogs/manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
  return manifest;
}
if (import.meta.main) {
  const manifest = await buildCatalogs();
  for (const c of manifest.catalogs)
    console.info(
      `${c.catalogType}: ${c.definitionCount} définitions, ${c.byteLength} octets`,
    );
  console.info(
    `${manifest.checkedReferences} références vérifiées. Aucune publication distante.`,
  );
}
