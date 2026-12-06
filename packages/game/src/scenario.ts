import {
  array,
  createCodec,
  createDecoder,
  object,
  optional,
  union,
  type InferType,
} from "@gin-quin/codec";
import { assertUniqueIds, validateSchema } from "./shared/validation";

/**
 * Libre : le MJ raconte, les joueurs agissent et font des tests. Combat :
 * carte tactique en 3D, case par case. Cinématique : images et vidéos que le
 * MJ montre une à une, sur une musique de fond. Carte : grande image d’un lieu
 * (une ville…) et ses points d’intérêt.
 */
export const sceneKinds = ["free", "combat", "cinematic", "map"] as const;
export type SceneKind = (typeof sceneKinds)[number];

/**
 * Partie de l’image affichée : `x`/`y` de 0 (bord gauche/haut) à 100 (bord
 * droit/bas), `zoom` en pourcentage (100 : image entière).
 */
export interface Framing {
  x: number;
  y: number;
  zoom: number;
}

/** Mouvement de caméra : de `from` à `to` en `seconds` secondes. */
export interface Camera {
  from: Framing;
  to: Framing;
  seconds: number;
}

/**
 * Plan d’une cinématique. `asset` : identifiant du fichier dans R2, rattaché au
 * scénario. Une vidéo avec `sound` interrompt la musique de fond.
 */
export type Shot =
  | { kind: "image"; id: string; asset: string; camera?: Camera }
  | { kind: "video"; id: string; asset: string; sound: boolean };

interface SceneBase {
  id: string;
  title: string;
  /** Préparation du MJ, jamais montrée aux joueurs. */
  notes: string;
  /** Image de couverture, du catalogue du scénario. */
  cover?: string;
  /** Musiques de fond, jouées à la suite et en boucle pendant la scène. */
  playlist: string[];
}
export type Scene =
  | (SceneBase & { kind: "free" | "combat" | "map" })
  | (SceneBase & {
      kind: "cinematic";
      /** Plans que le MJ montre aux joueurs, dans l’ordre de préparation. */
      shots: Shot[];
    });

/** Objet JS simple, enregistré en Codec ; scènes dans l’ordre choisi par le MJ. */
export interface Scenario {
  schemaVersion: 5;
  title: string;
  /** Image de bannière, très large, montrée aussi dans la liste des scénarios. */
  banner?: string;
  scenes: Scene[];
}

const sceneFields = { id: "string", title: "string", notes: "string" } as const;
const framing = object({ x: "uint", y: "uint", zoom: "uint" });
const shots = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      image: {
        id: "string",
        asset: "string",
        camera: optional(
          object({ from: framing, to: framing, seconds: "uint" }),
        ),
      },
      video: { id: "string", asset: "string", sound: "boolean" },
    },
  }),
);
const scenesV2 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: sceneFields,
      combat: sceneFields,
      cinematic: { ...sceneFields, shots, music: optional("string") },
      map: sceneFields,
    } satisfies Record<SceneKind, object>,
  }),
);
const sharedSceneFields = {
  ...sceneFields,
  cover: optional("string"),
  music: optional("string"),
} as const;
const scenesV4 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: sharedSceneFields,
      combat: sharedSceneFields,
      cinematic: { ...sharedSceneFields, shots },
      map: sharedSceneFields,
    } satisfies Record<SceneKind, object>,
  }),
);
const scenesV5 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: {
        ...sceneFields,
        cover: optional("string"),
        playlist: array("string"),
      },
      combat: {
        ...sceneFields,
        cover: optional("string"),
        playlist: array("string"),
      },
      cinematic: {
        ...sceneFields,
        cover: optional("string"),
        playlist: array("string"),
        shots,
      },
      map: {
        ...sceneFields,
        cover: optional("string"),
        playlist: array("string"),
      },
    } satisfies Record<SceneKind, object>,
  }),
);
// Un schéma publié ne change plus : une évolution ajoute une variante
// `schemaVersion` et migre au chargement.
const scenarioSchema = union({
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
            free: sceneFields,
            combat: sceneFields,
            cinematic: sceneFields,
            map: sceneFields,
          },
        }),
      ),
    },
    2: { title: "string", scenes: scenesV2 },
    3: { title: "string", banner: optional("string"), scenes: scenesV2 },
    4: { title: "string", banner: optional("string"), scenes: scenesV4 },
    5: { title: "string", banner: optional("string"), scenes: scenesV5 },
  },
});
const codec = createCodec(scenarioSchema);
type Stored = InferType<typeof scenarioSchema>;
// Les interfaces explicites restent lisibles depuis le projet du Worker.
true satisfies Scenario extends Stored ? true : never;

