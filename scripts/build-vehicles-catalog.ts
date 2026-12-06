import { vehiclesCatalog } from "../content/catalogs/vehicles";
import { vehiclesCatalogCodec } from "../packages/game/src/catalogs/vehicles";
import { writeCatalogArtifact } from "./catalog-artifact";

/** Local only: no Cloudflare access or publication. */
export async function buildVehiclesCatalog() {
  return writeCatalogArtifact(vehiclesCatalog, vehiclesCatalogCodec);
}
if (import.meta.main) {
  console.info(JSON.stringify(await buildVehiclesCatalog(), null, 2));
}
