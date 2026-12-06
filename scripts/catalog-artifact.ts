import { resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";

/** Utilitaire local partagé : aucun accès réseau, aucune publication. */
export async function writeCatalogArtifact<
  T extends {
    catalogType: string;
    schemaVersion: number;
    contentRevision: number;
    definitions: object;
  },
>(
  catalog: T,
  codec: { encode(value: T): Uint8Array; decode(bytes: Uint8Array): T },
) {
  const bytes = codec.encode(catalog);
  const decoded = codec.decode(bytes);
  const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
  if (!isDeepStrictEqual(plain(decoded), plain(catalog)))
    throw new Error(`Perte de données : ${catalog.catalogType}`);
  if (!Bun.deepEquals(bytes, codec.encode(decoded)))
    throw new Error(`Octets instables : ${catalog.catalogType}`);
  const sha256 = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
  const directory = resolve(
    import.meta.dir,
    `../output/catalogs/${catalog.catalogType}`,
  );
  const artifact = resolve(
    directory,
    `v${catalog.schemaVersion}-revision-${catalog.contentRevision}.codec`,
  );
  const manifest = {
    catalogType: catalog.catalogType,
    schemaVersion: catalog.schemaVersion,
    contentRevision: catalog.contentRevision,
    definitionCount: Object.keys(catalog.definitions).length,
    byteLength: bytes.length,
    sha256,
    compression: "none",
    publication: { status: "not-published" },
  };
  await Bun.write(artifact, bytes);
  await Bun.write(
    resolve(directory, "manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
  return { artifact, manifest };
}
