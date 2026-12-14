import { array, createCodec, object, optional, union } from "@gin-quin/codec";
import { expect, test } from "bun:test";
import {
  decodeScenario,
  shotDefaults,
  setShotSeconds,
  encodeScenario,
  maxShotEffects,
  maxSpeaker,
  maxSubtitles,
  mediaUses,
  scenarioCodec,
  sceneKinds,
  shotSeconds,
  shotStarts,
  type MapLevel,
  type Scenario,
  type Scene,
  type Shot,
  type ShotEffect,
  type Subtitle,
} from "./scenario";

/** Un chapitre sans titre, identifié comme après migration par sa première scène. */
const chapter = <S extends Scene>(scenes: S[]) => [
  { id: scenes[0]?.id ?? crypto.randomUUID(), title: "", scenes },
];

// Schéma v1 publié, réduit au type de scène testé.
// Avant la v12, la playlist démarre seule et boucle.
const musicDefaults = { musicAutoplay: true, musicLoop: true };
// Avant la v21, une cinématique n’a ni sous-titres propres ni débuts relatifs.
const timingDefaults = { subtitles: [], relativeTiming: false };

test("un scénario v1 se charge en version courante", () => {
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
    schemaVersion: 22,
    title: "Ancien",
    chapters: chapter([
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
        ...timingDefaults,
      },
    ]),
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
    const { scenes, ...scenario } = old;
    expect(current).toEqual({
      ...scenario,
      schemaVersion: 22,
      chapters: chapter([
        {
          ...rest,
          shots: [{ ...shot, ...shotDefaults, seconds: shotSeconds }],
          playlist: [music],
          ...musicDefaults,
          autoplay: false,
          loop: false,
          ...timingDefaults,
        },
      ]),
    });
    expect(decodeScenario(encodeScenario(current))).toEqual(current);
  }
});

test("chaque type de scène conserve et référence sa couverture et sa playlist", () => {
  const scenario = {
    schemaVersion: 22,
    title: "Lieux",
    chapters: chapter(
      sceneKinds.map((kind) => {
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
          return {
            ...fields,
            kind,
            shots: [],
            autoplay: false,
            loop: false,
            ...timingDefaults,
          };
        if (kind === "combat") return { ...fields, kind, levels: [] };
        return { ...fields, kind };
      }),
    ),
  } satisfies Scenario;
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
  expect(mediaUses(scenario)).toEqual(
    scenario.chapters[0]!.scenes.flatMap((scene) => [
      { asset: scene.cover, kind: "image" },
      { asset: scene.ambience, kind: "audio" },
      ...scene.playlist.map((asset) => ({ asset, kind: "audio" as const })),
    ]),
  );
  const first = scenario.chapters[0]!.scenes[0]!;
  expect(() =>
    encodeScenario({
      ...scenario,
      chapters: chapter([{ ...first, playlist: [first.cover, first.cover] }]),
    }),
  ).toThrow("musique en double");
});

const level = (overrides: Partial<MapLevel> = {}): MapLevel => ({
  id: crypto.randomUUID(),
  name: "Rez-de-chaussée",
  description: "Hall d’une tour corporatiste",
  references: [],
  columns: 2,
  rows: 1,
  elements: [{ id: 3, name: "Grosse caisse", kind: "object" }],
  cells: [
    { height: 0, walkable: true, element: 0 },
    { height: 1, walkable: false, element: 3 },
  ],
  tokens: [],
  doors: [],
  props: [],
  pieces: [],
  ...overrides,
});
const combat = (levels: MapLevel[]): Scenario => ({
  schemaVersion: 22,
  title: "La tour",
  chapters: chapter([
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
  ]),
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
    schemaVersion: 22,
    title: "x",
    chapters: chapter([{ ...scene, ...musicDefaults, levels: [] }]),
  });
});