const uuid = /^[0-9a-f-]{36}$/;
const checkId = (id: string, what: string) => {
  if (!uuid.test(id)) throw new Error(`${what} ${id} : identifiant invalide`);
};
const checkRange = (value: number, min: number, max: number, what: string) => {
  if (value < min || value > max)
    throw new Error(`${what} : ${value} hors de ${min}–${max}`);
};

export function validateScenario(scenario: Scenario): void {
  validateSchema(scenarioSchema, scenario);
  if (scenario.schemaVersion !== 5) throw new Error("Version de scénario");
  if (scenario.banner) checkId(scenario.banner, "Bannière");
  for (const scene of scenario.scenes) {
    checkId(scene.id, "Scène");
    if (scene.cover !== undefined) checkId(scene.cover, "Couverture");
    for (const track of scene.playlist) checkId(track, "Musique");
    if (new Set(scene.playlist).size !== scene.playlist.length)
      throw new Error(`Scène ${scene.id} : musique en double`);
    if (scene.kind !== "cinematic") continue;
    for (const shot of scene.shots) {
      checkId(shot.id, "Plan");
      checkId(shot.asset, "Média");
      if (shot.kind !== "image" || !shot.camera) continue;
      for (const { x, y, zoom } of [shot.camera.from, shot.camera.to]) {
        checkRange(x, 0, 100, "Caméra x");
        checkRange(y, 0, 100, "Caméra y");
        checkRange(zoom, 100, 400, "Zoom");
      }
      checkRange(shot.camera.seconds, 1, 600, "Durée de caméra");
    }
    assertUniqueIds(scene.shots, `scène ${scene.id}`);
  }
  assertUniqueIds(scenario.scenes, "scenes");
}

export type MediaKind = "image" | "video" | "audio";
/** Médias référencés par le scénario, avec le type qu’attend chaque usage. */
export function mediaUses(
  scenario: Scenario,
): { asset: string; kind: MediaKind }[] {
  const uses: { asset: string; kind: MediaKind }[] = [];
  if (scenario.banner) uses.push({ asset: scenario.banner, kind: "image" });
  for (const scene of scenario.scenes) {
    if (scene.cover) uses.push({ asset: scene.cover, kind: "image" });
    for (const asset of scene.playlist) uses.push({ asset, kind: "audio" });
    if (scene.kind === "cinematic")
      for (const { asset, kind } of scene.shots) uses.push({ asset, kind });
  }
  return uses;
}

export function encodeScenario(scenario: Scenario): Uint8Array<ArrayBuffer> {
  validateScenario(scenario);
  return codec.encode(scenario);
}

/**
 * v1 : scènes avec titre et notes seulement, une cinématique part vide.
 * v2 : sans bannière. Avant la v4, seule une cinématique peut avoir une musique.
 * Avant la v5, une scène a au plus une musique : elle ouvre la playlist.
 */
function migrate(stored: Stored): Scenario {
  if (stored.schemaVersion === 5) return stored;
  return {
    ...stored,
    schemaVersion: 5,
    scenes: stored.scenes.map((old): Scene => {
      const { music, ...scene } = old as typeof old & { music?: string };
      const playlist = music ? [music] : [];
      return scene.kind === "cinematic"
        ? { ...scene, shots: "shots" in scene ? scene.shots : [], playlist }
        : { ...scene, playlist };
    }),
  };
}

/** Refuse tout contenu tronqué, prolongé ou invalide. */
export function decodeScenario(bytes: Uint8Array): Scenario {
  const decoder = createDecoder(bytes);
  const stored = codec.decode(decoder);
  if (decoder.pos !== bytes.length)
    throw new Error("Octets supplémentaires après le scénario");
  // Le type de scène est vérifié par validateSchema.
  const scenario = migrate(stored);
  validateScenario(scenario);
  return scenario;
}
