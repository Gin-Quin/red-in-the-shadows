import {
  decodeScenario,
  encodeScenario,
  mediaUses,
  type Scenario,
} from "../../../packages/game/src/scenario";

/** Sous la limite D1 de 2 Mo par ligne. */
const MAX_BYTES = 1_000_000;
/** Corps maximal d’une requête Worker sur les offres Free et Pro. */
const MAX_ASSET_BYTES = 100_000_000;
/**
 * Médias acceptés pour les scènes. Pas de SVG ni de HTML : servis depuis
 * l’origine de l’application, ils pourraient exécuter du script.
 */
const MEDIA_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "video/mp4",
  "video/webm",
  "audio/mpeg",
  "audio/ogg",
  "audio/wav",
  "audio/mp4",
  "audio/aac",
  "audio/flac",
  "audio/webm",
]);
/** Modèle d’images d’OpenAI le plus précis en édition ; taille libre. */
const RENDER_MODEL = "gpt-image-2.6-sunburst";
const noStore = { "Cache-Control": "no-store" };
const error = (status: number, message: string) =>
  Response.json({ error: message }, { status, headers: noStore });

/**
 * Scénarios du compte connecté : seul le propriétaire les voit et les modifie,
 * chaque requête filtre donc sur `ownerId`. Le contenu est le scénario encodé
 * en Codec, vérifié avant écriture ; `title` et `banner` en sont des copies
 * pour la liste.
 * Les cookies SameSite=Lax de Better Auth n’accompagnent pas une écriture
 * envoyée depuis un autre site.
 */
