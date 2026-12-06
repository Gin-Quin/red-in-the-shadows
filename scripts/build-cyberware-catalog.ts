import { cyberwareCatalog } from "../content/catalogs/cyberware";
import { cyberwareCatalogCodec } from "../packages/game/src/catalogs/cyberware";
import { writeCatalogArtifact } from "./catalog-artifact";

/** Local only: this command does not connect to Cloudflare or publish. */
export async function buildCyberwareCatalog() {
  return writeCatalogArtifact(cyberwareCatalog, cyberwareCatalogCodec);
}
if (import.meta.main) {
  console.info(JSON.stringify(await buildCyberwareCatalog(), null, 2));
}
