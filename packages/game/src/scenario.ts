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

/** Étape d’un mouvement de caméra : rejoint ce cadrage en `seconds` secondes. */
export interface CameraStep extends Framing {
  seconds: number;
}
/** Mouvement de caméra : part de `from`, puis suit les étapes dans l’ordre. */
export interface Camera {
  from: Framing;
  steps: CameraStep[];
}
/** Étapes d’un mouvement de caméra, au plus. */
export const maxCameraSteps = 8;
export const cameraSeconds = (camera: Camera) =>
  camera.steps.reduce((total, { seconds }) => total + seconds, 0);

/** Durée maximale d’un fondu, en millisecondes. */
export const maxFade = 10_000;

/** Transitions d’un plan, en millisecondes ; 0 : coupe franche. */
export interface Fades {
  /** Apparition depuis le noir, ou par-dessus le plan précédent si `crossfade`. */
  fadeIn: number;
  /** Disparition vers le noir, sauf si le plan suivant s’enchaîne. */
  fadeOut: number;
  /** Fondu enchaîné : le plan apparaît sur le précédent, sans passer par le noir. */
  crossfade: boolean;
}
/** Réglages d’un nouveau plan : fondus d’une seconde par le noir, vignette. */
export const shotDefaults = {
  fadeIn: 1000,
  fadeOut: 1000,
  crossfade: false,
  vignette: true,
};

/**
 * Plan d’une cinématique. `asset` : identifiant du fichier dans R2, rattaché au
 * scénario. Une vidéo avec `sound` interrompt la musique de fond. `vignette` :
 * bords assombris par-dessus l’image ou la vidéo.
 */
export type Shot = Fades & { vignette: boolean } & (
    | {
        kind: "image";
        id: string;
        asset: string;
        camera?: Camera;
        /** Affichage en lecture auto, sans caméra ; sinon, durée de la caméra. */
        seconds: number;
      }
    | { kind: "video"; id: string; asset: string; sound: boolean }
  );
/** Affichage d’une nouvelle image en lecture auto, en secondes. */
export const imageSeconds = 5;

interface SceneBase {
  id: string;
  title: string;
  /** Préparation du MJ, jamais montrée aux joueurs. */
  notes: string;
  /** Image de couverture, du catalogue du scénario. */
  cover?: string;
  /** Musiques de fond, jouées à la suite pendant la scène. */
  playlist: string[];
  /** La playlist démarre d’elle-même au lancement de la scène. */
  musicAutoplay: boolean;
  /** Après la dernière piste, la playlist reprend à la première. */
  musicLoop: boolean;
  /** Boucle audio indépendante de la playlist, issue du catalogue de la scène. */
  ambience?: string;
}
/** Hauteur maximale d’une case, en cases de 2 m. */
export const maxCellHeight = 2;
/** Colonnes ou lignes d’un niveau, au plus. */
export const maxMapSize = 40;
/** Éléments par niveau, au plus : chacun a sa couleur dans le schéma. */
export const maxMapElements = 12;

/** Case d’un niveau de combat. */
export interface MapCell {
  /** Hauteur du sol, en cases de 2 m, de 0 à `maxCellHeight`. */
  height: number;
  /** Un personnage peut s’y tenir. */
  walkable: boolean;
  /** `MapElement.id` dessiné sur la case ; 0 : sol nu. */
  element: number;
}
/** Ce que le rendu dessine sur une case : « plancher », « grosse caisse »… */
export interface MapElement {
  /** De 1 à `maxMapElements` ; fixe sa couleur dans le schéma. */
  id: number;
  name: string;
}
/**
 * Jeton posé par le MJ sur une case d’un niveau : départ d’un joueur (le
 * n-ième départ de la scène, niveaux dans l’ordre, revient au n-ième joueur)
 * ou créature du bestiaire, par ID et révision de sa définition.
 */
