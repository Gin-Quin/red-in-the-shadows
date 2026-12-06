import { resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { renderEquipmentChapter } from "../content/catalogs/equipment-editorial";
import { equipmentCatalog } from "../content/catalogs/equipment";
import {
  decodeEquipmentCatalog,
  encodeEquipmentCatalog,
} from "../packages/game/src/catalogs/equipment";

export const equipmentPublicationTarget = {
  accountName: "Pulsify",
  accountId: "0607b213538e700239aa5e3f48cc2737",
  bucket: "red-in-the-shadows-catalogs",
} as const;

export async function buildEquipmentCatalog() {
  const bytes = encodeEquipmentCatalog(equipmentCatalog);
  const decoded = decodeEquipmentCatalog(bytes);
  // Les champs optionnels absents sont reconstruits comme undefined par Codec.
  const plain = (value: unknown) => JSON.parse(JSON.stringify(value));
  if (!isDeepStrictEqual(plain(decoded), plain(equipmentCatalog)))
    throw new Error("La sérialisation perd des données");
  if (!Bun.deepEquals(bytes, encodeEquipmentCatalog(decoded)))
    throw new Error("La sérialisation n’est pas stable");
  const sha256 = new Bun.CryptoHasher("sha256").update(bytes).digest("hex");
  const key = `catalogs/equipment/v${decoded.schemaVersion}/revisions/${decoded.contentRevision}-${sha256}.codec`;
  const output = resolve(import.meta.dir, "../output/catalogs/equipment");
  const artifact = resolve(
    output,
    `v${decoded.schemaVersion}-revision-${decoded.contentRevision}.codec`,
  );
  const manifest = {
    catalogType: decoded.catalogType,
    schemaVersion: decoded.schemaVersion,
    contentRevision: decoded.contentRevision,
    equipmentCount: Object.keys(decoded.definitions).length,
    byteLength: bytes.byteLength,
    sha256,
    codec: "@gin-quin/codec@3.0.0",
    compression: "none",
    publication: {
      ...equipmentPublicationTarget,
      key,
      status: "not-published",
    },
  };
  await Bun.write(artifact, bytes);
  await Bun.write(
    resolve(output, "manifest.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
  const chapterFile = resolve(
    import.meta.dir,
    "../content/rulebook/equipement.md",
  );
  await Bun.write(
    chapterFile,
    renderEquipmentChapter(decoded, "equipement").replace(
      "# Équipement\n",
      "# Équipement\n\n<!-- Généré depuis content/catalogs/equipment.ts ; ne pas éditer ce fichier. -->\n",
    ),
  );
  const formatter = Bun.spawn(["bun", "fmt", chapterFile], {
    stdout: "ignore",
    stderr: "pipe",
  });
  const formatErrors = await new Response(formatter.stderr).text();
  if ((await formatter.exited) !== 0)
    throw new Error(`Formatage du chapitre généré : ${formatErrors}`);
  return { artifact, manifest };
}

if (import.meta.main) {
  const { artifact, manifest } = await buildEquipmentCatalog();
  console.info(
    `${manifest.equipmentCount} équipements · Codec V${manifest.schemaVersion} · ${manifest.byteLength} octets\n${artifact}\nSHA-256 : ${manifest.sha256}\nAucune publication distante.`,
  );
}
