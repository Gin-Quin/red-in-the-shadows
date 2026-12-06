import { basename, join } from "node:path";
import index from "./index.html";
import { bestiaryCatalog } from "../../../content/catalogs/bestiary";
import { bestiaryCatalogCodec } from "../../../packages/game/src/catalogs/bestiary";
import { buildRulebook, rulebookDir } from "./rulebook";

import { buildGlossary } from "./features/keywords/glossary";

const production = process.env.NODE_ENV === "production";

const authOrigin = new URL(Bun.env.AUTH_SERVICE_URL ?? "http://127.0.0.1:8787");
if (!["http:", "https:"].includes(authOrigin.protocol)) {
  throw new Error("AUTH_SERVICE_URL doit être une URL HTTP(S).");
}

async function proxyAuth(request: Request) {
  const incoming = new URL(request.url);
  const target = new URL(incoming.pathname + incoming.search, authOrigin);
  // Les cookies restent attachés à l’origine publique ; Origin est conservé
  // pour les contrôles CSRF de Better Auth.
  const headers = new Headers(request.headers);
  headers.delete("host");
  // Attente des en-têtes : sous l’idleTimeout de Bun.serve (10 s), sinon la
  // connexion est coupée avant que le 503 ne parte. Un envoi de média
  // transmet son corps avant toute réponse : il garde la connexion active.
  const upload =
    request.method === "POST" && /\/assets$/.test(incoming.pathname);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), upload ? 600_000 : 8_000);
  try {
    const response = await fetch(target, {
      method: request.method,
      headers,
      body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body,
      redirect: "manual",
      signal: controller.signal,
    });
    // Le corps (vidéo…) peut ensuite défiler aussi longtemps que nécessaire.
    clearTimeout(timer);
    // fetch décompresse le corps. Ne pas annoncer une deuxième compression
    // au navigateur en lui transmettant les en-têtes du Worker tels quels.
    const responseHeaders = new Headers(response.headers);
    if (responseHeaders.has("Content-Encoding")) {
      responseHeaders.delete("Content-Encoding");
      responseHeaders.delete("Content-Length");
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  } catch {
    return Response.json(
      { error: "Le service d’authentification est indisponible." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

// Livre des règles : public, lisible sans compte. En développement, les
// fichiers Markdown sont relus à chaque requête.
const packRulebook = () => Bun.gzipSync(JSON.stringify(buildRulebook()));
const packGlossary = () => Bun.gzipSync(JSON.stringify(buildGlossary()));
const packedGlossary = production ? packGlossary() : undefined;
const packedRulebook = production ? packRulebook() : undefined;

// Fiches du bestiaire : en production, le fichier Codec produit par
// `catalog:build` et copié dans dist/ ; en développement, la source est
// réencodée à chaque requête (mêmes octets, tenus à jour par --hot).
async function packBestiary() {
  if (!production)
    return Bun.gzipSync(bestiaryCatalogCodec.encode(bestiaryCatalog));
  const manifest = await Bun.file("catalogs/bestiary/manifest.json").json();
  const file = `catalogs/bestiary/v${manifest.schemaVersion}-revision-${manifest.contentRevision}.codec`;
  return Bun.gzipSync(await Bun.file(file).bytes());
}
const packedBestiary = production ? await packBestiary() : undefined;

async function rulebookImage(request: Bun.BunRequest<"/regles/images/:file">) {
  const file = Bun.file(
    join(rulebookDir, "images", basename(request.params.file)),
  );
  if (!(await file.exists()))
    return new Response("Image introuvable", { status: 404 });
  return new Response(file, {
    headers: { "Cache-Control": "public, max-age=86400" },
  });
}

const server = Bun.serve({
  port: Number(Bun.env.PORT ?? 3000),
  development: production ? false : { hmr: true, console: true },
  routes: {
    "/": index,
    "/regles": index,
    "/regles/*": index,
    "/fiche": index,
    "/scenarios": index,
    "/scenarios/*": index,
    "/regles/images/:file": rulebookImage,
    "/api/glossary": () =>
      new Response(packedGlossary ?? packGlossary(), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Content-Encoding": "gzip",
          "Cache-Control": "no-cache",
        },
      }),
    "/api/rulebook": () =>
      // ponytail: toujours gzip, tous les navigateurs l’acceptent.
      new Response(packedRulebook ?? packRulebook(), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Content-Encoding": "gzip",
          "Cache-Control": "no-cache",
        },
      }),
    "/api/catalogs/bestiary": async () =>
      new Response(packedBestiary ?? (await packBestiary()), {
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Encoding": "gzip",
          "Cache-Control": "no-cache",
        },
      }),
    "/api/health": () => Response.json({ ok: true, service: "red-web" }),
    "/api/auth/*": proxyAuth,
    "/api/pulsify-token": proxyAuth,
    "/api/config": proxyAuth,
    "/api/scenarios": proxyAuth,
    "/api/scenarios/*": proxyAuth,
  },
  fetch: () => new Response("Page introuvable", { status: 404 }),
});

console.info(`Red in the Shadows : ${server.url}`);