export type MapToken =
  | { kind: "start"; id: string; x: number; y: number }
  | {
      kind: "creature";
      id: string;
      x: number;
      y: number;
      creature: string;
      revision: number;
    };

/**
 * Niveau d’un combat, un étage par exemple. Un personnage n’est que dans un
 * niveau à la fois et ne voit que celui-là ; le MJ les voit tous.
 */
export interface MapLevel {
  id: string;
  name: string;
  /** Lieu et ambiance, décrits au rendu. */
  description: string;
  columns: number;
  rows: number;
  elements: MapElement[];
  /** Ligne par ligne, du fond vers l’avant : `columns × rows` cases. */
  cells: MapCell[];
  /** Image rendue d’après le schéma, du catalogue du scénario. */
  render?: string;
  /** Placement initial, une case chacun. */
  tokens: MapToken[];
}

export type Scene =
  | (SceneBase & { kind: "free" | "map" })
  | (SceneBase & {
      kind: "combat";
      /** Dans l’ordre choisi par le MJ. */
      levels: MapLevel[];
    })
  | (SceneBase & {
      kind: "cinematic";
      /** Plans que le MJ montre aux joueurs, dans l’ordre de préparation. */
      shots: Shot[];
      /** Chaque plan passe au suivant à la fin de sa durée ou de sa vidéo. */
      autoplay: boolean;
      /** Après le dernier plan, la cinématique reprend au premier. */
      loop: boolean;
    });

/** Objet JS simple, enregistré en Codec ; scènes dans l’ordre choisi par le MJ. */
export interface Scenario {
  schemaVersion: 12;
  title: string;
  /** Image de bannière, très large, montrée aussi dans la liste des scénarios. */
  banner?: string;
  scenes: Scene[];
}

