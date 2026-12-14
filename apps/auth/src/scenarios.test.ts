import { Database, type SQLQueryBindings } from "bun:sqlite";
import { expect, test } from "bun:test";
import {
  decodeScenario,
  shotDefaults,
  encodeScenario,
  scenarioCodec,
  type Scenario,
  type Scene,
  type Shot,
} from "../../../packages/game/src/scenario";
import { scenarioApi } from "./scenarios";

/** Un chapitre sans titre, identifié comme après migration par sa première scène. */
const chapter = <S extends Scene>(scenes: S[]) => [
  { id: scenes[0]?.id ?? crypto.randomUUID(), title: "", scenes },
];

const sqlite = new Database(":memory:");
for (const file of [
  "0001_better_auth.sql",
  "0002_username.sql",
  "0003_scenario.sql",
  "0004_asset.sql",
  "0005_scenario_banner.sql",
  "0006_asset_folder.sql",
  "0007_asset_library.sql",
])
  sqlite.exec(
    await Bun.file(`${import.meta.dir}/../migrations/${file}`).text(),
  );
sqlite.exec(`insert into "user" ("id", "name", "email", "emailVerified", "createdAt", "updatedAt")
  values ('alice', 'Alice', 'a@pseudo.invalid', 0, 0, 0), ('bob', 'Bob', 'b@pseudo.invalid', 0, 0, 0)`);

// Sous-ensemble de D1 utilisé par l’API, sur SQLite en mémoire.
const db = {
  prepare: (sql: string) => ({
    bind: (...values: SQLQueryBindings[]) => {
      const query = sqlite.query(sql);
      return {
        all: async () => ({ results: query.all(...values) }),
        first: async () => query.get(...values),
        run: async () => ({ meta: { changes: query.run(...values).changes } }),
      };
    },
  }),
} as unknown as Parameters<typeof scenarioApi>[1];

// Sous-ensemble de R2, en mémoire ; FixedLengthStream n’existe que dans workerd.
const objects = new Map<
  string,
  { bytes: Uint8Array<ArrayBuffer>; type?: string }
>();
const bucket = {
  put: async (
    key: string,
    body: ReadableStream,
    options: { httpMetadata: { contentType: string } },
  ) => {
    const bytes = new Uint8Array(await new Response(body).arrayBuffer());
    objects.set(key, { bytes, type: options.httpMetadata.contentType });
  },
  get: async (key: string) => {
    const object = objects.get(key);
    return (
      object && {
        body: new Blob([object.bytes]).stream(),
        arrayBuffer: async () => object.bytes.buffer,
        size: object.bytes.length,
        httpEtag: '"e"',
        writeHttpMetadata: (headers: Headers) =>
          headers.set("Content-Type", object.type!),
      }
    );
  },
  list: async ({ prefix }: { prefix: string }) => ({
    objects: [...objects.keys()]
      .filter((key) => key.startsWith(prefix))
      .map((key) => ({ key })),
    truncated: false,
  }),
  delete: async (keys: string | string[]) =>
    [keys].flat().forEach((key) => objects.delete(key)),
} as unknown as Parameters<typeof scenarioApi>[2];
Object.assign(globalThis, {
  FixedLengthStream: class extends TransformStream {
    constructor(_size: number) {
      super();
    }
  },
});

const call = (
  user: string,
  method: string,
  path = "",
  body?: Uint8Array<ArrayBuffer>,
  headers?: HeadersInit,
) =>
  scenarioApi(
    new Request(`http://localhost:3000/api/scenarios${path}`, {
      method,
      body,
      headers,
    }),
    db,
    bucket,
    user,
  );
const create = async (user: string) =>
  ((await (await call(user, "POST")).json()) as { id: string }).id;