test("les références d’un niveau et de ses éléments sont des images du scénario", () => {
  const [place, turret] = [crypto.randomUUID(), crypto.randomUUID()];
  const scenario = combat([
    level({
      references: [place],
      elements: [
        { id: 3, name: "Tourelle auto", kind: "object", reference: turret },
      ],
    }),
  ]);
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
  expect(mediaUses(scenario)).toEqual([
    { asset: place, kind: "image" },
    { asset: turret, kind: "image" },
  ]);
  for (const references of [
    [place, place],
    [place, turret, crypto.randomUUID()],
    ["pas-un-uuid"],
  ])
    expect(() => encodeScenario(combat([level({ references })]))).toThrow();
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
    [{ elements: [{ id: 13, name: "Cuve", kind: "object" }] }, "Élément"],
    [
      {
        elements: [
          { id: 3, name: "Caisse", kind: "object" },
          { id: 3, name: "Cuve", kind: "object" },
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

test("un niveau garde ses portes, ses objets et la couleur de ses éléments", () => {
  const door = {
    sheet: "doors-1",
    item: "door-service",
    x: 0,
    y: 0,
    open: true,
  };
  const crate = { sheet: "common", item: "cargo-crate", x: 1, y: 0 };
  const scenario = combat([
    level({
      elements: [{ id: 3, name: "Caisse", kind: "object", color: "#d9822b" }],
      doors: [door],
      props: [crate],
    }),
  ]);
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
  for (const [invalid, message] of [
    [{ doors: [door, { ...door, item: "door-vault" }] }, "deux portes"],
    [{ doors: [{ ...door, x: 2 }] }, "Décor x"],
    [{ props: [{ ...crate, item: "../x" }] }, "sprite invalide"],
    [
      { elements: [{ id: 3, name: "Caisse", kind: "object", color: "red" }] },
      "couleur invalide",
    ],
  ] satisfies [Partial<MapLevel>, string][])
    expect(() => encodeScenario(combat([level(invalid)]))).toThrow(message);
});

test("un niveau garde ses sprites générés, posés et tournés dans la carte", () => {
  const sprite = crypto.randomUUID();
  const sofa = {
    id: 4,
    name: "Canapé",
    kind: "sprite" as const,
    size: { columns: 2, rows: 1 },
    sprite,
  };
  const elements = [{ id: 3, name: "Caisse", kind: "object" as const }, sofa];
  const piece = { element: 4, x: 0, y: 0, facing: "down" as const };
  const scenario = combat([level({ elements, pieces: [piece] })]);
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
  expect(mediaUses(scenario)).toContainEqual({ asset: sprite, kind: "image" });
  for (const [invalid, message] of [
    // Tourné, le canapé fait 1 × 2 : il sort d’une carte d’une rangée.
    [{ elements, pieces: [{ ...piece, facing: "right" }] }, "Sprite y"],
    [{ elements, pieces: [{ ...piece, element: 3 }] }, "sprite 3 inconnu"],
    [
      { elements, pieces: [{ ...piece, facing: "north" as "up" }] },
      "orientation",
    ],
    [
      { elements: [{ ...sofa, size: { columns: 4, rows: 1 } }] },
      "Colonnes du sprite",
    ],
  ] satisfies [Partial<MapLevel>, string][])
    expect(() => encodeScenario(combat([level(invalid)]))).toThrow(message);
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
    schemaVersion: 22,
    title: "x",
    chapters: chapter([
      {
        ...scene,
        ...musicDefaults,
        levels: [{ ...v6Level, tokens: [], references: [] }],
      },
    ]),
  });
});

test("la migration v7 conserve les jetons et la playlist sans définir d’ambiance", () => {
  // BLOB de la version 7 avec un départ joueur et une piste.
  const scene = decodeScenario(
    Buffer.from(
      "BwRQb3J0AAEGY29tYmF0JDEwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMQRRdWFpAAABJDEwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwMgEkMTAwMDAwMDAtMDAwMC00MDAwLTgwMDAtMDAwMDAwMDAwMDAzAUEAAQEAAQABAAABBXN0YXJ0JDEwMDAwMDAwLTAwMDAtNDAwMC04MDAwLTAwMDAwMDAwMDAwNAAA",
      "base64",
    ),
  ).chapters[0]!.scenes[0]!;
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
    schemaVersion: 22,
    title: "x",
    chapters: chapter([
      {
        ...scene,
        ...musicDefaults,
        shots: [{ ...shot, vignette: true, seconds: shotSeconds }],
        autoplay: false,
        loop: false,
        ...timingDefaults,
      },
    ]),
  });
});

test("une caméra v10 devient une étape ; l’image dure le temps de sa caméra", () => {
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
    schemaVersion: 22,
    title: "x",
    chapters: chapter([
      {
        ...scene,
        ...musicDefaults,
        autoplay: false,
        loop: false,
        ...timingDefaults,
        shots: [
          {
            ...shot,
            seconds: 8,
            camera: { from, steps: [{ ...to, seconds: 8 }] },
          },
        ],
      },
    ]),
  });
  expect(decodeScenario(encodeScenario(current))).toEqual(current);
});

test("un scénario garde son résumé", () => {
  const scenario: Scenario = {
    schemaVersion: 22,
    title: "x",
    summary: "Les runners infiltrent la clinique.",
    chapters: [],
  };
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
});

