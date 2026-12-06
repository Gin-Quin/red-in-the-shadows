import { spellsCatalog } from "../content/catalogs/spells";
import { spellsCatalogCodec } from "../packages/game/src/catalogs/spells";
import { writeCatalogArtifact } from "./catalog-artifact";

/** Artefact local seulement ; aucune connexion R2 et aucune publication. */
export async function buildSpellsCatalog() {
  return writeCatalogArtifact(spellsCatalog, spellsCatalogCodec);
}
if (import.meta.main) {
  const result = await buildSpellsCatalog();
  console.info(JSON.stringify(result, null, 2));
}
