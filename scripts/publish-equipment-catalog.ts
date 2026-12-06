import {
  buildEquipmentCatalog,
  equipmentPublicationTarget,
} from "./build-equipment-catalog";

// Aucun accès distant sans ce drapeau explicite ; ne pas ajouter ce script au build.
const { artifact, manifest } = await buildEquipmentCatalog();
const destination = `${equipmentPublicationTarget.bucket}/${manifest.publication.key}`;
if (!Bun.argv.includes("--remote")) {
  console.info(
    `Catalogue vérifié localement. Destination prévue : ${destination}\nCompte : ${equipmentPublicationTarget.accountName} (${equipmentPublicationTarget.accountId})\nAucun accès distant. Ajouter --remote uniquement après le feu vert de publication.`,
  );
} else {
  if (
    process.env.CLOUDFLARE_ACCOUNT_ID &&
    process.env.CLOUDFLARE_ACCOUNT_ID !== equipmentPublicationTarget.accountId
  )
    throw new Error(
      "Le compte Cloudflare configuré n’est pas le compte Pulsify attendu",
    );
  const args = ["bun", "x", "--no-install", "wrangler"];
  const config = new URL("../apps/auth/wrangler.jsonc", import.meta.url)
    .pathname;
  const env = {
    ...process.env,
    CLOUDFLARE_ACCOUNT_ID: equipmentPublicationTarget.accountId,
  };
  const check = Bun.spawn(
    [
      ...args,
      "r2",
      "bucket",
      "info",
      equipmentPublicationTarget.bucket,
      "--config",
      config,
    ],
    { env, stdout: "inherit", stderr: "inherit" },
  );
  if ((await check.exited) !== 0)
    throw new Error("Bucket dédié indisponible : aucune publication effectuée");
  const upload = Bun.spawn(
    [
      ...args,
      "r2",
      "object",
      "put",
      destination,
      "--file",
      artifact,
      "--content-type",
      "application/octet-stream",
      "--cache-control",
      "public, max-age=31536000, immutable",
      "--remote",
      "--config",
      config,
    ],
    { env, stdout: "inherit", stderr: "inherit" },
  );
  if ((await upload.exited) !== 0)
    throw new Error("Échec de la publication R2");
  console.info(`Publié : ${destination}`);
}