test("les chapitres refusent un ID répété ou une scène dans deux chapitres", () => {
  const scene: Scene = {
    kind: "free",
    id: crypto.randomUUID(),
    title: "",
    notes: "",
    playlist: [],
    ...musicDefaults,
  };
  const id = crypto.randomUUID();
  const scenario = (chapters: Scenario["chapters"]): Scenario => ({
    schemaVersion: 22,
    title: "x",
    chapters,
  });
  const valid = scenario([
    { id, title: "Arrivée", scenes: [scene] },
    { id: crypto.randomUUID(), title: "", scenes: [] },
  ]);
  expect(decodeScenario(encodeScenario(valid))).toEqual(valid);
  for (const chapters of [
    [{ id: "1", title: "", scenes: [] as Scene[] }],
    [
      { id, title: "", scenes: [] },
      { id, title: "", scenes: [] },
    ],
    [
      { id, title: "", scenes: [scene] },
      { id: crypto.randomUUID(), title: "", scenes: [scene] },
    ],
  ])
    expect(() => encodeScenario(scenario(chapters))).toThrow();
});

test("une scène libre garde son sous-titre, jamais vide", () => {
  const scenario = (text: string): Scenario => ({
    schemaVersion: 22,
    title: "x",
    chapters: chapter([
      {
        kind: "free",
        id: crypto.randomUUID(),
        title: "",
        notes: "",
        playlist: [],
        ...musicDefaults,
        caption: { text, players: false },
      },
    ]),
  });
  const valid = scenario("Néo-Tokyo, 2077.");
  expect(decodeScenario(encodeScenario(valid))).toEqual(valid);
  expect(() => encodeScenario(scenario(""))).toThrow();
});

/** Cinématique en version courante. */
const cinematic = (shots: Shot[], subtitles: Subtitle[] = []): Scenario => ({
  schemaVersion: 22,
  title: "x",
  chapters: chapter([
    {
      kind: "cinematic",
      id: crypto.randomUUID(),
      title: "",
      notes: "",
      playlist: [],
      ...musicDefaults,
      autoplay: true,
      loop: false,
      shots,
      subtitles,
      relativeTiming: false,
    },
  ]),
});
/** Scénario v19 à v21 d’une cinématique, réduit à ses plans. */
const legacyCinematic = (schemaVersion: 19 | 20 | 21, shots: object[]) => {
  const id = crypto.randomUUID();
  const scene = {
    kind: "cinematic" as const,
    id,
    title: "",
    notes: "",
    playlist: [],
    ...musicDefaults,
    autoplay: true,
    loop: false,
    ...(schemaVersion === 21 && timingDefaults),
  };
  const bytes = scenarioCodec.encode({
    schemaVersion,
    title: "x",
    chapters: [{ id, title: "", scenes: [{ ...scene, shots }] }],
  } as Parameters<typeof scenarioCodec.encode>[0]);
  return { bytes, scene };
};

test("avant la v21, un plan dure le temps de sa caméra, de son affichage, ou 5 s s’il est une vidéo", () => {
  const camera = {
    from: { x: 10, y: 20, zoom: 100 },
    steps: [
      { x: 80, y: 60, zoom: 250, seconds: 1 },
      { x: 50, y: 50, zoom: 150, seconds: 2 },
    ],
  };
  const id = () => crypto.randomUUID();
  const moving = {
    kind: "image" as const,
    id: id(),
    asset: id(),
    seconds: 7,
    ...shotDefaults,
    camera,
  };
  const still = {
    kind: "image" as const,
    id: id(),
    asset: id(),
    seconds: 2,
    ...shotDefaults,
  };
  const video = {
    kind: "video" as const,
    id: id(),
    asset: id(),
    sound: true,
    ...shotDefaults,
  };
  for (const version of [19, 20] as const) {
    const { bytes, scene } = legacyCinematic(version, [moving, still, video]);
    expect(decodeScenario(bytes)).toEqual({
      schemaVersion: 22,
      title: "x",
      chapters: chapter([
        {
          ...scene,
          ...timingDefaults,
          shots: [
            { ...moving, seconds: 3 },
            still,
            { ...video, seconds: shotSeconds },
          ],
        },
      ]),
    });
  }
});