const sceneFields = { id: "string", title: "string", notes: "string" } as const;
const framing = object({ x: "uint", y: "uint", zoom: "uint" });
const imageShot = {
  id: "string",
  asset: "string",
  camera: optional(object({ from: framing, to: framing, seconds: "uint" })),
} as const;
const videoShot = { id: "string", asset: "string", sound: "boolean" } as const;
const shots = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: { image: imageShot, video: videoShot },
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
const v5Fields = {
  ...sceneFields,
  cover: optional("string"),
  playlist: array("string"),
} as const;
const levelV6Fields = {
  id: "string",
  name: "string",
  description: "string",
  columns: "uint",
  rows: "uint",
  elements: array(object({ id: "uint", name: "string" })),
  cells: array(
    object({ height: "uint", walkable: "boolean", element: "uint" }),
  ),
  render: optional("string"),
} as const;
const tokenPlace = { id: "string", x: "uint", y: "uint" } as const;
const tokens = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      start: tokenPlace,
      creature: { ...tokenPlace, creature: "string", revision: "uint" },
    },
  }),
);
const scenesV6 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: v5Fields,
      combat: { ...v5Fields, levels: array(object(levelV6Fields)) },
      cinematic: { ...v5Fields, shots },
      map: v5Fields,
    } satisfies Record<SceneKind, object>,
  }),
);
const scenesV7 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: v5Fields,
      combat: {
        ...v5Fields,
        levels: array(object({ ...levelV6Fields, tokens })),
      },
      cinematic: { ...v5Fields, shots },
      map: v5Fields,
    } satisfies Record<SceneKind, object>,
  }),
);
const v8Fields = { ...v5Fields, ambience: optional("string") };
const scenesV8 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: v8Fields,
      map: v8Fields,
      combat: {
        ...v8Fields,
        levels: array(object({ ...levelV6Fields, tokens })),
      },
      cinematic: { ...v8Fields, shots },
    } satisfies Record<SceneKind, object>,
  }),
);
const fades = {
  fadeIn: "uint",
  fadeOut: "uint",
  crossfade: "boolean",
} as const;
const scenesV9 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: v8Fields,
      map: v8Fields,
      combat: {
        ...v8Fields,
        levels: array(object({ ...levelV6Fields, tokens })),
      },
      cinematic: {
        ...v8Fields,
        shots: array(
          union({
            tagName: "kind",
            tagType: "string",
            variants: {
              image: { ...imageShot, ...fades },
              video: { ...videoShot, ...fades },
            },
          }),
        ),
      },
    } satisfies Record<SceneKind, object>,
  }),
);
const scenesV10 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: v8Fields,
      map: v8Fields,
      combat: {
        ...v8Fields,
        levels: array(object({ ...levelV6Fields, tokens })),
      },
      cinematic: {
        ...v8Fields,
        shots: array(
          union({
            tagName: "kind",
            tagType: "string",
            variants: {
              image: { ...imageShot, ...fades, vignette: "boolean" },
              video: { ...videoShot, ...fades, vignette: "boolean" },
            },
          }),
        ),
      },
    } satisfies Record<SceneKind, object>,
  }),
);
const imageShotV11 = {
  id: "string",
  asset: "string",
  camera: optional(
    object({
      from: framing,
      steps: array(
        object({ x: "uint", y: "uint", zoom: "uint", seconds: "uint" }),
      ),
    }),
  ),
  seconds: "uint",
} as const;
// `as const` : écrits dans la variante, ces littéraux s’élargissent en `string`.
const playback = { autoplay: "boolean", loop: "boolean" } as const;
const scenesV11 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: v8Fields,
      map: v8Fields,
      combat: {
        ...v8Fields,
        levels: array(object({ ...levelV6Fields, tokens })),
      },
      cinematic: {
        ...v8Fields,
        ...playback,
        shots: array(
          union({
            tagName: "kind",
            tagType: "string",
            variants: {
              image: { ...imageShotV11, ...fades, vignette: "boolean" },
              video: { ...videoShot, ...fades, vignette: "boolean" },
            },
          }),
        ),
      },
    } satisfies Record<SceneKind, object>,
  }),
);
const v12Fields = {
  ...v8Fields,
  musicAutoplay: "boolean",
  musicLoop: "boolean",
} as const;
const scenesV12 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: v12Fields,
      map: v12Fields,
      combat: {
        ...v12Fields,
        levels: array(object({ ...levelV6Fields, tokens })),
      },
      cinematic: {
        ...v12Fields,
        ...playback,
        shots: array(
          union({
            tagName: "kind",
            tagType: "string",
            variants: {
              image: { ...imageShotV11, ...fades, vignette: "boolean" },
              video: { ...videoShot, ...fades, vignette: "boolean" },
            },
          }),
        ),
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
    6: { title: "string", banner: optional("string"), scenes: scenesV6 },
    7: { title: "string", banner: optional("string"), scenes: scenesV7 },
    8: { title: "string", banner: optional("string"), scenes: scenesV8 },
    9: { title: "string", banner: optional("string"), scenes: scenesV9 },
    10: { title: "string", banner: optional("string"), scenes: scenesV10 },
    11: { title: "string", banner: optional("string"), scenes: scenesV11 },
    12: { title: "string", banner: optional("string"), scenes: scenesV12 },
  },
});
const codec = createCodec(scenarioSchema);
type Stored = InferType<typeof scenarioSchema>;
// Les interfaces explicites restent lisibles depuis le projet du Worker.
true satisfies Scenario extends Stored ? true : never;

const uuid = /^[0-9a-f-]{36}$/;
// `stableIdPattern` de shared/ids, que le projet du Worker n’inclut pas.
const stableId = /^[a-z0-9]+(?:[./:-][a-z0-9]+)*$/;
const checkId = (id: string, what: string) => {
  if (!uuid.test(id)) throw new Error(`${what} ${id} : identifiant invalide`);
};
const checkRange = (value: number, min: number, max: number, what: string) => {
  if (value < min || value > max)
    throw new Error(`${what} : ${value} hors de ${min}–${max}`);
};

