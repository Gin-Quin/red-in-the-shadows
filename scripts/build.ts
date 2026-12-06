import { cp, rm } from "node:fs/promises";
import { buildCatalogs } from "./build-catalogs";

await buildCatalogs();
await rm(new URL("../dist", import.meta.url), { recursive: true, force: true });
const result = await Bun.build({
  entrypoints: ["./apps/web/src/server.ts"],
  outdir: "./dist",
  target: "bun",
  // URLs absolues : les pages imbriquées (/regles/…) chargent les mêmes fichiers que la racine.
  publicPath: "/",
  minify: true,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
});
if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}
// Le livre des règles (Markdown et illustrations) est lu au démarrage.
await cp(
  new URL("../content/rulebook", import.meta.url),
  new URL("../dist/rulebook", import.meta.url),
  { recursive: true },
);
// Fichiers Codec des catalogues, servis tels quels au navigateur.
await cp(
  new URL("../output/catalogs", import.meta.url),
  new URL("../dist/catalogs", import.meta.url),
  { recursive: true },
);
console.info("Serveur et frontend compilés dans dist/.");
