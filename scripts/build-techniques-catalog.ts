import { techniquesCatalog } from "../content/catalogs/techniques";
import { techniquesCatalogCodec } from "../packages/game/src/catalogs/techniques";
import { writeCatalogArtifact } from "./catalog-artifact";

export async function buildTechniquesCatalog() {
  return writeCatalogArtifact(techniquesCatalog, techniquesCatalogCodec);
}

if (import.meta.main) {
  const { artifact, manifest } = await buildTechniquesCatalog();
  console.log(
    `${manifest.definitionCount} techniques · ${manifest.byteLength} octets · ${manifest.sha256}\n${artifact}`,
  );
}