function validateLevel(level: MapLevel): void {
  checkId(level.id, "Niveau");
  if (level.render !== undefined) checkId(level.render, "Rendu");
  checkRange(level.columns, 1, maxMapSize, "Colonnes");
  checkRange(level.rows, 1, maxMapSize, "Lignes");
  if (level.cells.length !== level.columns * level.rows)
    throw new Error(
      `Niveau ${level.id} : ${level.cells.length} cases pour ${level.columns} × ${level.rows}`,
    );
  const elements = new Set<number>();
  for (const { id } of level.elements) {
    checkRange(id, 1, maxMapElements, "Élément");
    if (elements.has(id))
      throw new Error(`Niveau ${level.id} : élément ${id} en double`);
    elements.add(id);
  }
  for (const cell of level.cells) {
    checkRange(cell.height, 0, maxCellHeight, "Hauteur");
    if (cell.element && !elements.has(cell.element))
      throw new Error(`Niveau ${level.id} : élément ${cell.element} inconnu`);
  }
  const occupied = new Set<number>();
  for (const token of level.tokens) {
    checkId(token.id, "Jeton");
    checkRange(token.x, 0, level.columns - 1, "Jeton x");
    checkRange(token.y, 0, level.rows - 1, "Jeton y");
    const cell = token.y * level.columns + token.x;
    if (occupied.has(cell))
      throw new Error(`Niveau ${level.id} : deux jetons sur une case`);
    occupied.add(cell);
    if (token.kind === "creature" && !stableId.test(token.creature))
      throw new Error(`Jeton ${token.id} : identifiant stable invalide`);
  }
  assertUniqueIds(level.tokens, `niveau ${level.id}`);
}