test("un scénario n’est visible et modifiable que par son propriétaire", async () => {
  const id = await create("alice");
  const scenario: Scenario = {
    schemaVersion: 22,
    title: "Le casse",
    chapters: chapter([
      {
        kind: "combat",
        id: crypto.randomUUID(),
        title: "Le quai",
        notes: "Deux gardes.",
        playlist: [],
        musicAutoplay: true,
        musicLoop: true,
        levels: [],
      },
      {
        kind: "map",
        id: crypto.randomUUID(),
        title: "Le port",
        notes: "",
        playlist: [],
        musicAutoplay: true,
        musicLoop: true,
      },
    ]),
  };
  for (const method of ["GET", "PUT", "DELETE"])
    expect(
      (await call("bob", method, `/${id}`, encodeScenario(scenario))).status,
    ).toBe(404);
  expect(await (await call("bob", "GET")).json()).toEqual([]);

  expect(
    (await call("alice", "PUT", `/${id}`, encodeScenario(scenario))).status,
  ).toBe(204);
  const loaded = await call("alice", "GET", `/${id}`);
  expect(decodeScenario(new Uint8Array(await loaded.arrayBuffer()))).toEqual(
    scenario,
  );
  expect(await (await call("alice", "GET")).json()).toMatchObject([
    { id, title: "Le casse" },
  ]);
  expect((await call("alice", "DELETE", `/${id}`)).status).toBe(204);
  expect(await (await call("alice", "GET")).json()).toEqual([]);
});

test("un contenu invalide est refusé avant écriture", async () => {
  const id = await create("alice");
  const valid = encodeScenario({ schemaVersion: 22, title: "x", chapters: [] });
  for (const bytes of [
    valid.slice(0, -1),
    new Uint8Array([...valid, 0]),
    new Uint8Array([3, 0, 0]),
  ])
    expect((await call("alice", "PUT", `/${id}`, bytes)).status).toBe(400);

  const scene = {
    kind: "free",
    id: crypto.randomUUID(),
    title: "",
    notes: "",
    playlist: [] as string[],
    musicAutoplay: true,
    musicLoop: true,
  } as const;
  for (const scenes of [
    [scene, scene],
    [{ ...scene, id: "1" }],
    [{ ...scene, kind: "custom" as "free" }],
  ])
    expect(() =>
      encodeScenario({
        schemaVersion: 22,
        title: "x",
        chapters: chapter(scenes),
      }),
    ).toThrow();

  const cinematic = (shots: Shot[]): Scenario => ({
    schemaVersion: 22,
    title: "x",
    chapters: chapter([
      {
        ...scene,
        kind: "cinematic",
        shots,
        subtitles: [],
        autoplay: true,
        loop: true,
        relativeTiming: false,
      },
    ]),
  });
  const asset = crypto.randomUUID();
  const framing = { x: 50, y: 50, zoom: 100 };
  for (const shot of [
    { kind: "image", id: "1", asset },
    { kind: "image", id: crypto.randomUUID(), asset: "../x" },
    {
      kind: "image",
      id: crypto.randomUUID(),
      asset,
      camera: { from: framing, steps: [{ ...framing, zoom: 50, seconds: 5 }] },
    },
    {
      kind: "image",
      id: crypto.randomUUID(),
      asset,
      camera: { from: framing, steps: [] },
    },
    { kind: "image", id: crypto.randomUUID(), asset, seconds: 0 },
    { kind: "image", id: crypto.randomUUID(), asset, fadeIn: 10_001 },
  ].map((shot) => ({ ...shotDefaults, seconds: 5, ...shot })) as Shot[])
    expect(() => encodeScenario(cinematic([shot]))).toThrow();

  // Encodés sans validation, des effets hors bornes ou inconnus sont refusés
  // par le Worker.
  const image = (effects: unknown[]) =>
    ({
      ...shotDefaults,
      kind: "image",
      id: crypto.randomUUID(),
      asset,
      seconds: 1.35,
      effects,
    }) as Shot;
  for (const effects of [
    [
      {
        id: crypto.randomUUID(),
        kind: "shake",
        at: 0,
        intensity: 500,
        frequency: 1,
      },
    ],
    [
      {
        id: crypto.randomUUID(),
        kind: "tv",
        at: 0,
        intensity: 50,
        frequency: 99.5,
      },
    ],
    [
      {
        id: crypto.randomUUID(),
        kind: "tv",
        at: 0.351,
        duration: 1,
        intensity: 50,
        frequency: 1,
      },
    ],
    [{ id: "1", kind: "steps", at: 0, rate: 12 }],
    [
      {
        id: crypto.randomUUID(),
        kind: "flash",
        at: 0,
        duration: 1,
        color: "url(x)",
      },
    ],
    Array.from({ length: 9 }, () => ({
      id: crypto.randomUUID(),
      kind: "steps",
      at: 0,
      rate: 12,
    })),
  ])
    expect(
      (
        await call(
          "alice",
          "PUT",
          `/${id}`,
          scenarioCodec.encode(cinematic([image(effects)])),
        )
      ).status,
    ).toBe(400);
});

