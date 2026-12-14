import { basename, join } from "node:path";
import index from "./index.html";
import spellPreview from "./features/spell-preview/index.html";
import spellCredits from "./assets/audio/sorts-credits.txt" with { type: "text" };
import {
  bestiaryCatalog,
  equipmentCatalog,
  spellsCatalog,
  techniquesCatalog,
  hackingCatalog,
  cyberwareCatalog,
} from "../../../content/catalogs";
import { bestiaryCatalogCodec } from "../../../packages/game/src/catalogs/bestiary";
import { equipmentCatalogCodec } from "../../../packages/game/src/catalogs/equipment";
import { spellsCatalogCodec } from "../../../packages/game/src/catalogs/spells";
import { techniquesCatalogCodec } from "../../../packages/game/src/catalogs/techniques";
import { hackingCatalogCodec } from "../../../packages/game/src/catalogs/hacking";
import { cyberwareCatalogCodec } from "../../../packages/game/src/catalogs/cyberware";
import { buildRulebook, rulebookDir } from "./rulebook";

import { buildGlossary } from "./features/keywords/glossary";
import { slimDecor } from "./features/map-maker/decor";
import decorManifest from "../../../docs/art/decor-prop-prompts.json";

const production = process.env.NODE_ENV === "production";

const authOrigin = new URL(Bun.env.AUTH_SERVICE_URL ?? "http://127.0.0.1:8787");
if (!["http:", "https:"].includes(authOrigin.protocol)) {
  throw new Error("AUTH_SERVICE_URL doit être une URL HTTP(S).");
}

async function proxyAuth(request: Request, server: Bun.Server<undefined>) {
  const incoming = new URL(request.url);
  const target = new URL(incoming.pathname + incoming.search, authOrigin);
  // Les cookies restent attachés à l’origine publique ; Origin est conservé
  // pour les contrôles CSRF de Better Auth.
  const headers = new Headers(request.headers);
  headers.delete("host");
  // Attente des en-têtes : sous l’idleTimeout de Bun.serve (10 s), sinon la
  // connexion est coupée avant que le 503 ne parte. Un envoi de média
  // transmet son corps avant toute réponse : il garde la connexion active.
  // Un rendu de carte attend OpenAI une à deux minutes sans rien recevoir.
  const render = /\/render$/.test(incoming.pathname);
  const slow =
    request.method === "POST" &&
    (render || /\/assets$/.test(incoming.pathname));
  if (render) server.timeout(request, 0);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), slow ? 600_000 : 8_000);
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

// Catalogues lus par le navigateur (fiches du bestiaire, combat) : en
// production, le fichier Codec produit par `catalog:build` et copié dans
// dist/ ; en développement, la source est réencodée à chaque requête (mêmes
// octets, tenus à jour par --hot).
const browserCatalogs = {
  bestiary: () => bestiaryCatalogCodec.encode(bestiaryCatalog),
  equipment: () => equipmentCatalogCodec.encode(equipmentCatalog),
  spells: () => spellsCatalogCodec.encode(spellsCatalog),
  techniques: () => techniquesCatalogCodec.encode(techniquesCatalog),
  hacking: () => hackingCatalogCodec.encode(hackingCatalog),
  cyberware: () => cyberwareCatalogCodec.encode(cyberwareCatalog),
};
type BrowserCatalog = keyof typeof browserCatalogs;
async function packCatalog(type: BrowserCatalog) {
  if (!production) return Bun.gzipSync(browserCatalogs[type]());
  const manifest = await Bun.file(`catalogs/${type}/manifest.json`).json();
  const file = `catalogs/${type}/v${manifest.schemaVersion}-revision-${manifest.contentRevision}.codec`;
  return Bun.gzipSync(await Bun.file(file).bytes());
}
const packedCatalogs = new Map<string, Uint8Array<ArrayBuffer>>();
if (production)
  for (const type of Object.keys(browserCatalogs) as BrowserCatalog[])
    packedCatalogs.set(type, await packCatalog(type));
async function catalogFile(request: Bun.BunRequest<"/api/catalogs/:type">) {
  const { type } = request.params;
  if (!Object.hasOwn(browserCatalogs, type))
    return new Response("Catalogue inconnu", { status: 404 });
  return new Response(
    packedCatalogs.get(type) ?? (await packCatalog(type as BrowserCatalog)),
    {
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Encoding": "gzip",
        "Cache-Control": "no-cache",
      },
    },
  );
}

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

// Sprites de décor du créateur de cartes. Les PNG restent dans
// output/decor/ : ponytail, route de développement, absente du build ; les
// passer en WebP dans R2 ou dans le dépôt quand le créateur sera retenu.
const decor = slimDecor(
  decorManifest as unknown as Parameters<typeof slimDecor>[0],
);
const decorDir = join(import.meta.dir, "../../../output/decor");
async function decorSprite(request: Bun.BunRequest<"/decor/:sheet/:file">) {
  const file = Bun.file(
    join(
      decorDir,
      basename(request.params.sheet),
      basename(request.params.file),
    ),
  );
  if (!(await file.exists()))
    return new Response("Sprite introuvable", { status: 404 });
  return new Response(file, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}

const listeningRoutes: Record<string, Bun.HTMLBundle> = {};
if (!production) {
  listeningRoutes["/ecoute/flare"] = spellPreview;
  listeningRoutes["/ecoute/freedroid"] = spellPreview;
  listeningRoutes["/ecoute/wesnoth"] = spellPreview;
}
const server = Bun.serve({
  port: Number(Bun.env.PORT ?? 3000),
  development: production ? false : { hmr: true, console: true },
  routes: {
    "/credits/sons-des-sorts.txt": () =>
      new Response(spellCredits, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      }),
    ...listeningRoutes,
    "/": index,
    "/regles": index,
    "/regles/*": index,
    "/fiche": index,
    "/scenarios": index,
    "/scenarios/*": index,
    "/decor/:sheet/:file": decorSprite,
    "/api/decor": () => Response.json(decor),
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
    "/api/catalogs/:type": catalogFile,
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
