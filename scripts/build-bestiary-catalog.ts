import { bestiaryCatalog } from "../content/catalogs/bestiary";
import { bestiaryCatalogCodec } from "../packages/game/src/catalogs/bestiary";
import { writeCatalogArtifact } from "./catalog-artifact";

export async function buildBestiaryCatalog() {
  return writeCatalogArtifact(bestiaryCatalog, bestiaryCatalogCodec);
}
if (import.meta.main) console.log(await buildBestiaryCatalog());
