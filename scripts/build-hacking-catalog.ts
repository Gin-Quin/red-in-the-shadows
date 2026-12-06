import { hackingCatalog } from "../content/catalogs/hacking";
import { hackingCatalogCodec } from "../packages/game/src/catalogs/hacking";
import { writeCatalogArtifact } from "./catalog-artifact";

export function buildHackingCatalog() {
  return writeCatalogArtifact(hackingCatalog, hackingCatalogCodec);
}
if (import.meta.main) console.log(await buildHackingCatalog());