export async function scenarioApi(
  request: Request,
  db: D1Database,
  assets: R2Bucket,
  userId: string,
  /** Clé de l’API OpenAI, pour le rendu des cartes de combat. */
  openaiKey?: string,
): Promise<Response> {
  const [, , , id, sub, assetId, rest] = new URL(request.url).pathname.split(
    "/",
  );
  const { method } = request;
  const render = sub === "render" && assetId === undefined;
  if (id && (sub === "assets" || render) && rest === undefined) {
    const row = await db
      .prepare(
        `select "content" from "scenario" where "id" = ? and "ownerId" = ?`,
      )
      .bind(id, userId)
      .first<{ content: ArrayBuffer | number[] }>();
    if (!row) return error(404, "Scénario introuvable");
    if (!render) return assetApi(request, db, assets, id, assetId, row.content);
    if (method !== "POST") return error(405, "Méthode non autorisée");
    return renderMap(request, db, assets, id, openaiKey);
  }
  if (sub !== undefined) return error(404, "Page introuvable");

  if (!id && method === "GET") {
    const { results } = await db
      .prepare(
        `select "id", "title", "banner", "updatedAt" from "scenario" where "ownerId" = ? order by "updatedAt" desc`,
      )
      .bind(userId)
      .all();
    return Response.json(results, { headers: noStore });
  }
  if (!id && method === "POST") {
    const id = crypto.randomUUID();
    const title = "Nouveau scénario";
    const now = Date.now();
    await db
      .prepare(
        `insert into "scenario" ("id", "ownerId", "title", "content", "createdAt", "updatedAt") values (?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        id,
        userId,
        title,
        encodeScenario({ schemaVersion: 12, title, scenes: [] }),
        now,
        now,
      )
      .run();
    return Response.json({ id }, { status: 201, headers: noStore });
  }
  if (!id) return error(405, "Méthode non autorisée");

  if (method === "GET") {
    const row = await db
      .prepare(
        `select "content" from "scenario" where "id" = ? and "ownerId" = ?`,
      )
      .bind(id, userId)
      .first<{ content: ArrayBuffer | number[] }>();
    if (!row) return error(404, "Scénario introuvable");
    // D1 rend un BLOB en tableau de nombres ; bun:sqlite en Uint8Array.
    return new Response(new Uint8Array(row.content), {
      headers: { ...noStore, "Content-Type": "application/octet-stream" },
    });
  }
  if (method === "PUT") {
    const bytes = new Uint8Array(await request.arrayBuffer());
    if (bytes.length > MAX_BYTES) return error(413, "Scénario trop volumineux");
    let scenario: Scenario;
    try {
      scenario = decodeScenario(bytes);
    } catch (cause) {
      return error(400, `Scénario invalide : ${(cause as Error).message}`);
    }
    // Chaque média utilisé existe dans le catalogue du scénario, avec le bon
    // type. Un autre compte n’en voit aucun.
    const { results: catalog } = await db
      .prepare(
        `select "asset"."id", "asset"."type" from "asset" join "scenario" on "scenario"."id" = "asset"."scenarioId" where "asset"."scenarioId" = ? and "scenario"."ownerId" = ?`,
      )
      .bind(id, userId)
      .all<{ id: string; type: string }>();
    const types = new Map(catalog.map((media) => [media.id, media.type]));
    for (const { asset, kind } of mediaUses(scenario))
      if (types.get(asset)?.split("/")[0] !== kind)
        return error(400, `Scénario invalide : média ${asset} inconnu`);
    const { title, banner = null } = scenario;
    const { meta } = await db
      .prepare(
        `update "scenario" set "title" = ?, "banner" = ?, "content" = ?, "updatedAt" = ? where "id" = ? and "ownerId" = ?`,
      )
      .bind(title, banner, bytes, Date.now(), id, userId)
      .run();
    return meta.changes
      ? new Response(null, { status: 204, headers: noStore })
      : error(404, "Scénario introuvable");
  }
  if (method === "DELETE") {
    const { meta } = await db
      .prepare(`delete from "scenario" where "id" = ? and "ownerId" = ?`)
      .bind(id, userId)
      .run();
    if (!meta.changes) return error(404, "Scénario introuvable");
    // Le scénario n’existe plus : ses médias non plus.
    const prefix = `scenarios/${id}/`;
    let cursor: string | undefined;
    do {
      const page = await assets.list({ prefix, cursor });
      if (page.objects.length)
        await assets.delete(page.objects.map(({ key }) => key));
      cursor = page.truncated ? page.cursor : undefined;
    } while (cursor);
    return new Response(null, { status: 204, headers: noStore });
  }
  return error(405, "Méthode non autorisée");
}

/** Range un média dans R2 puis dans le catalogue du scénario ; 201 et l’entrée. */
async function storeAsset(
  db: D1Database,
  assets: R2Bucket,
  scenarioId: string,
  media: {
    name: string;
    type: string;
    size: number;
    body: ReadableStream | Uint8Array;
  },
): Promise<Response> {
  const { name, type, size, body } = media;
  const id = crypto.randomUUID();
  const key = `scenarios/${scenarioId}/assets/${id}`;
  await assets.put(key, body, { httpMetadata: { contentType: type } });
  try {
    await db
      .prepare(
        `insert into "asset" ("id", "scenarioId", "name", "type", "size", "createdAt") values (?, ?, ?, ?, ?, ?)`,
      )
      .bind(id, scenarioId, name, type, size, Date.now())
      .run();
  } catch (cause) {
    await assets.delete(key);
    throw cause;
  }
  return Response.json(
    { id, name, type, size },
    { status: 201, headers: noStore },
  );
}

/** Largeur et hauteur lues dans l’en-tête IHDR d’un PNG. */
function pngSize(bytes: Uint8Array) {
  const signature = [137, 80, 78, 71, 13, 10, 26, 10];
  if (bytes.length < 24 || signature.some((byte, i) => bytes[i] !== byte))
    return;
  const view = new DataView(bytes.buffer, bytes.byteOffset);
  return { width: view.getUint32(16), height: view.getUint32(20) };
}

/**
 * Rendu d’une carte de combat : le navigateur envoie le schéma (PNG) et ses
 * consignes ; OpenAI repeint le schéma à la même taille et l’image rejoint
 * les médias du scénario. L’appelant a vérifié le propriétaire.
 * ponytail: pas de quota ; en ajouter un si des comptes non fiables y accèdent.
 */
async function renderMap(
  request: Request,
  db: D1Database,
  assets: R2Bucket,
  scenarioId: string,
  key: string | undefined,
): Promise<Response> {
  if (!key) return error(503, "Rendu indisponible : OPENAI_API_KEY manque");
  const form = await request.formData().catch(() => undefined);
  const image = form?.get("image");
  const prompt = form?.get("prompt");
  const name = form?.get("name");
  if (
    !(image instanceof Blob) ||
    typeof prompt !== "string" ||
    typeof name !== "string"
  )
    return error(400, "Schéma ou consignes manquants");
  if (image.size > 10_000_000 || prompt.length > 20_000)
    return error(413, "Schéma trop volumineux");
  const bytes = new Uint8Array(await image.arrayBuffer());
  const size = pngSize(bytes);
  if (!size) return error(400, "Le schéma doit être un PNG");

  const body = new FormData();
  body.set("model", RENDER_MODEL);
  body.set("image", new File([bytes], "schema.png", { type: "image/png" }));
  body.set("prompt", prompt);
  body.set("size", `${size.width}x${size.height}`);
  body.set("quality", "high");
  body.set("output_format", "webp");
  body.set("output_compression", "85");
  let reason: string;
  try {
    const response = await fetch("https://api.openai.com/v1/images/edits", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}` },
      body,
    });
    const result = (await response.json().catch(() => ({}))) as {
      data?: { b64_json?: string }[];
      error?: { message?: string };
    };
    const rendered = result.data?.[0]?.b64_json;
    if (rendered) {
      const file = Uint8Array.from(atob(rendered), (char) =>
        char.charCodeAt(0),
      );
      return storeAsset(db, assets, scenarioId, {
        name: name.trim().slice(0, 200) || "Rendu.webp",
        type: "image/webp",
        size: file.length,
        body: file,
      });
    }
    reason = result.error?.message ?? `réponse ${response.status}`;
  } catch (cause) {
    reason = (cause as Error).message;
  }
  console.error("Rendu de carte :", reason);
  return error(502, `OpenAI : ${reason}`);
}

