import { Database, type SQLQueryBindings } from "bun:sqlite";
import { expect, test } from "bun:test";
import {
  decodeScenario,
  encodeScenario,
  type Scenario,
  type Shot,
} from "../../../packages/game/src/scenario";
import { scenarioApi } from "./scenarios";

const sqlite = new Database(":memory:");
for (const file of [
  "0001_better_auth.sql",
  "0002_username.sql",
  "0003_scenario.sql",
  "0004_asset.sql",
  "0005_scenario_banner.sql",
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
    schemaVersion: 5,
    title: "Le casse",
    scenes: [
      {
        kind: "combat",
        id: crypto.randomUUID(),
        title: "Le quai",
        notes: "Deux gardes.",
        playlist: [],
      },
      {
        kind: "map",
        id: crypto.randomUUID(),
        title: "Le port",
        notes: "",
        playlist: [],
      },
    ],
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
  const valid = encodeScenario({ schemaVersion: 5, title: "x", scenes: [] });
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
  } as const;
  for (const scenes of [
    [scene, scene],
    [{ ...scene, id: "1" }],
    [{ ...scene, kind: "custom" as "free" }],
  ])
    expect(() =>
      encodeScenario({ schemaVersion: 5, title: "x", scenes }),
    ).toThrow();

  const cinematic = (shots: Shot[]): Scenario => ({
    schemaVersion: 5,
    title: "x",
    scenes: [{ ...scene, kind: "cinematic", shots }],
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
      camera: { from: framing, to: { ...framing, zoom: 50 }, seconds: 5 },
    },
  ] as Shot[])
    expect(() => encodeScenario(cinematic([shot]))).toThrow();
});

test("le catalogue de médias appartient au scénario et à son propriétaire", async () => {
  const id = await create("alice");
  const file = new Uint8Array([1, 2, 3]);
  const upload = (user: string, type = "image/png") =>
    call(user, "POST", `/${id}/assets`, file, {
      "Content-Type": type,
      "Content-Length": "3",
      "X-File-Name": encodeURIComponent("Néons.png"),
    });
  expect((await upload("bob")).status).toBe(404);
  expect((await upload("alice", "image/svg+xml")).status).toBe(415);

  const response = await upload("alice");
  expect(response.status).toBe(201);
  const { id: asset } = (await response.json()) as { id: string };
  expect(await (await call("alice", "GET", `/${id}/assets`)).json()).toEqual([
    { id: asset, name: "Néons.png", type: "image/png", size: 3 },
  ]);
  expect((await call("bob", "GET", `/${id}/assets`)).status).toBe(404);
  expect((await call("bob", "GET", `/${id}/assets/${asset}`)).status).toBe(404);
  const read = await call("alice", "GET", `/${id}/assets/${asset}`);
  expect(read.headers.get("Content-Type")).toBe("image/png");
  expect(new Uint8Array(await read.arrayBuffer())).toEqual(file);

  // Une scène n’utilise que les médias du catalogue, avec le bon type.
  const scenario = (shots: Shot[], playlist: string[] = []): Scenario => ({
    schemaVersion: 5,
    title: "x",
    scenes: [
      {
        kind: "cinematic",
        id: crypto.randomUUID(),
        title: "",
        notes: "",
        shots,
        playlist,
      },
    ],
  });
  const image: Shot = { kind: "image", id: crypto.randomUUID(), asset };
  const put = (value: Scenario) =>
    call("alice", "PUT", `/${id}`, encodeScenario(value));
  for (const invalid of [
    scenario([{ ...image, asset: crypto.randomUUID() }]),
    scenario([{ kind: "video", id: image.id, asset, sound: true }]),
    scenario([], [asset]),
    { ...scenario([]), banner: crypto.randomUUID() },
  ])
    expect((await put(invalid)).status).toBe(400);
  const free = {
    kind: "free" as const,
    id: crypto.randomUUID(),
    title: "Quai",
    notes: "",
    playlist: [] as string[],
  };
  const withScene = (scene: Scenario["scenes"][number]): Scenario => ({
    ...scenario([]),
    scenes: [scene],
  });
  expect(
    (await put(withScene({ ...free, cover: crypto.randomUUID() }))).status,
  ).toBe(400);
  expect((await put(withScene({ ...free, playlist: [asset] }))).status).toBe(
    400,
  );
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
  expect(await (await call("alice", "GET", `/${id}/assets`)).json()).toEqual(
    [],
  );
  expect([...objects.keys()].some((key) => key.includes(asset))).toBe(false);

  await upload("alice");
  expect((await call("alice", "DELETE", `/${id}`)).status).toBe(204);
  expect([...objects.keys()].some((key) => key.includes(id))).toBe(false);
});
