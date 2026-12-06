import { array, createCodec, optional, union } from "@gin-quin/codec";
import { expect, test } from "bun:test";
import {
  decodeScenario,
  encodeScenario,
  mediaUses,
  sceneKinds,
  type Scenario,
} from "./scenario";

// Schéma v1 publié, réduit au type de scène testé.
test("un scénario v1 se charge en v5", () => {
  const v1 = createCodec(
    union({
      tagName: "schemaVersion",
      tagType: "uint",
      variants: {
        1: {
          title: "string",
          scenes: array(
            union({
              tagName: "kind",
              tagType: "string",
              variants: {
                cinematic: { id: "string", title: "string", notes: "string" },
              },
            }),
          ),
        },
      },
    }),
  );
  const id = crypto.randomUUID();
  const bytes = v1.encode({
    schemaVersion: 1,
    title: "Ancien",
    scenes: [{ kind: "cinematic", id, title: "Intro", notes: "" }],
  });
  expect(decodeScenario(bytes)).toEqual({
    schemaVersion: 5,
    title: "Ancien",
    scenes: [
      {
        kind: "cinematic",
        id,
        title: "Intro",
        notes: "",
        shots: [],
        playlist: [],
      },
    ],
  });
});

test("les scénarios v2 et v3 gardent leurs plans, bannière et musique, en playlist", () => {
  const scenes = array(
    union({
      tagName: "kind",
      tagType: "string",
      variants: {
        cinematic: {
          id: "string",
          title: "string",
          notes: "string",
          shots: array(
            union({
              tagName: "kind",
              tagType: "string",
              variants: {
                video: { id: "string", asset: "string", sound: "boolean" },
              },
            }),
          ),
          music: optional("string"),
        },
      },
    }),
  );
  const legacy = createCodec(
    union({
      tagName: "schemaVersion",
      tagType: "uint",
      variants: {
        2: { title: "string", scenes },
        3: { title: "string", banner: optional("string"), scenes },
      },
    }),
  );
  const shot = {
    kind: "video" as const,
    id: crypto.randomUUID(),
    asset: crypto.randomUUID(),
    sound: true,
  };
  const scene = {
    kind: "cinematic" as const,
    id: crypto.randomUUID(),
    title: "La gare",
    notes: "Pluie",
    shots: [shot],
    music: crypto.randomUUID(),
  };
  const base = { title: "Le voyage", scenes: [scene] };
  for (const old of [
    { ...base, schemaVersion: 2 as const },
    { ...base, schemaVersion: 3 as const, banner: crypto.randomUUID() },
  ]) {
    const current = decodeScenario(legacy.encode(old));
    const { music, ...rest } = scene;
    expect(current).toEqual({
      ...old,
      schemaVersion: 5,
      scenes: [{ ...rest, playlist: [music] }],
    });
    expect(decodeScenario(encodeScenario(current))).toEqual(current);
  }
});

test("chaque type de scène conserve et référence sa couverture et sa playlist", () => {
  const scenario = {
    schemaVersion: 5,
    title: "Lieux",
    scenes: sceneKinds.map((kind) => {
      const fields = {
        id: crypto.randomUUID(),
        title: kind,
        notes: "",
        cover: crypto.randomUUID(),
        playlist: [crypto.randomUUID(), crypto.randomUUID()],
      };
      return kind === "cinematic"
        ? { ...fields, kind, shots: [] }
        : { ...fields, kind };
    }),
  } satisfies Scenario;
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
  expect(mediaUses(scenario)).toEqual(
    scenario.scenes.flatMap((scene) => [
      { asset: scene.cover, kind: "image" },
      ...scene.playlist.map((asset) => ({ asset, kind: "audio" as const })),
    ]),
  );
  const first = scenario.scenes[0]!;
  expect(() =>
    encodeScenario({
      ...scenario,
      scenes: [{ ...first, playlist: [first.cover, first.cover] }],
    }),
  ).toThrow("musique en double");
});