test("le catalogue de médias appartient au scénario et à son propriétaire", async () => {
  const id = await create("alice");
  const file = new Uint8Array([1, 2, 3]);
  const upload = (user: string, type = "image/png", folder = "Décors") =>
    call(user, "POST", `/${id}/assets`, file, {
      "Content-Type": type,
      "Content-Length": "3",
      "X-File-Name": encodeURIComponent("Néons.png"),
      "X-Folder": encodeURIComponent(folder),
    });
  expect((await upload("bob")).status).toBe(404);
  expect((await upload("alice", "image/svg+xml")).status).toBe(415);
  // Pas de média hors dossier, ni de dossier sur plusieurs segments.
  for (const folder of ["", " ", "a/b", "..", "a\\b"])
    expect((await upload("alice", "image/png", folder)).status).toBe(400);

  const response = await upload("alice");
  expect(response.status).toBe(201);
  const { id: asset } = (await response.json()) as { id: string };
  expect(await (await call("alice", "GET", `/${id}/assets`)).json()).toEqual([
    {
      id: asset,
      name: "Néons.png",
      type: "image/png",
      size: 3,
      folder: "Décors",
      tags: [],
      favorite: false,
      notes: "",
      sound: false,
    },
  ]);
  // Dans R2 : famille du type, puis dossier.
  expect([...objects.keys()]).toContain(
    `scenarios/${id}/image/Décors/${asset}`,
  );
  expect((await call("bob", "GET", `/${id}/assets`)).status).toBe(404);
  expect((await call("bob", "GET", `/${id}/assets/${asset}`)).status).toBe(404);
  const read = await call("alice", "GET", `/${id}/assets/${asset}`);
  expect(read.headers.get("Content-Type")).toBe("image/png");
  expect(new Uint8Array(await read.arrayBuffer())).toEqual(file);

  // Une scène n’utilise que les médias du catalogue, avec le bon type.
  const scenario = (shots: Shot[], playlist: string[] = []): Scenario => ({
    schemaVersion: 22,
    title: "x",
    chapters: chapter([
      {
        kind: "cinematic",
        id: crypto.randomUUID(),
        title: "",
        notes: "",
        shots,
        playlist,
        musicAutoplay: true,
        musicLoop: true,
        subtitles: [],
        autoplay: false,
        loop: false,
        relativeTiming: false,
      },
    ]),
  });
  const image: Shot = {
    kind: "image",
    id: crypto.randomUUID(),
    asset,
    seconds: 5,
    ...shotDefaults,
  };
  const put = (value: Scenario) =>
    call("alice", "PUT", `/${id}`, encodeScenario(value));
  for (const invalid of [
    scenario([{ ...image, asset: crypto.randomUUID() }]),
    scenario([
      {
        ...shotDefaults,
        kind: "video",
        id: image.id,
        asset,
        sound: true,
        seconds: 5,
      },
    ]),
    scenario([], [asset]),
    { ...scenario([]), banner: crypto.randomUUID() },
  ])
    expect((await put(invalid)).status).toBe(400);
  // Effets empilés et durées au millième.
  expect(
    (
      await put(
        scenario([
          {
            ...image,
            seconds: 2.345,
            fadeIn: 1350,
            effects: [
              {
                id: crypto.randomUUID(),
                kind: "shake",
                at: 0.001,
                intensity: 30,
                frequency: 1.5,
              },
              {
                id: crypto.randomUUID(),
                kind: "flash",
                at: 0.125,
                duration: 0.4,
                color: "#ff2a2a",
              },
            ],
          },
        ]),
      )
    ).status,
  ).toBe(204);
  const free = {
    kind: "free" as const,
    id: crypto.randomUUID(),
    title: "Quai",
    notes: "",
    playlist: [] as string[],
    musicAutoplay: true,
    musicLoop: true,
  };
  const withScene = (scene: Scene): Scenario => ({
    ...scenario([]),
    chapters: chapter([scene]),
  });
  expect(
    (await put(withScene({ ...free, cover: crypto.randomUUID() }))).status,
  ).toBe(400);
  expect((await put(withScene({ ...free, playlist: [asset] }))).status).toBe(
    400,
  );
  expect((await put(withScene({ ...free, ambience: asset }))).status).toBe(400);
  expect(
    (await put(withScene({ ...free, ambience: crypto.randomUUID() }))).status,
  ).toBe(400);
  const audio = (await (await upload("alice", "audio/mpeg")).json()) as {
    id: string;
  };
  expect((await put(withScene({ ...free, ambience: audio.id }))).status).toBe(
    204,
  );
  // Déplacer un son : son objet R2 change de dossier.
  const move = (user: string, folder: unknown) =>
    call(
      user,
      "PATCH",
      `/${id}/assets/${audio.id}`,
      new TextEncoder().encode(JSON.stringify({ folder })),
    );
  const folderOf = async () =>
    (
      (await (await call("alice", "GET", `/${id}/assets`)).json()) as {
        id: string;
        folder: string | null;
      }[]
    ).find((media) => media.id === audio.id)?.folder;
  expect((await move("bob", "Combat")).status).toBe(404);
  for (const invalid of [3, null, "", "a/b"])
    expect((await move("alice", invalid)).status).toBe(400);
  expect((await move("alice", " Combat ")).status).toBe(204);
  expect(await folderOf()).toBe("Combat");
  expect([...objects.keys()].filter((key) => key.includes(audio.id))).toEqual([
    `scenarios/${id}/audio/Combat/${audio.id}`,
  ]);
  const moved = await call("alice", "GET", `/${id}/assets/${audio.id}`);
  expect(new Uint8Array(await moved.arrayBuffer())).toEqual(file);

  // Fiche du média : nom, étiquettes, notes, favori ; un son n’est que de l’audio.
  const patch = (asset: string, body: unknown) =>
    call(
      "alice",
      "PATCH",
      `/${id}/assets/${asset}`,
      new TextEncoder().encode(JSON.stringify(body)),
    );
  const entry = async (asset: string) =>
    (
      (await (await call("alice", "GET", `/${id}/assets`)).json()) as {
        id: string;
      }[]
    ).find((media) => media.id === asset) as object | undefined;
  for (const invalid of [
    {},
    { color: "red" },
    { name: " " },
    { tags: "Bar" },
    { tags: ["x".repeat(33)] },
    { tags: Array.from({ length: 21 }, (_, i) => `t${i}`) },
    { notes: "x".repeat(2001) },
    { favorite: 1 },
  ])
    expect((await patch(audio.id, invalid)).status).toBe(400);
  expect((await patch(asset, { sound: true })).status).toBe(400);
  expect(
    (
      await patch(audio.id, {
        name: " Pluie.mp3 ",
        tags: [" Bar ", "bar", "Paris  nuit"],
        notes: " Pour le club. ",
        favorite: true,
        sound: true,
      })
    ).status,
  ).toBe(204);
  expect(await entry(audio.id)).toEqual({
    id: audio.id,
    name: "Pluie.mp3",
    type: "audio/mpeg",
    size: 3,
    folder: "Combat",
    tags: ["Bar", "Paris nuit"],
    favorite: true,
    notes: "Pour le club.",
    sound: true,
  });
  const sound = (await (
    await call("alice", "POST", `/${id}/assets`, file, {
      "Content-Type": "audio/ogg",
      "Content-Length": "3",
      "X-Folder": "Ambiances",
      "X-Sound": "1",
    })
  ).json()) as { sound: boolean };
  expect(sound.sound).toBe(true);
  expect(
    ((await (await upload("alice")).json()) as { sound: boolean }).sound,
  ).toBe(false);
  const removeAudio = () =>
    call("alice", "DELETE", `/${id}/assets/${audio.id}`);
  expect((await removeAudio()).status).toBe(409);
  expect((await put(withScene(free))).status).toBe(204);
  expect((await removeAudio()).status).toBe(204);
  expect((await put(withScene({ ...free, cover: asset }))).status).toBe(204);
  expect((await call("alice", "DELETE", `/${id}/assets/${asset}`)).status).toBe(
    409,
  );
  expect((await put(scenario([image]))).status).toBe(204);
  expect((await put({ ...scenario([]), banner: asset })).status).toBe(204);
  expect(await (await call("alice", "GET")).json()).toContainEqual(
    expect.objectContaining({ id, banner: asset }),
  );

  // Supprimer un média utilisé est refusé ; sinon, il quitte aussi R2.
  const remove = () => call("alice", "DELETE", `/${id}/assets/${asset}`);
  expect((await remove()).status).toBe(409);
  expect((await put(scenario([]))).status).toBe(204);
  expect((await call("bob", "DELETE", `/${id}/assets/${asset}`)).status).toBe(
    404,
  );
  expect((await remove()).status).toBe(204);
  expect(await entry(asset)).toBeUndefined();
  expect([...objects.keys()].some((key) => key.includes(asset))).toBe(false);

  await upload("alice");
  expect((await call("alice", "DELETE", `/${id}`)).status).toBe(204);
  expect([...objects.keys()].some((key) => key.includes(id))).toBe(false);
});

