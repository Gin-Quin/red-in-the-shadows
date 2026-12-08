import { array, createCodec, object, optional, union } from "@gin-quin/codec";
import { expect, test } from "bun:test";
import {
  decodeScenario,
  shotDefaults,
  encodeScenario,
  imageSeconds,
  mediaUses,
  sceneKinds,
  type MapLevel,
  type Scenario,
} from "./scenario";

// Schéma v1 publié, réduit au type de scène testé.
// Avant la v12, la playlist démarre seule et boucle.
const musicDefaults = { musicAutoplay: true, musicLoop: true };

test("un scénario v1 se charge en v12", () => {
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
    schemaVersion: 12,
    title: "Ancien",
    scenes: [
      {
        kind: "cinematic",
        id,
        title: "Intro",
        notes: "",
        shots: [],
        playlist: [],
        ...musicDefaults,
        autoplay: false,
        loop: false,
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
      schemaVersion: 12,
      scenes: [
        {
          ...rest,
          shots: [{ ...shot, ...shotDefaults }],
          playlist: [music],
          ...musicDefaults,
          autoplay: false,
          loop: false,
        },
      ],
    });
    expect(decodeScenario(encodeScenario(current))).toEqual(current);
  }
});

test("chaque type de scène conserve et référence sa couverture et sa playlist", () => {
  const scenario = {
    schemaVersion: 12,
    title: "Lieux",
    scenes: sceneKinds.map((kind) => {
      const fields = {
        id: crypto.randomUUID(),
        title: kind,
        notes: "",
        cover: crypto.randomUUID(),
        ambience: crypto.randomUUID(),
        playlist: [crypto.randomUUID(), crypto.randomUUID()],
        musicAutoplay: false,
        musicLoop: true,
      };
      if (kind === "cinematic")
        return { ...fields, kind, shots: [], autoplay: false, loop: false };
      if (kind === "combat") return { ...fields, kind, levels: [] };
      return { ...fields, kind };
    }),
  } satisfies Scenario;
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
  expect(mediaUses(scenario)).toEqual(
    scenario.scenes.flatMap((scene) => [
      { asset: scene.cover, kind: "image" },
      { asset: scene.ambience, kind: "audio" },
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

const level = (overrides: Partial<MapLevel> = {}): MapLevel => ({
  id: crypto.randomUUID(),
  name: "Rez-de-chaussée",
  description: "Hall d’une tour corporatiste",
  columns: 2,
  rows: 1,
  elements: [{ id: 3, name: "Grosse caisse" }],
  cells: [
    { height: 0, walkable: true, element: 0 },
    { height: 1, walkable: false, element: 3 },
  ],
  tokens: [],
  ...overrides,
});
const combat = (levels: MapLevel[]): Scenario => ({
  schemaVersion: 12,
  title: "La tour",
  scenes: [
    {
      kind: "combat",
      id: crypto.randomUUID(),
      title: "Assaut",
      notes: "",
      playlist: [],
      musicAutoplay: true,
      musicLoop: false,
      levels,
    },
  ],
});

test("un combat v5 se charge sans niveau", () => {
  const v5 = createCodec(
    union({
      tagName: "schemaVersion",
      tagType: "uint",
      variants: {
        5: {
          title: "string",
          banner: optional("string"),
          scenes: array(
            union({
              tagName: "kind",
              tagType: "string",
              variants: {
                combat: {
                  id: "string",
                  title: "string",
                  notes: "string",
                  cover: optional("string"),
                  playlist: array("string"),
                },
              },
            }),
          ),
        },
      },
    }),
  );
  const scene = {
    kind: "combat" as const,
    id: crypto.randomUUID(),
    title: "Quai",
    notes: "",
    playlist: [crypto.randomUUID()],
  };
  expect(
    decodeScenario(
      v5.encode({ schemaVersion: 5, title: "x", scenes: [scene] }),
    ),
  ).toEqual({
    schemaVersion: 12,
    title: "x",
    scenes: [{ ...scene, ...musicDefaults, levels: [] }],
  });
});

test("les niveaux d’un combat gardent leurs cases et référencent leur rendu", () => {
  const render = crypto.randomUUID();
  const scenario = combat([level({ render }), level()]);
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
  expect(mediaUses(scenario)).toEqual([{ asset: render, kind: "image" }]);

  const cell = { height: 0, walkable: true, element: 0 };
  for (const [invalid, message] of [
    [{ columns: 3 }, "2 cases pour 3 × 1"],
    [{ columns: 0, cells: [] }, "Colonnes"],
    [{ cells: [cell, { ...cell, height: 3 }] }, "Hauteur"],
    [{ cells: [cell, { ...cell, element: 4 }] }, "élément 4 inconnu"],
    [{ elements: [{ id: 13, name: "Cuve" }] }, "Élément"],
    [
      {
        elements: [
          { id: 3, name: "Caisse" },
          { id: 3, name: "Cuve" },
        ],
      },
      "en double",
    ],
    [{ render: "../x" }, "Rendu"],
  ] satisfies [Partial<MapLevel>, string][])
    expect(() => encodeScenario(combat([level(invalid)]))).toThrow(message);
  const twin = level();
  expect(() => encodeScenario(combat([twin, twin]))).toThrow("répété");
});

test("un niveau garde ses départs de joueurs et ses créatures, une par case", () => {
  const start = { kind: "start" as const, id: crypto.randomUUID(), x: 0, y: 0 };
  const ganger = {
    kind: "creature" as const,
    id: crypto.randomUUID(),
    x: 1,
    y: 0,
    creature: "ganger",
    revision: 1,
  };
  const scenario = combat([level({ tokens: [start, ganger] })]);
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
  for (const [tokens, message] of [
    [[{ ...start, x: 2 }], "Jeton x"],
    [[start, { ...ganger, x: 0 }], "deux jetons"],
    [[{ ...ganger, creature: "Ganger !" }], "identifiant stable"],
    [[{ ...start, id: "1" }], "Jeton"],
  ] satisfies [MapLevel["tokens"], string][])
    expect(() => encodeScenario(combat([level({ tokens })]))).toThrow(message);
});

test("un combat v6 se charge avec des niveaux sans jeton", () => {
  const { tokens: _, ...v6Level } = level();
  const v6 = createCodec(
    union({
      tagName: "schemaVersion",
      tagType: "uint",
      variants: {
        6: {
          title: "string",
          banner: optional("string"),
          scenes: array(
            union({
              tagName: "kind",
              tagType: "string",
              variants: {
                combat: {
                  id: "string",
                  title: "string",
                  notes: "string",
                  cover: optional("string"),
                  playlist: array("string"),
                  levels: array(
                    object({
                      id: "string",
                      name: "string",
                      description: "string",
                      columns: "uint",
                      rows: "uint",
                      elements: array(object({ id: "uint", name: "string" })),
                      cells: array(
                        object({
                          height: "uint",
                          walkable: "boolean",
                          element: "uint",
                        }),
                      ),
                      render: optional("string"),
                    }),
                  ),
                },
              },
            }),
          ),
        },
      },
    }),
  );
  const scene = {
    kind: "combat" as const,
    id: crypto.randomUUID(),
    title: "Quai",
    notes: "",
    playlist: [],
    levels: [v6Level],
  };
  expect(
    decodeScenario(
      v6.encode({ schemaVersion: 6, title: "x", scenes: [scene] }),
    ),
  ).toEqual({
    schemaVersion: 12,
    title: "x",
    scenes: [
      { ...scene, ...musicDefaults, levels: [{ ...v6Level, tokens: [] }] },
    ],
  });
});

test("la migration v7 conserve les jetons et la playlist sans définir d’ambiance", () => {
  // BLOB de la version 7 avec un départ joueur et une piste.
  const scene = decodeScenario(
    Buffer.from(
      "BwRQb3J0AAEGY29tYmF0JDEwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMQRRdWFpAAABJDEwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMgEkMTAwMDAwMDAtMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAzAUEAAQEAAQABAAABBXN0YXJ0JDEwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwNAAA",
      "base64",
    ),
  ).scenes[0]!;
  expect(scene).toMatchObject({
    kind: "combat",
    playlist: ["10000000-0000-4000-8000-000000000002"],
    levels: [
      {
        tokens: [
          {
            kind: "start",
            id: "10000000-0000-4000-8000-000000000004",
            x: 0,
            y: 0,
          },
        ],
      },
    ],
  });
  expect(scene.ambience).toBeUndefined();
});

test("un plan v9 garde ses fondus et reçoit la vignette", () => {
  const v9 = createCodec(
    union({
      tagName: "schemaVersion",
      tagType: "uint",
      variants: {
        9: {
          title: "string",
          banner: optional("string"),
          scenes: array(
            union({
              tagName: "kind",
              tagType: "string",
              variants: {
                cinematic: {
                  id: "string",
                  title: "string",
                  notes: "string",
                  cover: optional("string"),
                  playlist: array("string"),
                  ambience: optional("string"),
                  shots: array(
                    union({
                      tagName: "kind",
                      tagType: "string",
                      variants: {
                        video: {
                          id: "string",
                          asset: "string",
                          sound: "boolean",
                          fadeIn: "uint",
                          fadeOut: "uint",
                          crossfade: "boolean",
                        },
                      },
                    }),
                  ),
                },
              },
            }),
          ),
        },
      },
    }),
  );
  const shot = {
    kind: "video" as const,
    id: crypto.randomUUID(),
    asset: crypto.randomUUID(),
    sound: false,
    fadeIn: 0,
    fadeOut: 2500,
    crossfade: true,
  };
  const scene = {
    kind: "cinematic" as const,
    id: crypto.randomUUID(),
    title: "Néons",
    notes: "",
    playlist: [],
    shots: [shot],
  };
  expect(
    decodeScenario(
      v9.encode({ schemaVersion: 9, title: "x", scenes: [scene] }),
    ),
  ).toEqual({
    schemaVersion: 12,
    title: "x",
    scenes: [
      {
        ...scene,
        ...musicDefaults,
        shots: [{ ...shot, vignette: true }],
        autoplay: false,
        loop: false,
      },
    ],
  });
});

test("une caméra v10 devient une étape ; l’image reçoit sa durée", () => {
  const framing = object({ x: "uint", y: "uint", zoom: "uint" });
  const v10 = createCodec(
    union({
      tagName: "schemaVersion",
      tagType: "uint",
      variants: {
        10: {
          title: "string",
          banner: optional("string"),
          scenes: array(
            union({
              tagName: "kind",
              tagType: "string",
              variants: {
                cinematic: {
                  id: "string",
                  title: "string",
                  notes: "string",
                  cover: optional("string"),
                  playlist: array("string"),
                  ambience: optional("string"),
                  shots: array(
                    union({
                      tagName: "kind",
                      tagType: "string",
                      variants: {
                        image: {
                          id: "string",
                          asset: "string",
                          camera: optional(
                            object({
                              from: framing,
                              to: framing,
                              seconds: "uint",
                            }),
                          ),
                          fadeIn: "uint",
                          fadeOut: "uint",
                          crossfade: "boolean",
                          vignette: "boolean",
                        },
                      },
                    }),
                  ),
                },
              },
            }),
          ),
        },
      },
    }),
  );
  const from = { x: 10, y: 20, zoom: 100 };
  const to = { x: 80, y: 60, zoom: 250 };
  const shot = {
    kind: "image" as const,
    id: crypto.randomUUID(),
    asset: crypto.randomUUID(),
    fadeIn: 500,
    fadeOut: 0,
    crossfade: false,
    vignette: false,
  };
  const scene = {
    kind: "cinematic" as const,
    id: crypto.randomUUID(),
    title: "Berlin",
    notes: "",
    playlist: [],
    shots: [{ ...shot, camera: { from, to, seconds: 8 } }],
  };
  const current = decodeScenario(
    v10.encode({ schemaVersion: 10, title: "x", scenes: [scene] }),
  );
  expect(current).toEqual({
    schemaVersion: 12,
    title: "x",
    scenes: [
      {
        ...scene,
        ...musicDefaults,
        autoplay: false,
        loop: false,
        shots: [
          {
            ...shot,
            seconds: imageSeconds,
            camera: { from, steps: [{ ...to, seconds: 8 }] },
          },
        ],
      },
    ],
  });
  expect(decodeScenario(encodeScenario(current))).toEqual(current);
});
