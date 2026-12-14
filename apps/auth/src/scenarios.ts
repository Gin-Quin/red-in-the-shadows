import {
  decodeScenario,
  encodeScenario,
  maxLevelReferences,
  maxMapElements,
  mediaUses,
  referenceTypes,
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
/**
 * Octets des références d’un rendu, au plus : le Worker les lit en mémoire
 * (128 Mo) avant de les envoyer à OpenAI.
 */
const MAX_REFERENCE_BYTES = 50_000_000;
/** Modèle d’images d’OpenAI le plus précis en édition ; taille libre. */
const RENDER_MODEL = "gpt-image-2.6-sunburst";
/** Planche des quatre vues d’un objet généré : 2 × 2 vues carrées. */
const SPRITE_SIZE = "1024x1024";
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
        encodeScenario({ schemaVersion: 22, title, chapters: [] }),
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

/** Dossier des rendus de carte de combat. */
const RENDER_FOLDER = "Cartes de combat";

/**
 * Clé R2 d’un média : famille du type (`image`, `video`, `audio`), puis son
 * dossier, jamais vide. Déplacer un média déplace donc son objet.
 */
export const assetKey = (
  scenarioId: string,
  { id, type, folder }: { id: string; type: string; folder: string },
) => `scenarios/${scenarioId}/${type.split("/")[0]}/${folder}/${id}`;

/** Nom de dossier : un seul segment de clé R2, 100 caractères au plus. */
function folderName(value: unknown): string | undefined {
  if (typeof value !== "string") return;
  const name = value.trim();
  if (
    name &&
    name.length <= 100 &&
    name !== "." &&
    name !== ".." &&
    !/[/\\\p{Cc}]/u.test(name)
  )
    return name;
}

/** Étiquettes d’un média : 20 au plus, 32 caractères chacune, sans doublon. */
function tagList(value: unknown): string[] | undefined {
  if (!Array.isArray(value) || value.length > 20) return;
  const tags = new Map<string, string>();
  for (const tag of value) {
    if (typeof tag !== "string") return;
    const name = tag.trim().replace(/\s+/g, " ");
    if (!name || name.length > 32 || /\p{Cc}/u.test(name)) return;
    if (!tags.has(name.toLocaleLowerCase()))
      tags.set(name.toLocaleLowerCase(), name);
  }
  return [...tags.values()];
}

/**
 * Champs modifiables d’un média, validés et prêts pour D1 ; `undefined` si le
 * corps est vide, contient un champ inconnu ou une valeur invalide. `sound`
 * ne concerne que l’audio.
 */
function assetPatch(body: unknown, type: string) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return;
  const patch: {
    folder?: string;
    name?: string;
    tags?: string;
    notes?: string;
    favorite?: number;
    sound?: number;
  } = {};
  for (const [key, value] of Object.entries(body)) {
    if (key === "folder") {
      patch.folder = folderName(value);
      if (!patch.folder) return;
    } else if (key === "name") {
      const name = typeof value === "string" ? value.trim() : "";
      if (!name || name.length > 200 || /\p{Cc}/u.test(name)) return;
      patch.name = name;
    } else if (key === "tags") {
      const tags = tagList(value);
      if (!tags) return;
      patch.tags = JSON.stringify(tags);
    } else if (key === "notes") {
      if (typeof value !== "string" || value.length > 2000) return;
      patch.notes = value.trim();
    } else if (key === "favorite" || key === "sound") {
      if (typeof value !== "boolean") return;
      if (key === "sound" && !type.startsWith("audio/")) return;
      patch[key] = Number(value);
    } else return;
  }
  if (Object.keys(patch).length) return patch;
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
    folder: string;
    sound?: boolean;
    body: ReadableStream | Uint8Array;
  },
): Promise<Response> {
  const { name, type, size, folder, body } = media;
  const sound = !!media.sound && type.startsWith("audio/");
  const id = crypto.randomUUID();
  const key = assetKey(scenarioId, { id, type, folder });
  await assets.put(key, body, { httpMetadata: { contentType: type } });
  try {
    await db
      .prepare(
        `insert into "asset" ("id", "scenarioId", "name", "type", "size", "folder", "sound", "createdAt") values (?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(id, scenarioId, name, type, size, folder, Number(sound), Date.now())
      .run();
  } catch (cause) {
    await assets.delete(key);
    throw cause;
  }
  return Response.json(
    {
      id,
      name,
      type,
      size,
      folder,
      tags: [],
      favorite: false,
      notes: "",
      sound,
    },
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
 * Rendu d’une carte de combat : le navigateur envoie le schéma (PNG), sa copie
 * annotée de même taille, les IDs des images de référence dans l’ordre que
 * cite le prompt, et ce prompt. Les références sont lues dans le catalogue du
 * scénario. OpenAI repeint le schéma à la même taille et l’image rejoint les
 * médias du scénario. Avec `kind=sprite`, ni schéma ni copie : une planche
 * carrée des quatre vues d’un objet, en PNG sur fond magenta (détouré par le
 * navigateur). L’appelant a vérifié le propriétaire.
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
  const sprite = form?.get("kind") === "sprite";
  const image = form?.get("image");
  const labels = form?.get("labels");
  const prompt = form?.get("prompt");
  const name = form?.get("name");
  const references = form?.getAll("reference") ?? [];
  if (typeof prompt !== "string" || typeof name !== "string")
    return error(400, "Consignes manquantes");
  if (prompt.length > 20_000) return error(413, "Consignes trop longues");
  const schema: File[] = [];
  let size = SPRITE_SIZE;
  if (!sprite) {
    if (!(image instanceof Blob) || !(labels instanceof Blob))
      return error(400, "Schéma ou consignes manquants");
    if (image.size > 10_000_000 || labels.size > 10_000_000)
      return error(413, "Schéma trop volumineux");
    const bytes = new Uint8Array(await image.arrayBuffer());
    const labelBytes = new Uint8Array(await labels.arrayBuffer());
    const found = pngSize(bytes);
    const labelSize = pngSize(labelBytes);
    if (
      !found ||
      labelSize?.width !== found.width ||
      labelSize.height !== found.height
    )
      return error(
        400,
        "Le schéma et sa copie annotée : deux PNG de même taille",
      );
    size = `${found.width}x${found.height}`;
    schema.push(
      new File([bytes], "schema.png", { type: "image/png" }),
      new File([labelBytes], "labels.png", { type: "image/png" }),
    );
  }

  // Références : images du catalogue de ce scénario, dans un format accepté.
  if (
    references.length > maxLevelReferences + maxMapElements ||
    references.some(
      (id) => typeof id !== "string" || !/^[0-9a-f-]{36}$/.test(id),
    )
  )
    return error(400, "Références invalides");
  const ids = [...new Set(references as string[])];
  const { results: found } = ids.length
    ? await db
        .prepare(
          `select "id", "type", "size", "folder" from "asset" where "scenarioId" = ? and "id" in (${ids.map(() => "?").join(", ")})`,
        )
        .bind(scenarioId, ...ids)
        .all<{ id: string; type: string; size: number; folder: string }>()
    : { results: [] };
  const catalog = new Map(found.map((asset) => [asset.id, asset]));
  if (ids.some((id) => !referenceTypes.includes(catalog.get(id)?.type ?? "")))
    return error(400, "Référence inconnue ou dans un format refusé");
  if (
    found.reduce((total, asset) => total + asset.size, 0) > MAX_REFERENCE_BYTES
  )
    return error(413, "Références trop volumineuses");
  const files = new Map<string, File>();
  for (const asset of found) {
    const { id, type } = asset;
    const object = await assets.get(assetKey(scenarioId, asset));
    if (!object) return error(400, "Référence introuvable");
    const extension = type.split("/")[1];
    files.set(
      id,
      new File([await object.arrayBuffer()], `${id}.${extension}`, { type }),
    );
  }

  // Ordre des images : schéma, copie annotée, puis références, comme le
  // prompt. Sans image, une génération simple.
  const images = [
    ...schema,
    ...(references as string[]).map((id) => files.get(id)!),
  ];
  const format = sprite ? "png" : "webp";
  const options = {
    model: RENDER_MODEL,
    prompt,
    size,
    quality: "high",
    output_format: format,
    ...(sprite ? {} : { output_compression: "85" }),
  };
  let body: FormData | string;
  if (images.length) {
    body = new FormData();
    for (const [field, value] of Object.entries(options))
      body.set(field, value);
    for (const file of images) body.append("image[]", file);
  } else body = JSON.stringify(options);
  let reason: string;
  try {
    const response = await fetch(
      `https://api.openai.com/v1/images/${images.length ? "edits" : "generations"}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          ...(typeof body === "string"
            ? { "Content-Type": "application/json" }
            : {}),
        },
        body,
      },
    );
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
        name: name.trim().slice(0, 200) || `Rendu.${format}`,
        type: `image/${format}`,
        size: file.length,
        folder: RENDER_FOLDER,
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
 * sous `scenarios/<id>/<famille>/<dossier>/` (voir `assetKey`). L’appelant a
 * vérifié le propriétaire et fournit le contenu enregistré du scénario. Un
 * média est immuable : le remplacer, c’est en envoyer un nouveau. Le corps de
 * POST est le fichier brut, typé par `Content-Type`, nommé par `X-File-Name`
 * et rangé par `X-Folder` (encodés URI) ; `X-Sound: 1` range un fichier audio
 * parmi les sons. PATCH modifie sa fiche (`folder`, `name`, `tags`, `notes`,
 * `favorite`, `sound`, voir `assetPatch`) ; changer de dossier déplace l’objet.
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
  if (!assetId && method === "GET") {
    const { results } = await db
      .prepare(
        `select "id", "name", "type", "size", "folder", "tags", "favorite", "notes", "sound" from "asset" where "scenarioId" = ? order by "createdAt"`,
      )
      .bind(scenarioId)
      .all<{ tags: string; favorite: number; sound: number }>();
    return Response.json(
      results.map((asset) => ({
        ...asset,
        tags: JSON.parse(asset.tags) as string[],
        favorite: !!asset.favorite,
        sound: !!asset.sound,
      })),
      { headers: noStore },
    );
  }
  if (!assetId && method === "POST") {
    const type = request.headers.get("Content-Type") ?? "";
    if (!MEDIA_TYPES.has(type)) return error(415, "Format de média refusé");
    const size = Number(request.headers.get("Content-Length"));
    if (!request.body || !Number.isSafeInteger(size) || size <= 0)
      return error(411, "Taille du média requise");
    if (size > MAX_ASSET_BYTES) return error(413, "Média trop volumineux");
    let name = "Média";
    let folder: string | undefined;
    try {
      name =
        decodeURIComponent(request.headers.get("X-File-Name") ?? "")
          .trim()
          .slice(0, 200) || name;
      folder = folderName(
        decodeURIComponent(request.headers.get("X-Folder") ?? ""),
      );
    } catch {}
    if (!folder) return error(400, "Dossier requis");
    // Taille imposée : un envoi interrompu ou plus long échoue sans créer
    // d’objet, même si le corps arrive découpé par le proxy.
    return storeAsset(db, assets, scenarioId, {
      name,
      type,
      size,
      folder,
      sound: request.headers.get("X-Sound") === "1",
      body: request.body.pipeThrough(new FixedLengthStream(size)),
    });
  }
  if (!assetId || !/^[0-9a-f-]{36}$/.test(assetId))
    return error(404, "Média introuvable");
  const asset = await db
    .prepare(
      `select "id", "type", "folder" from "asset" where "id" = ? and "scenarioId" = ?`,
    )
    .bind(assetId, scenarioId)
    .first<{ id: string; type: string; folder: string }>();
  if (!asset) return error(404, "Média introuvable");
  const key = assetKey(scenarioId, asset);
  if (method === "PATCH") {
    const patch = assetPatch(
      await request.json().catch(() => undefined),
      asset.type,
    );
    if (!patch) return error(400, "Modification invalide");
    const columns = Object.keys(patch);
    const update = () =>
      db
        .prepare(
          `update "asset" set ${columns.map((column) => `"${column}" = ?`).join(", ")} where "id" = ? and "scenarioId" = ?`,
        )
        .bind(...Object.values(patch), assetId, scenarioId)
        .run();
    if (patch.folder === undefined || patch.folder === asset.folder) {
      await update();
      return new Response(null, { status: 204, headers: noStore });
    }
    // R2 ne renomme pas : copie, catalogue, puis effacement de l’ancien objet.
    const object = await assets.get(key);
    if (!object) return error(404, "Média introuvable");
    const target = assetKey(scenarioId, { ...asset, folder: patch.folder });
    await assets.put(
      target,
      object.body.pipeThrough(new FixedLengthStream(object.size)),
      { httpMetadata: { contentType: asset.type } },
    );
    try {
      await update();
    } catch (cause) {
      await assets.delete(target);
      throw cause;
    }
    await assets.delete(key);
    return new Response(null, { status: 204, headers: noStore });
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
    await assets.delete(key);
    return new Response(null, { status: 204, headers: noStore });
  }
  if (method !== "GET") return error(405, "Méthode non autorisée");
  // Range : les navigateurs lisent une vidéo par morceaux.
  const object = await assets.get(key, {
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