test("le rendu d’une carte n’appelle OpenAI que pour le propriétaire et rejoint ses médias", async () => {
  const id = await create("alice");
  // En-tête PNG : signature, puis largeur et hauteur dans IHDR.
  const png = new Uint8Array(24);
  png.set([137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82]);
  new DataView(png.buffer).setUint32(16, 1536);
  new DataView(png.buffer).setUint32(20, 1104);
  const sent: FormData[] = [];
  const urls: string[] = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    urls.push(url);
    sent.push(init.body as FormData);
    return Response.json({ data: [{ b64_json: btoa("rendu") }] });
  }) as unknown as typeof fetch;
  const media = async (type: string, body: string) => {
    const bytes = new TextEncoder().encode(body);
    const response = await call("alice", "POST", `/${id}/assets`, bytes, {
      "Content-Type": type,
      "Content-Length": String(bytes.length),
      "X-Folder": "Lieux",
    });
    return ((await response.json()) as { id: string }).id;
  };
  const [place, turret, song] = [
    await media("image/jpeg", "lieu"),
    await media("image/webp", "tourelle"),
    await media("audio/mpeg", "musique"),
  ];
  const render = (user: string, key?: string, references = [place, turret]) => {
    const form = new FormData();
    form.set("image", new Blob([png], { type: "image/png" }));
    form.set("labels", new Blob([png], { type: "image/png" }));
    for (const reference of references) form.append("reference", reference);
    form.set("prompt", "Repeindre le schéma");
    form.set("name", "Rendu Hall.webp");
    return scenarioApi(
      new Request(`http://localhost:3000/api/scenarios/${id}/render`, {
        method: "POST",
        body: form,
      }),
      db,
      bucket,
      user,
      key,
    );
  };
  try {
    expect((await render("bob", "clé")).status).toBe(404);
    expect((await render("alice")).status).toBe(503);
    // Une référence vient du catalogue de ce scénario, en image acceptée.
    expect((await render("alice", "clé", [song])).status).toBe(400);
    expect((await render("alice", "clé", [crypto.randomUUID()])).status).toBe(
      400,
    );
    expect(sent).toEqual([]);

    const response = await render("alice", "clé");
    expect(response.status).toBe(201);
    const media = (await response.json()) as { id: string };
    expect(media).toMatchObject({
      name: "Rendu Hall.webp",
      type: "image/webp",
      size: 5,
      folder: "Cartes de combat",
    });
    expect(sent[0]!.get("size")).toBe("1536x1104");
    // Schéma, copie annotée, puis les références dans l’ordre du prompt.
    const images = sent[0]!.getAll("image[]") as File[];
    expect(images.map(({ type }) => type)).toEqual([
      "image/png",
      "image/png",
      "image/jpeg",
      "image/webp",
    ]);
    expect(await images[3]!.text()).toBe("tourelle");
    const read = await call("alice", "GET", `/${id}/assets/${media.id}`);
    expect(await read.text()).toBe("rendu");

    // Planche d’un objet : sans schéma ni référence, une génération en PNG.
    const form = new FormData();
    form.set("kind", "sprite");
    form.set("prompt", "Quatre vues d’une chaise");
    form.set("name", "Chaise.png");
    const sprite = await scenarioApi(
      new Request(`http://localhost:3000/api/scenarios/${id}/render`, {
        method: "POST",
        body: form,
      }),
      db,
      bucket,
      "alice",
      "clé",
    );
    expect(sprite.status).toBe(201);
    expect(await sprite.json()).toMatchObject({ type: "image/png" });
    expect(urls.at(-1)).toEndWith("/images/generations");
    expect(JSON.parse(sent.at(-1) as unknown as string)).toMatchObject({
      size: "1024x1024",
      output_format: "png",
    });
  } finally {
    globalThis.fetch = realFetch;
  }
});