export function validateScenario(scenario: Scenario): void {
  validateSchema(scenarioSchema, scenario);
  if (scenario.schemaVersion !== 12) throw new Error("Version de scénario");
  if (scenario.banner) checkId(scenario.banner, "Bannière");
  for (const scene of scenario.scenes) {
    checkId(scene.id, "Scène");
    if (scene.cover !== undefined) checkId(scene.cover, "Couverture");
    if (scene.ambience !== undefined) checkId(scene.ambience, "Ambiance");
    for (const track of scene.playlist) checkId(track, "Musique");
    if (new Set(scene.playlist).size !== scene.playlist.length)
      throw new Error(`Scène ${scene.id} : musique en double`);
    if (scene.kind === "combat") {
      for (const level of scene.levels) validateLevel(level);
      assertUniqueIds(scene.levels, `scène ${scene.id}`);
    }
    if (scene.kind !== "cinematic") continue;
    for (const shot of scene.shots) {
      checkId(shot.id, "Plan");
      checkId(shot.asset, "Média");
      checkRange(shot.fadeIn, 0, maxFade, "Fondu d’entrée");
      checkRange(shot.fadeOut, 0, maxFade, "Fondu de sortie");
      if (shot.kind !== "image") continue;
      checkRange(shot.seconds, 1, 600, "Durée d’affichage");
      if (!shot.camera) continue;
      const { from, steps } = shot.camera;
      checkRange(steps.length, 1, maxCameraSteps, "Étapes de caméra");
      for (const { x, y, zoom } of [from, ...steps]) {
        checkRange(x, 0, 100, "Caméra x");
        checkRange(y, 0, 100, "Caméra y");
        checkRange(zoom, 100, 400, "Zoom");
      }
      for (const { seconds } of steps)
        checkRange(seconds, 1, 600, "Durée de caméra");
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
    if (scene.ambience) uses.push({ asset: scene.ambience, kind: "audio" });
    for (const asset of scene.playlist) uses.push({ asset, kind: "audio" });
    if (scene.kind === "cinematic")
      for (const { asset, kind } of scene.shots) uses.push({ asset, kind });
    if (scene.kind === "combat")
      for (const { render } of scene.levels)
        if (render) uses.push({ asset: render, kind: "image" });
  }
  return uses;
}

export function encodeScenario(scenario: Scenario): Uint8Array<ArrayBuffer> {
  validateScenario(scenario);
  return codec.encode(scenario);
}

type StoredV8 = Extract<Stored, { schemaVersion: 8 }>;
/**
 * v1 : scènes avec titre et notes seulement, une cinématique part vide.
 * v2 : sans bannière. Avant la v4, seule une cinématique peut avoir une musique.
 * Avant la v5, une scène a au plus une musique : elle ouvre la playlist.
 * Avant la v6, un combat n’a pas de niveaux. Avant la v7, un niveau n’a pas de
 * jetons.
 */
function toV8(
  stored: Exclude<Stored, { schemaVersion: 9 | 10 | 11 | 12 }>,
): StoredV8 {
  if (stored.schemaVersion === 8) return stored;
  if (stored.schemaVersion === 7) return { ...stored, schemaVersion: 8 };
  return {
    ...stored,
    schemaVersion: 8,
    scenes: stored.scenes.map((old): StoredV8["scenes"][number] => {
      const { music, ...scene } = old as typeof old & { music?: string };
      const playlist =
        "playlist" in scene ? scene.playlist : music ? [music] : [];
      if (scene.kind === "cinematic")
        return {
          ...scene,
          shots: "shots" in scene ? scene.shots : [],
          playlist,
        };
      if (scene.kind === "combat")
        return {
          ...scene,
          levels: ("levels" in scene ? scene.levels : []).map((level) => ({
            ...level,
            tokens: [],
          })),
          playlist,
        };
      return { ...scene, kind: scene.kind, playlist };
    }),
  };
}

type StoredV11 = Extract<Stored, { schemaVersion: 11 }>;
/** Plan d’avant la v11 : caméra de `from` à `to`, peut-être sans réglages. */
type OldShot = (
  | { kind: "video"; id: string; asset: string; sound: boolean }
  | {
      kind: "image";
      id: string;
      asset: string;
      camera?: { from: Framing; to: Framing; seconds: number };
    }
) &
  Partial<Fades & { vignette: boolean }>;
/**
 * Avant la v9, un plan n’a pas de fondus ; avant la v10, pas de vignette : il
 * reçoit les réglages par défaut qui lui manquent. Avant la v11, la caméra va
 * de `from` à `to` (une étape), une image n’a pas de durée et une cinématique
 * avance au clic, sans boucle.
 */
function toV11(stored: Exclude<Stored, { schemaVersion: 12 }>): StoredV11 {
  if (stored.schemaVersion === 11) return stored;
  const old =
    stored.schemaVersion === 9 || stored.schemaVersion === 10
      ? stored
      : toV8(stored);
  const shot = (old: OldShot): Shot => {
    const current = { ...shotDefaults, ...old };
    if (current.kind === "video") return current;
    const { camera, ...image } = current;
    return {
      ...image,
      seconds: imageSeconds,
      ...(camera && {
        camera: {
          from: camera.from,
          steps: [{ ...camera.to, seconds: camera.seconds }],
        },
      }),
    };
  };
  return {
    ...old,
    schemaVersion: 11,
    scenes: old.scenes.map((scene): StoredV11["scenes"][number] =>
      scene.kind === "cinematic"
        ? {
            ...scene,
            autoplay: false,
            loop: false,
            shots: (scene.shots as OldShot[]).map(shot),
          }
        : scene,
    ),
  };
}

/**
 * Avant la v12, la playlist démarre seule et boucle toujours : elle garde ce
 * comportement.
 */
function migrate(stored: Stored): Scenario {
  if (stored.schemaVersion === 12) return stored;
  const old = toV11(stored);
  return {
    ...old,
    schemaVersion: 12,
    scenes: old.scenes.map((scene) => ({
      ...scene,
      musicAutoplay: true,
      musicLoop: true,
    })),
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