test("le sous-titre d’un plan v20 devient un sous-titre de la cinématique, sur le temps du plan", () => {
  const shot = (seconds: number, caption?: object) => ({
    kind: "image",
    id: crypto.randomUUID(),
    asset: crypto.randomUUID(),
    seconds,
    ...shotDefaults,
    ...(caption && { caption }),
  });
  const shots = [
    shot(1.1, { text: "Paris, 2170.", players: true }),
    shot(2.2),
    shot(4, { text: "Elle ment.", players: false }),
  ];
  const { bytes } = legacyCinematic(20, shots);
  const [scene] = decodeScenario(bytes).chapters[0]!.scenes;
  if (scene?.kind !== "cinematic") throw new Error("cinématique attendue");
  expect(scene.shots.map((item) => "caption" in item)).toEqual([
    false,
    false,
    false,
  ]);
  expect(scene.subtitles).toEqual([
    {
      id: shots[0]!.id,
      start: 0,
      seconds: 1.1,
      text: "Paris, 2170.",
      players: true,
    },
    {
      id: shots[2]!.id,
      start: 3.3,
      seconds: 4,
      text: "Elle ment.",
      players: false,
    },
  ]);
});

test("chaque plan démarre à la fin du précédent, au millième près", () => {
  const shots = [0.1, 0.2, 1.35].map((seconds) => ({ seconds }) as Shot);
  expect(shotStarts(shots)).toEqual([0, 0.1, 0.3, 1.65]);
});

test("une cinématique garde ses sous-titres datés, avec ou sans personne qui parle", () => {
  const subtitle = (fields: Partial<Subtitle> = {}): Subtitle => ({
    id: crypto.randomUUID(),
    start: 1.25,
    seconds: 2.5,
    text: "Bienvenue à Paris.",
    players: true,
    ...fields,
  });
  const valid = cinematic(
    [],
    [
      subtitle({ start: 0, text: "", players: false }),
      subtitle({ speaker: "Maëlle" }),
    ],
  );
  expect(decodeScenario(encodeScenario(valid))).toEqual(valid);
  const twice = subtitle();
  for (const subtitles of [
    [subtitle({ start: -1 })],
    [subtitle({ seconds: 0 })],
    [subtitle({ speaker: "" })],
    [subtitle({ speaker: "x".repeat(maxSpeaker + 1) })],
    [subtitle({ text: "x".repeat(501) })],
    [subtitle({ id: "1" })],
    [twice, twice],
    Array.from({ length: maxSubtitles + 1 }, () => subtitle()),
  ])
    expect(() => encodeScenario(cinematic([], subtitles))).toThrow();
});

test("les plans gardent leurs effets empilés et leurs durées au millième", () => {
  const id = () => crypto.randomUUID();
  const effects: ShotEffect[] = [
    { id: id(), kind: "shake", at: 0, intensity: 40, frequency: 1.25 },
    {
      id: id(),
      kind: "tv",
      at: 0.123,
      duration: 0.987,
      intensity: 60,
      frequency: 2.5,
    },
    { id: id(), kind: "steps", at: 0.25, rate: 12 },
    {
      id: id(),
      kind: "punch",
      at: 0.35,
      duration: 1.25,
      every: 0.545,
      strength: 7,
    },
    { id: id(), kind: "flash", at: 0, duration: 0.6, color: "#ffc84a" },
    { id: id(), kind: "flare", at: 1.1, duration: 0.8, color: "#a45cff" },
    { id: id(), kind: "quake", at: 2.005, duration: 0.9, intensity: 80 },
    { id: id(), kind: "zap", at: 4.24, duration: 0.24 },
  ];
  const scenario = cinematic([
    {
      kind: "image",
      id: id(),
      asset: id(),
      seconds: 4.48,
      ...shotDefaults,
      fadeIn: 1350,
      fadeOut: 75,
      camera: {
        from: { x: 50, y: 50, zoom: 100 },
        steps: [
          { x: 40, y: 50, zoom: 150, seconds: 0.375 },
          { x: 60, y: 40, zoom: 200, seconds: 2.125 },
        ],
      },
      effects,
    },
    {
      kind: "video",
      id: id(),
      asset: id(),
      sound: false,
      seconds: 6.5,
      ...shotDefaults,
      effects: [
        { id: id(), kind: "signalLoss", at: 3.5, duration: 1.11 },
        { id: id(), kind: "tvOff", at: 5, duration: 0.9 },
      ],
    },
  ]);
  expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
});

