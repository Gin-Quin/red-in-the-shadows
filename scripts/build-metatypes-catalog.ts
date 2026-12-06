import { metatypesCatalog } from "../content/catalogs/metatypes";
import { metatypesCatalogCodec } from "../packages/game/src/catalogs/metatypes";
import { writeCatalogArtifact } from "./catalog-artifact";

/** Local only: no Cloudflare access or publication. */
export async function buildMetatypesCatalog() {
  return writeCatalogArtifact(metatypesCatalog, metatypesCatalogCodec);
}
if (import.meta.main) {
  console.info(JSON.stringify(await buildMetatypesCatalog(), null, 2));
}
