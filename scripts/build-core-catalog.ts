import { coreCatalog } from "../content/catalogs/core";
import { coreCatalogCodec } from "../packages/game/src/catalogs/core";
import { writeCatalogArtifact } from "./catalog-artifact";
export const buildCoreCatalog = () =>
  writeCatalogArtifact(coreCatalog, coreCatalogCodec);
if (import.meta.main) console.info(await buildCoreCatalog());