test("les effets et les durées d’un plan sont bornés", () => {
  const id = () => crypto.randomUUID();
  const image = (shot: Partial<Shot>): Shot =>
    ({
      kind: "image",
      id: id(),
      asset: id(),
      seconds: 5,
      ...shotDefaults,
      ...shot,
    }) as Shot;
  const shake = (fields: object) =>
    ({
      id: id(),
      kind: "shake",
      at: 0,
      intensity: 50,
      frequency: 1,
      ...fields,
    }) as ShotEffect;
  const valid = image({ effects: [shake({})] });
  expect(() => encodeScenario(cinematic([valid]))).not.toThrow();
  const camera = (seconds: number) => ({
    camera: {
      from: { x: 50, y: 50, zoom: 100 },
      steps: [{ x: 50, y: 50, zoom: 150, seconds }],
    },
  });
  const automatic = cinematic([image(camera(0))]);
  expect(decodeScenario(encodeScenario(automatic))).toEqual(automatic);
  const intermediate = camera(0);
  intermediate.camera.steps.push({ x: 25, y: 25, zoom: 200, seconds: 1 });
  for (const shot of [
    image(intermediate),
    image(camera(-1)),
    image({ seconds: 0 }),
    image({ seconds: 600.5 }),
    image({ seconds: Number.NaN }),
    image(camera(0.001)),
    image(camera(Infinity)),
    // Un fondu reste en millisecondes entières.
    image({ fadeIn: 1.5 }),
    image({ effects: [shake({ at: 4.991 })] }),
    image({ effects: [shake({ at: 2, duration: 3.001 })] }),
    image({ effects: [shake({ duration: 5.001 })] }),
    image({ effects: [shake({ intensity: 0 })] }),
    image({ effects: [shake({ intensity: 101 })] }),
    image({ effects: [shake({ intensity: 50.5 })] }),
    image({ effects: [shake({ frequency: 0 })] }),
    image({ effects: [shake({ id: "1" })] }),
    image({ effects: [shake({ speed: 2 })] }),
    image({
      effects: [{ ...shake({}), kind: "blur" } as unknown as ShotEffect],
    }),
    image({
      effects: [{ id: id(), kind: "flash", at: 0, duration: 1, color: "red" }],
    }),
    image({
      effects: [{ id: id(), kind: "zap", at: -1, duration: 1 }],
    }),
    image({
      effects: [{ id: id(), kind: "zap", at: 0, duration: 0 }],
    }),
    image({
      effects: [shake({ id: valid.effects![0]!.id }), valid.effects![0]!],
    }),
    image({
      effects: Array.from({ length: maxShotEffects + 1 }, () => shake({})),
    }),
  ])
    expect(() => encodeScenario(cinematic([shot]))).toThrow();
});

test("les effets v20 et v21 gardent leur départ et s’arrêtent au plus tard à la fin du plan", () => {
  const id = () => crypto.randomUUID();
  const tv = { id: id(), kind: "tv", frequency: 2, intensity: 50 } as const;
  const punch = {
    id: id(),
    kind: "punch",
    at: 0.75,
    every: 0.3,
    strength: 10,
  } as const;
  const flash = {
    id: id(),
    kind: "flash",
    at: 1.75,
    duration: 0.75,
    color: "#ffffff",
  } as const;
  const shot = {
    ...shotDefaults,
    id: id(),
    asset: id(),
    kind: "image",
    seconds: 2,
    effects: [tv, punch, flash],
  };
  for (const version of [20, 21] as const) {
    const { bytes } = legacyCinematic(version, [shot]);
    const scenario = decodeScenario(bytes);
    const [scene] = scenario.chapters[0]!.scenes;
    if (scene?.kind !== "cinematic") throw new Error("cinématique attendue");
    expect(scene.shots[0]!.effects).toEqual([
      { ...tv, at: 0 },
      punch,
      { ...flash, duration: 0.25 },
    ]);
    expect(decodeScenario(encodeScenario(scenario))).toEqual(scenario);
  }
});

test("raccourcir un plan borne le départ et la durée fixe sans figer la durée du plan", () => {
  const shot: Shot = {
    ...shotDefaults,
    id: crypto.randomUUID(),
    asset: crypto.randomUUID(),
    kind: "video",
    sound: false,
    seconds: 5,
    effects: [
      {
        id: crypto.randomUUID(),
        kind: "tv",
        at: 0.1,
        duration: 2,
        intensity: 50,
        frequency: 1,
      },
      { id: crypto.randomUUID(), kind: "steps", at: 4, rate: 12 },
    ],
  };
  setShotSeconds(shot, 0.3);
  expect(shot.effects![0]!.duration).toBe(0.2);
  expect(shot.effects![1]!.at).toBe(0.29);
  expect(shot.effects![1]!.duration).toBeUndefined();
  expect(() => encodeScenario(cinematic([shot]))).not.toThrow();
  setShotSeconds(shot, 0.01);
  expect(shot.effects![0]!.duration).toBe(0.01);
  expect(shot.effects![1]!.at).toBe(0);
  expect(() => encodeScenario(cinematic([shot]))).not.toThrow();
});