/**
 * Catalogue des médias d’un scénario : une ligne D1 par média, fichier dans R2
 * sous `scenarios/<id>/assets/`. L’appelant a vérifié le propriétaire et
 * fournit le contenu enregistré du scénario. Un média est immuable : le
 * remplacer, c’est en envoyer un nouveau. Le corps de POST est le fichier
 * brut, typé par `Content-Type` et nommé par `X-File-Name` (encodé URI).
 * PATCH range le média : `{ "folder": "Combat" }`, ou `null` pour la racine.
 */
async function assetApi(
  request: Request,
  db: D1Database,
  assets: R2Bucket,
  scenarioId: string,
  assetId: string | undefined,
  content: ArrayBuffer | number[],
): Promise<Response> {
  const { method } = request;
  const prefix = `scenarios/${scenarioId}/assets/`;
  if (!assetId && method === "GET") {
    const { results } = await db
      .prepare(
        `select "id", "name", "type", "size", "folder" from "asset" where "scenarioId" = ? order by "createdAt"`,
      )
      .bind(scenarioId)
      .all();
    return Response.json(results, { headers: noStore });
  }
  if (!assetId && method === "POST") {
    const type = request.headers.get("Content-Type") ?? "";
    if (!MEDIA_TYPES.has(type)) return error(415, "Format de média refusé");
    const size = Number(request.headers.get("Content-Length"));
    if (!request.body || !Number.isSafeInteger(size) || size <= 0)
      return error(411, "Taille du média requise");
    if (size > MAX_ASSET_BYTES) return error(413, "Média trop volumineux");
    let name = "Média";
    try {
      name =
        decodeURIComponent(request.headers.get("X-File-Name") ?? "")
          .trim()
          .slice(0, 200) || name;
    } catch {}
    // Taille imposée : un envoi interrompu ou plus long échoue sans créer
    // d’objet, même si le corps arrive découpé par le proxy.
    return storeAsset(db, assets, scenarioId, {
      name,
      type,
      size,
      body: request.body.pipeThrough(new FixedLengthStream(size)),
    });
  }
  if (!assetId || !/^[0-9a-f-]{36}$/.test(assetId))
    return error(404, "Média introuvable");
  if (method === "PATCH") {
    const { folder } = ((await request.json().catch(() => ({}))) ?? {}) as {
      folder?: unknown;
    };
    if (folder !== null && typeof folder !== "string")
      return error(400, "Dossier invalide");
    const { meta } = await db
      .prepare(
        `update "asset" set "folder" = ? where "id" = ? and "scenarioId" = ?`,
      )
      .bind(folder?.trim().slice(0, 100) || null, assetId, scenarioId)
      .run();
    return meta.changes
      ? new Response(null, { status: 204, headers: noStore })
      : error(404, "Média introuvable");
  }
  if (method === "DELETE") {
    // L’éditeur retire d’abord le média des scènes et enregistre.
    const used = mediaUses(decodeScenario(new Uint8Array(content))).some(
      ({ asset }) => asset === assetId,
    );
    if (used) return error(409, "Média utilisé par une scène");
    const { meta } = await db
      .prepare(`delete from "asset" where "id" = ? and "scenarioId" = ?`)
      .bind(assetId, scenarioId)
      .run();
    if (!meta.changes) return error(404, "Média introuvable");
    await assets.delete(prefix + assetId);
    return new Response(null, { status: 204, headers: noStore });
  }
  if (method !== "GET") return error(405, "Méthode non autorisée");
  // Range : les navigateurs lisent une vidéo par morceaux.
  const object = await assets.get(prefix + assetId, {
    range: request.headers,
    onlyIf: request.headers,
  });
  if (!object) return error(404, "Média introuvable");
  const headers = new Headers({
    // Immuable, mais réservé au compte : pas de cache partagé.
    "Cache-Control": "private, max-age=31536000, immutable",
    "Accept-Ranges": "bytes",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "sandbox",
    ETag: object.httpEtag,
  });
  object.writeHttpMetadata(headers);
  if (!("body" in object)) return new Response(null, { status: 304, headers });
  const range = object.range as
    { offset?: number; length?: number; suffix?: number } | undefined;
  if (!range || !request.headers.has("Range"))
    return new Response(object.body, { headers });
  const offset =
    range.suffix !== undefined
      ? object.size - range.suffix
      : (range.offset ?? 0);
  const end =
    range.suffix !== undefined || range.length === undefined
      ? object.size - 1
      : offset + range.length - 1;
  headers.set("Content-Range", `bytes ${offset}-${end}/${object.size}`);
  return new Response(object.body, { status: 206, headers });
}
