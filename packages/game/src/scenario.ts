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

/**
 * Étape d’un mouvement de caméra : rejoint ce cadrage en `seconds` secondes,
 * au millième près (1,35 s). Sur le cadre Fin, 0 suit la fin du plan.
 */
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
/** Durées d’un plan en secondes (affichage, étapes de caméra, effets) : au plus. */
export const maxShotSeconds = 600;
/** Durée d’affichage ou d’étape de caméra la plus courte, en secondes. */
export const minShotSeconds = 0.01;
/** Instant le plus tardif d’un sous-titre, en secondes : trois heures. */
export const maxCinematicSeconds = 10_800;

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
 * Texte d’une scène libre, montré en bas de l’écran comme un sous-titre : au
 * MJ seul, ou aussi aux joueurs avec `players`.
 */
export interface Caption {
  text: string;
  players: boolean;
}
/** Caractères d’un sous-titre, au plus. */
export const maxCaption = 500;

/**
 * Sous-titre d’une cinématique, indépendant des plans : il apparaît à `start`
 * secondes de l’horloge de la cinématique et reste `seconds` secondes, au
 * millième près. `speaker` : personne qui parle, montrée devant le texte.
 */
export interface Subtitle extends Caption {
  id: string;
  start: number;
  seconds: number;
  speaker?: string;
}
/** Sous-titres d’une cinématique, au plus. */
export const maxSubtitles = 500;
/** Caractères du nom de la personne qui parle, au plus. */
export const maxSpeaker = 60;

/**
 * Effets visuels d’un plan, dessinés dans l’ordre de sa liste. Continus :
 * tremblement de caméra à l’épaule (`shake`), parasites de télévision (`tv`),
 * saccades (`steps` : la caméra, ou la vidéo, n’avance que par `rate` sauts
 * par seconde). Ponctuels, à `at` secondes du début du plan : coup de zoom
 * (`punch`, répété toutes les `every` secondes, 0 : une fois), flash et éclat
 * lumineux de couleur (`flash`, `flare`), secousse (`quake`), coupure de signal
 * (`zap`, changement de chaîne), perte de signal (`signalLoss`, jusqu’au noir),
 * extinction d’une vieille télé (`tvOff`). Instants et durées en secondes, au
 * millième près ; intensités et forces en %.
 */
export const shotEffectKinds = [
  "shake",
  "tv",
  "steps",
  "punch",
  "flash",
  "flare",
  "quake",
  "zap",
  "signalLoss",
  "tvOff",
] as const;
export type ShotEffectKind = (typeof shotEffectKinds)[number];
/** Départ depuis le début du plan. Sans durée fixe, l’effet va jusqu’à sa fin. */
export type ShotEffect = { id: string; at: number; duration?: number } & (
  | { kind: "shake"; intensity: number; frequency: number }
  | { kind: "tv"; intensity: number; frequency: number }
  | { kind: "steps"; rate: number }
  | { kind: "punch"; every: number; strength: number }
  | { kind: "flash"; color: string }
  | { kind: "flare"; color: string }
  | { kind: "quake"; intensity: number }
  | { kind: "zap" }
  | { kind: "signalLoss" }
  | { kind: "tvOff" }
);
/** Réglage numérique d’un effet. */
export type EffectParam = Exclude<
  {
    [K in ShotEffectKind]: keyof Extract<ShotEffect, { kind: K }>;
  }[ShotEffectKind],
  "id" | "kind" | "color"
>;
/**
 * Bornes de chaque réglage : intensité et force en %, fréquence en Hz,
 * saccades par seconde, instants et durées en secondes.
 */
export const effectBounds: Record<EffectParam, [number, number]> = {
  intensity: [1, 100],
  strength: [1, 100],
  frequency: [0.1, 30],
  rate: [0.5, 60],
  at: [0, maxShotSeconds],
  every: [0, maxShotSeconds],
  duration: [minShotSeconds, maxShotSeconds],
};
/** Effets d’un plan, au plus. */
export const maxShotEffects = 8;

/**
 * Plan d’une cinématique. `asset` : identifiant du fichier dans R2, rattaché au
 * scénario. Une vidéo avec `sound` interrompt la musique de fond. `vignette` :
 * bords assombris par-dessus l’image ou la vidéo. `effects` : effets visuels
 * empilés, absents si le plan n’en a pas. `seconds` : temps du plan sur
 * l’horloge de la cinématique, au millième près ; le plan suivant démarre à
 * sa fin, celle du dernier termine la cinématique. Une caméra plus courte
 * s’arrête sur son cadre Fin ; une vidéo plus courte, sur sa dernière image.
 */
export type Shot = Fades & {
  vignette: boolean;
  seconds: number;
  effects?: ShotEffect[];
} & (
    | { kind: "image"; id: string; asset: string; camera?: Camera }
    | { kind: "video"; id: string; asset: string; sound: boolean }
  );
/** Temps d’un nouveau plan, s’il n’a pas de longueur connue, en secondes. */
export const shotSeconds = 5;
/**
 * Début de chaque plan sur l’horloge de la cinématique, en secondes au
 * millième, puis sa fin.
 */
export function shotStarts(shots: readonly Pick<Shot, "seconds">[]): number[] {
  const starts = [0];
  for (const { seconds } of shots)
    starts.push(Math.round((starts.at(-1)! + seconds) * 1000) / 1000);
  return starts;
}

/** Temps restant dans un plan, au millième de seconde. */
export const remainingSeconds = (seconds: number, at: number) =>
  Math.round((seconds - at) * 1000) / 1000;

/** Un départ laisse toujours au moins la durée minimale d’un effet. */
export function fitEffect(effect: ShotEffect, seconds: number) {
  effect.at = Math.min(effect.at, remainingSeconds(seconds, minShotSeconds));
  if (effect.duration !== undefined)
    effect.duration = Math.min(
      effect.duration,
      remainingSeconds(seconds, effect.at),
    );
}

/** Un plan raccourci garde ses effets dans ses nouvelles bornes. */
export function setShotSeconds(shot: Shot, seconds: number) {
  shot.seconds = seconds;
  for (const effect of shot.effects ?? []) fitEffect(effect, seconds);
}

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
/** Éléments par niveau, au plus : chacun a sa couleur dans l’éditeur. */
export const maxMapElements = 12;
/**
 * Références du lieu par niveau, au plus. Avec le schéma, sa copie annotée et
 * une référence par élément, le rendu reste sous les 16 images de l’API.
 */
export const maxLevelReferences = 2;
/** Formats d’image que l’API d’images accepte en référence. */
export const referenceTypes = ["image/png", "image/jpeg", "image/webp"];

/** Case d’un niveau de combat. */
export interface MapCell {
  /** Hauteur du sol, en cases de 2 m, de 0 à `maxCellHeight`. */
  height: number;
  /** Un personnage peut s’y tenir. */
  walkable: boolean;
  /** `MapElement.id` dessiné sur la case ; 0 : sol nu. */
  element: number;
}
/**
 * Type d’un élément, qui règle son dessin dans le schéma et ses consignes de
 * rendu : objet ou meuble fixe, mur, porte, liquide (bassin en creux),
 * revêtement de sol (sans volume), ou sprite : objet généré à part, en quatre
 * vues, posé par-dessus le rendu (`MapPiece`).
 */
export const elementKinds = [
  "object",
  "wall",
  "door",
  "liquid",
  "floor",
  "sprite",
] as const;
export type ElementKind = (typeof elementKinds)[number];

/** Ce que le rendu dessine sur une case : « plancher », « grosse caisse »… */
export interface MapElement {
  /** De 1 à `maxMapElements` ; fixe sa couleur dans l’éditeur. */
  id: number;
  name: string;
  kind: ElementKind;
  /** Image de l’objet à dessiner, du catalogue du scénario. */
  reference?: string;
  /** Couleur dans le schéma (`#rrggbb`) ; à défaut, celle de son `id`. */
  color?: string;
  /** Sprite : emprise vue de face (orienté vers le bas), en cases. */
  size?: { columns: number; rows: number };
  /**
   * Sprite : planche générée, du catalogue du scénario. 2 × 2 vues, dans
   * l’ordre de `facings`, sur fond magenta.
   */
  sprite?: string;
}
/** Côté de la carte vers lequel un sprite est tourné ; ordre de sa planche. */
export const facings = ["down", "right", "up", "left"] as const;
export type Facing = (typeof facings)[number];
/** Colonnes ou rangées d’un sprite, au plus. */
export const maxSpriteSize = 3;
/**
 * Exemplaire d’un élément sprite posé par sa case en haut à gauche ; tourné à
 * droite ou à gauche, il échange colonnes et rangées.
 */
export interface MapPiece {
  element: number;
  x: number;
  y: number;
  facing: Facing;
}
/** Emprise d’un sprite posé, selon son orientation. */
export const pieceSize = (
  size: { columns: number; rows: number } | undefined,
  facing: Facing,
): [number, number] => {
  const { columns, rows } = size ?? { columns: 1, rows: 1 };
  return facing === "down" || facing === "up"
    ? [columns, rows]
    : [rows, columns];
};
/**
 * Sprite de décor posé par-dessus le rendu (apps/web/src/features/map-maker/
 * decor.ts) : planche et identifiant du sprite dans la bibliothèque.
 */
export interface MapSprite {
  sheet: string;
  item: string;
  x: number;
  y: number;
}
/** Porte, sur une case : `item` sans orientation ni état (`door-service`). */
export interface MapDoor extends MapSprite {
  open: boolean;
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
  /** Images du lieu (style, matériaux, ambiance), envoyées au rendu. */
  references: string[];
  columns: number;
  rows: number;
  elements: MapElement[];
  /** Ligne par ligne, du fond vers l’avant : `columns × rows` cases. */
  cells: MapCell[];
  /** Image rendue d’après le schéma, du catalogue du scénario. */
  render?: string;
  /** Placement initial, une case chacun. */
  tokens: MapToken[];
  /** Une porte par case au plus. */
  doors: MapDoor[];
  /** Objets, posés par leur case en haut à gauche. */
  props: MapSprite[];
  /** Sprites générés pour ce niveau, posés comme les objets. */
  pieces: MapPiece[];
}

export type Scene =
  /** Une scène libre se montre comme un seul plan : sa couverture. */
  | (SceneBase & { kind: "free"; caption?: Caption })
  | (SceneBase & { kind: "map" })
  | (SceneBase & {
      kind: "combat";
      /** Dans l’ordre choisi par le MJ. */
      levels: MapLevel[];
    })
  | (SceneBase & {
      kind: "cinematic";
      /** Plans que le MJ montre aux joueurs, dans l’ordre de préparation. */
      shots: Shot[];
      /** Dans l’ordre de leur début. */
      subtitles: Subtitle[];
      /**
       * Les plans se suivent à l’horloge ; sinon, l’horloge attend la fin de
       * chaque plan que le MJ passe au suivant.
       */
      autoplay: boolean;
      /** Après le dernier plan, la cinématique reprend au premier. */
      loop: boolean;
      /**
       * Éditeur : saisie depuis le début du plan précédent ou depuis celui
       * de la cinématique. Les autres plans gardent leur début.
       */
      relativeTiming: boolean;
    });

/** Ensemble ordonné de scènes ; le titre peut rester vide. */
export interface Chapter {
  id: string;
  title: string;
  scenes: Scene[];
}

/** Objet JS simple, enregistré en Codec ; chapitres et scènes dans l’ordre choisi par le MJ. */
export interface Scenario {
  schemaVersion: 22;
  title: string;
  /** Image de bannière, très large, montrée aussi dans la liste des scénarios. */
  banner?: string;
  /** Résumé du scénario, pour le MJ. */
  summary?: string;
  chapters: Chapter[];
}

/** Toutes les scènes du scénario, chapitre après chapitre. */
export const scenesOf = (scenario: Scenario): Scene[] =>
  scenario.chapters.flatMap(({ scenes }) => scenes);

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
const levelV13Fields = {
  ...levelV6Fields,
  references: array("string"),
  elements: array(
    object({ id: "uint", name: "string", reference: optional("string") }),
  ),
  tokens,
} as const;
const scenesV13 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: v12Fields,
      map: v12Fields,
      combat: { ...v12Fields, levels: array(object(levelV13Fields)) },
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
const elementFields = {
  id: "uint",
  name: "string",
  reference: optional("string"),
} as const;
const levelV14Fields = {
  ...levelV13Fields,
  elements: array(
    union({
      tagName: "kind",
      tagType: "string",
      variants: {
        object: elementFields,
        wall: elementFields,
        door: elementFields,
        liquid: elementFields,
        floor: elementFields,
      } satisfies Record<Exclude<ElementKind, "sprite">, object>,
    }),
  ),
} as const;
const scenesV14 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: v12Fields,
      map: v12Fields,
      combat: { ...v12Fields, levels: array(object(levelV14Fields)) },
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
const caption = optional(object({ text: "string", players: "boolean" }));
const scenesV17 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: { ...v12Fields, caption },
      map: v12Fields,
      combat: { ...v12Fields, levels: array(object(levelV14Fields)) },
      cinematic: {
        ...v12Fields,
        ...playback,
        shots: array(
          union({
            tagName: "kind",
            tagType: "string",
            variants: {
              image: {
                ...imageShotV11,
                ...fades,
                vignette: "boolean",
                caption,
              },
              video: { ...videoShot, ...fades, vignette: "boolean", caption },
            },
          }),
        ),
      },
    } satisfies Record<SceneKind, object>,
  }),
);
const sprite = {
  sheet: "string",
  item: "string",
  x: "uint",
  y: "uint",
} as const;
const levelV18Fields = {
  ...levelV13Fields,
  elements: array(
    union({
      tagName: "kind",
      tagType: "string",
      variants: {
        object: { ...elementFields, color: optional("string") },
        wall: { ...elementFields, color: optional("string") },
        door: { ...elementFields, color: optional("string") },
        liquid: { ...elementFields, color: optional("string") },
        floor: { ...elementFields, color: optional("string") },
      } satisfies Record<Exclude<ElementKind, "sprite">, object>,
    }),
  ),
  doors: array(object({ ...sprite, open: "boolean" })),
  props: array(object(sprite)),
} as const;
const scenesV18 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: { ...v12Fields, caption },
      map: v12Fields,
      combat: { ...v12Fields, levels: array(object(levelV18Fields)) },
      cinematic: {
        ...v12Fields,
        ...playback,
        shots: array(
          union({
            tagName: "kind",
            tagType: "string",
            variants: {
              image: {
                ...imageShotV11,
                ...fades,
                vignette: "boolean",
                caption,
              },
              video: { ...videoShot, ...fades, vignette: "boolean", caption },
            },
          }),
        ),
      },
    } satisfies Record<SceneKind, object>,
  }),
);
const elementV19 = {
  ...elementFields,
  color: optional("string"),
  size: optional(object({ columns: "uint", rows: "uint" })),
  sprite: optional("string"),
} as const;
const levelV19Fields = {
  ...levelV18Fields,
  elements: array(
    union({
      tagName: "kind",
      tagType: "string",
      variants: {
        object: elementV19,
        wall: elementV19,
        door: elementV19,
        liquid: elementV19,
        floor: elementV19,
        sprite: elementV19,
      } satisfies Record<ElementKind, object>,
    }),
  ),
  pieces: array(
    object({ element: "uint", x: "uint", y: "uint", facing: "string" }),
  ),
} as const;
const scenesV19 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: { ...v12Fields, caption },
      map: v12Fields,
      combat: { ...v12Fields, levels: array(object(levelV19Fields)) },
      cinematic: {
        ...v12Fields,
        ...playback,
        shots: array(
          union({
            tagName: "kind",
            tagType: "string",
            variants: {
              image: {
                ...imageShotV11,
                ...fades,
                vignette: "boolean",
                caption,
              },
              video: { ...videoShot, ...fades, vignette: "boolean", caption },
            },
          }),
        ),
      },
    } satisfies Record<SceneKind, object>,
  }),
);
const timedEffect = {
  id: "string",
  at: "float64",
  duration: "float64",
} as const;
const effects = optional(
  array(
    union({
      tagName: "kind",
      tagType: "string",
      variants: {
        shake: { id: "string", intensity: "uint", frequency: "float64" },
        tv: { id: "string", intensity: "uint", frequency: "float64" },
        steps: { id: "string", rate: "float64" },
        punch: {
          id: "string",
          at: "float64",
          every: "float64",
          strength: "uint",
        },
        flash: { ...timedEffect, color: "string" },
        flare: { ...timedEffect, color: "string" },
        quake: { ...timedEffect, intensity: "uint" },
        zap: timedEffect,
        signalLoss: timedEffect,
        tvOff: timedEffect,
      },
    }),
  ),
);
// Durées des images et des étapes de caméra au millième : `float64`.
const imageShotV20 = {
  id: "string",
  asset: "string",
  camera: optional(
    object({
      from: framing,
      steps: array(
        object({ x: "uint", y: "uint", zoom: "uint", seconds: "float64" }),
      ),
    }),
  ),
  seconds: "float64",
} as const;
const scenesV20 = array(
  union({
    tagName: "kind",
    tagType: "string",
    variants: {
      free: { ...v12Fields, caption },
      map: v12Fields,
      combat: { ...v12Fields, levels: array(object(levelV19Fields)) },
      cinematic: {
        ...v12Fields,
        ...playback,
        shots: array(
          union({
            tagName: "kind",
            tagType: "string",
            variants: {
              image: {
                ...imageShotV20,
                ...fades,
                vignette: "boolean",
                caption,
                effects,
              },
              video: {
                ...videoShot,
                ...fades,
                vignette: "boolean",
                caption,
                effects,
              },
            },
          }),
        ),
      },
    } satisfies Record<SceneKind, object>,
  }),
);
const timing = { relativeTiming: "boolean" } as const;
const effectTiming = {
  id: "string",
  at: "float64",
  duration: optional("float64"),
} as const;
const effectsV22 = optional(
  array(
    union({
      tagName: "kind",
      tagType: "string",
      variants: {
        shake: { ...effectTiming, intensity: "uint", frequency: "float64" },
        tv: { ...effectTiming, intensity: "uint", frequency: "float64" },
        steps: { ...effectTiming, rate: "float64" },
        punch: { ...effectTiming, every: "float64", strength: "uint" },
        flash: { ...effectTiming, color: "string" },
        flare: { ...effectTiming, color: "string" },
        quake: { ...effectTiming, intensity: "uint" },
        zap: effectTiming,
        signalLoss: effectTiming,
        tvOff: effectTiming,
      },
    }),
  ),
);
const scenesWithTiming = <E extends typeof effects | typeof effectsV22>(
  effects: E,
) =>
  array(
    union({
      tagName: "kind",
      tagType: "string",
      variants: {
        free: { ...v12Fields, caption },
        map: v12Fields,
        combat: { ...v12Fields, levels: array(object(levelV19Fields)) },
        cinematic: {
          ...v12Fields,
          ...playback,
          ...timing,
          subtitles: array(
            object({
              id: "string",
              start: "float64",
              seconds: "float64",
              speaker: optional("string"),
              text: "string",
              players: "boolean",
            }),
          ),
          shots: array(
            union({
              tagName: "kind",
              tagType: "string",
              variants: {
                image: {
                  ...imageShotV20,
                  ...fades,
                  vignette: "boolean",
                  effects,
                },
                video: {
                  ...videoShot,
                  seconds: "float64",
                  ...fades,
                  vignette: "boolean",
                  effects,
                },
              },
            }),
          ),
        },
      } satisfies Record<SceneKind, object>,
    }),
  );
const scenesV21 = scenesWithTiming(effects);
const scenesV22 = scenesWithTiming(effectsV22);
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
    13: { title: "string", banner: optional("string"), scenes: scenesV13 },
    14: { title: "string", banner: optional("string"), scenes: scenesV14 },
    15: {
      title: "string",
      banner: optional("string"),
      summary: optional("string"),
      scenes: scenesV14,
    },
    16: {
      title: "string",
      banner: optional("string"),
      summary: optional("string"),
      chapters: array(
        object({ id: "string", title: "string", scenes: scenesV14 }),
      ),
    },
    17: {
      title: "string",
      banner: optional("string"),
      summary: optional("string"),
      chapters: array(
        object({ id: "string", title: "string", scenes: scenesV17 }),
      ),
    },
    18: {
      title: "string",
      banner: optional("string"),
      summary: optional("string"),
      chapters: array(
        object({ id: "string", title: "string", scenes: scenesV18 }),
      ),
    },
    19: {
      title: "string",
      banner: optional("string"),
      summary: optional("string"),
      chapters: array(
        object({ id: "string", title: "string", scenes: scenesV19 }),
      ),
    },
    20: {
      title: "string",
      banner: optional("string"),
      summary: optional("string"),
      chapters: array(
        object({ id: "string", title: "string", scenes: scenesV20 }),
      ),
    },
    21: {
      title: "string",
      banner: optional("string"),
      summary: optional("string"),
      chapters: array(
        object({ id: "string", title: "string", scenes: scenesV21 }),
      ),
    },
    22: {
      title: "string",
      banner: optional("string"),
      summary: optional("string"),
      chapters: array(
        object({ id: "string", title: "string", scenes: scenesV22 }),
      ),
    },
  },
});
/** Encode sans valider : `encodeScenario` valide d’abord. Exporté pour les tests. */
export const scenarioCodec = createCodec(scenarioSchema);
type Stored = InferType<typeof scenarioSchema>;
// Les interfaces explicites restent lisibles depuis le projet du Worker.
true satisfies Scenario extends Stored ? true : never;

const uuid = /^[0-9a-f-]{36}$/;
// `stableIdPattern` de shared/ids, que le projet du Worker n’inclut pas.
const stableId = /^[a-z0-9]+(?:[./:-][a-z0-9]+)*$/;
const spriteId = /^[a-z0-9]+(?:-[a-z0-9]+){0,7}$/;
const checkId = (id: string, what: string) => {
  if (!uuid.test(id)) throw new Error(`${what} ${id} : identifiant invalide`);
};
const checkRange = (value: number, min: number, max: number, what: string) => {
  if (value < min || value > max)
    throw new Error(`${what} : ${value} hors de ${min}–${max}`);
};

function checkCaption(caption: Caption | undefined) {
  if (caption) checkRange(caption.text.length, 1, maxCaption, "Sous-titre");
}

function validateSubtitles(subtitles: Subtitle[], scene: string) {
  checkRange(subtitles.length, 0, maxSubtitles, `Sous-titres de ${scene}`);
  for (const subtitle of subtitles) {
    checkId(subtitle.id, "Sous-titre");
    // Vide juste après son ajout : il n’affiche rien.
    checkRange(subtitle.text.length, 0, maxCaption, "Sous-titre");
    if (subtitle.speaker !== undefined)
      checkRange(subtitle.speaker.length, 1, maxSpeaker, "Personne qui parle");
    checkRange(subtitle.start, 0, maxCinematicSeconds, "Début du sous-titre");
    checkRange(
      subtitle.seconds,
      minShotSeconds,
      maxShotSeconds,
      "Durée du sous-titre",
    );
  }
  assertUniqueIds(subtitles, `sous-titres de ${scene}`);
}

function validateEffects({ effects, id: shot, seconds }: Shot) {
  if (!effects) return;
  checkRange(effects.length, 0, maxShotEffects, `Effets du plan ${shot}`);
  for (const effect of effects) {
    checkId(effect.id, "Effet");
    checkRange(
      effect.at,
      0,
      remainingSeconds(seconds, minShotSeconds),
      "Départ de l’effet",
    );
    if (effect.duration !== undefined)
      checkRange(
        effect.duration,
        minShotSeconds,
        remainingSeconds(seconds, effect.at),
        "Durée de l’effet",
      );
    for (const [key, value] of Object.entries(effect)) {
      if (key === "id" || key === "kind" || key === "at" || key === "duration")
        continue;
      if (key === "color") {
        if (!/^#[0-9a-f]{6}$/i.test(value as string))
          throw new Error(`Effet ${effect.id} : couleur invalide`);
        continue;
      }
      const [min, max] = effectBounds[key as EffectParam];
      checkRange(value as number, min, max, `Effet ${effect.kind} ${key}`);
    }
  }
  assertUniqueIds(effects, `plan ${shot}`);
}

function validateLevel(level: MapLevel): void {
  checkId(level.id, "Niveau");
  if (level.render !== undefined) checkId(level.render, "Rendu");
  checkRange(level.references.length, 0, maxLevelReferences, "Références");
  for (const reference of level.references) checkId(reference, "Référence");
  if (new Set(level.references).size !== level.references.length)
    throw new Error(`Niveau ${level.id} : référence en double`);
  checkRange(level.columns, 1, maxMapSize, "Colonnes");
  checkRange(level.rows, 1, maxMapSize, "Lignes");
  if (level.cells.length !== level.columns * level.rows)
    throw new Error(
      `Niveau ${level.id} : ${level.cells.length} cases pour ${level.columns} × ${level.rows}`,
    );
  const elements = new Set<number>();
  for (const { id, reference, color, size, sprite } of level.elements) {
    checkRange(id, 1, maxMapElements, "Élément");
    if (size) {
      checkRange(size.columns, 1, maxSpriteSize, "Colonnes du sprite");
      checkRange(size.rows, 1, maxSpriteSize, "Rangées du sprite");
    }
    if (sprite !== undefined) checkId(sprite, "Sprite");
    if (color !== undefined && !/^#[0-9a-f]{6}$/i.test(color))
      throw new Error(`Élément ${id} : couleur invalide`);
    if (reference !== undefined) checkId(reference, "Référence");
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
  // Les planches de décor vivent hors du paquet : leur existence n’est pas
  // vérifiée ici, un sprite inconnu n’est simplement pas dessiné.
  const doors = new Set<number>();
  for (const sprite of [...level.doors, ...level.props]) {
    checkRange(sprite.x, 0, level.columns - 1, "Décor x");
    checkRange(sprite.y, 0, level.rows - 1, "Décor y");
    if (!spriteId.test(sprite.sheet) || !spriteId.test(sprite.item))
      throw new Error(`Niveau ${level.id} : sprite invalide`);
  }
  for (const { x, y } of level.doors) {
    if (doors.has(y * level.columns + x))
      throw new Error(`Niveau ${level.id} : deux portes sur une case`);
    doors.add(y * level.columns + x);
  }
  checkRange(level.props.length, 0, level.columns * level.rows, "Objets");
  checkRange(level.pieces.length, 0, level.columns * level.rows, "Sprites");
  for (const { element, x, y, facing } of level.pieces) {
    const found = level.elements.find(({ id }) => id === element);
    if (found?.kind !== "sprite")
      throw new Error(`Niveau ${level.id} : sprite ${element} inconnu`);
    if (!facings.includes(facing))
      throw new Error(`Niveau ${level.id} : orientation ${facing} inconnue`);
    const [w, h] = pieceSize(found.size, facing);
    checkRange(x, 0, level.columns - w, "Sprite x");
    checkRange(y, 0, level.rows - h, "Sprite y");
  }
}

export function validateScenario(scenario: Scenario): void {
  validateSchema(scenarioSchema, scenario);
  if (scenario.schemaVersion !== 22) throw new Error("Version de scénario");
  if (scenario.banner) checkId(scenario.banner, "Bannière");
  for (const chapter of scenario.chapters) checkId(chapter.id, "Chapitre");
  assertUniqueIds(scenario.chapters, "chapters");
  for (const scene of scenesOf(scenario)) {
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
    if (scene.kind === "free") checkCaption(scene.caption);
    if (scene.kind !== "cinematic") continue;
    validateSubtitles(scene.subtitles, scene.id);
    for (const shot of scene.shots) {
      checkId(shot.id, "Plan");
      checkId(shot.asset, "Média");
      checkRange(shot.fadeIn, 0, maxFade, "Fondu d’entrée");
      checkRange(shot.fadeOut, 0, maxFade, "Fondu de sortie");
      checkRange(shot.seconds, minShotSeconds, maxShotSeconds, "Durée du plan");
      validateEffects(shot);
      if (shot.kind !== "image" || !shot.camera) continue;
      const { from, steps } = shot.camera;
      checkRange(steps.length, 1, maxCameraSteps, "Étapes de caméra");
      for (const { x, y, zoom } of [from, ...steps]) {
        checkRange(x, 0, 100, "Caméra x");
        checkRange(y, 0, 100, "Caméra y");
        checkRange(zoom, 100, 400, "Zoom");
      }
      for (const [index, { seconds }] of steps.entries()) {
        if (seconds === 0 && index === steps.length - 1) continue;
        checkRange(seconds, minShotSeconds, maxShotSeconds, "Durée de caméra");
      }
    }
    assertUniqueIds(scene.shots, `scène ${scene.id}`);
  }
  assertUniqueIds(scenesOf(scenario), "scenes");
}

export type MediaKind = "image" | "video" | "audio";
/** Médias référencés par le scénario, avec le type qu’attend chaque usage. */
export function mediaUses(
  scenario: Scenario,
): { asset: string; kind: MediaKind }[] {
  const uses: { asset: string; kind: MediaKind }[] = [];
  if (scenario.banner) uses.push({ asset: scenario.banner, kind: "image" });
  for (const scene of scenesOf(scenario)) {
    if (scene.cover) uses.push({ asset: scene.cover, kind: "image" });
    if (scene.ambience) uses.push({ asset: scene.ambience, kind: "audio" });
    for (const asset of scene.playlist) uses.push({ asset, kind: "audio" });
    if (scene.kind === "cinematic")
      for (const { asset, kind } of scene.shots) uses.push({ asset, kind });
    if (scene.kind === "combat")
      for (const level of scene.levels) {
        const images = [
          level.render,
          ...level.references,
          ...level.elements.flatMap(({ reference, sprite }) => [
            reference,
            sprite,
          ]),
        ];
        for (const asset of images)
          if (asset) uses.push({ asset, kind: "image" });
      }
  }
  return uses;
}

export function encodeScenario(scenario: Scenario): Uint8Array<ArrayBuffer> {
  validateScenario(scenario);
  return scenarioCodec.encode(scenario);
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
  stored: Exclude<
    Stored,
    {
      schemaVersion:
        9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22;
    }
  >,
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
function toV11(
  stored: Exclude<
    Stored,
    { schemaVersion: 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 }
  >,
): StoredV11 {
  if (stored.schemaVersion === 11) return stored;
  const old =
    stored.schemaVersion === 9 || stored.schemaVersion === 10
      ? stored
      : toV8(stored);
  const shot = (old: OldShot) => {
    const current = { ...shotDefaults, ...old };
    if (current.kind === "video") return current;
    const { camera, ...image } = current;
    return {
      ...image,
      seconds: shotSeconds,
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

type StoredV12 = Extract<Stored, { schemaVersion: 12 }>;
/**
 * Avant la v12, la playlist démarre seule et boucle toujours : elle garde ce
 * comportement.
 */
function toV12(
  stored: Exclude<
    Stored,
    { schemaVersion: 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 }
  >,
): StoredV12 {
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

type StoredV13 = Extract<Stored, { schemaVersion: 13 }>;
/** Avant la v13, un niveau de combat n’a pas d’images de référence. */
function toV13(
  stored: Exclude<
    Stored,
    { schemaVersion: 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 }
  >,
): StoredV13 {
  if (stored.schemaVersion === 13) return stored;
  const old = toV12(stored);
  return {
    ...old,
    schemaVersion: 13,
    scenes: old.scenes.map((scene) =>
      scene.kind === "combat"
        ? {
            ...scene,
            levels: scene.levels.map((level) => ({ ...level, references: [] })),
          }
        : scene,
    ),
  };
}

type StoredV14 = Extract<Stored, { schemaVersion: 14 }>;
/** Avant la v14, un élément n’a pas de type : c’est un objet. */
function toV14(
  stored: Exclude<
    Stored,
    { schemaVersion: 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 }
  >,
): StoredV14 {
  if (stored.schemaVersion === 14) return stored;
  const old = toV13(stored);
  return {
    ...old,
    schemaVersion: 14,
    scenes: old.scenes.map((scene) =>
      scene.kind === "combat"
        ? {
            ...scene,
            levels: scene.levels.map((level) => ({
              ...level,
              elements: level.elements.map((element) => ({
                ...element,
                kind: "object" as const,
              })),
            })),
          }
        : scene,
    ),
  };
}

type StoredV15 = Extract<Stored, { schemaVersion: 15 }>;
/** Avant la v15, un scénario n’a pas de résumé. */
function toV15(
  stored: Exclude<Stored, { schemaVersion: 16 | 17 | 18 | 19 | 20 | 21 | 22 }>,
): StoredV15 {
  if (stored.schemaVersion === 15) return stored;
  return { ...toV14(stored), schemaVersion: 15 };
}

type StoredV16 = Extract<Stored, { schemaVersion: 16 }>;
/**
 * Avant la v16, les scènes ne sont pas groupées : elles forment un chapitre
 * sans titre, identifié par sa première scène pour que le décodage reste
 * déterministe.
 */
function toV16(
  stored: Exclude<Stored, { schemaVersion: 17 | 18 | 19 | 20 | 21 | 22 }>,
): StoredV16 {
  if (stored.schemaVersion === 16) return stored;
  const { scenes, ...old } = toV15(stored);
  return {
    ...old,
    schemaVersion: 16,
    chapters: scenes[0] ? [{ id: scenes[0].id, title: "", scenes }] : [],
  };
}

type StoredV17 = Extract<Stored, { schemaVersion: 17 }>;
/** Avant la v17, ni les plans ni les scènes libres n’ont de sous-titre. */
function toV17(
  stored: Exclude<Stored, { schemaVersion: 18 | 19 | 20 | 21 | 22 }>,
): StoredV17 {
  if (stored.schemaVersion === 17) return stored;
  return { ...toV16(stored), schemaVersion: 17 };
}

type StoredV18 = Extract<Stored, { schemaVersion: 18 }>;
/** Avant la v18, les niveaux n’ont ni portes ni objets de décor. */
function toV18(
  stored: Exclude<Stored, { schemaVersion: 19 | 20 | 21 | 22 }>,
): StoredV18 {
  if (stored.schemaVersion === 18) return stored;
  const old = toV17(stored);
  return {
    ...old,
    schemaVersion: 18,
    chapters: old.chapters.map((chapter) => ({
      ...chapter,
      scenes: chapter.scenes.map((scene) =>
        scene.kind === "combat"
          ? {
              ...scene,
              levels: scene.levels.map((level) => ({
                ...level,
                doors: [],
                props: [],
              })),
            }
          : scene,
      ),
    })),
  };
}

type StoredV19 = Extract<Stored, { schemaVersion: 19 }>;
/** Avant la v19, les niveaux n’ont pas de sprites générés. */
function toV19(
  stored: Exclude<Stored, { schemaVersion: 20 | 21 | 22 }>,
): StoredV19 {
  if (stored.schemaVersion === 19) return stored;
  const old = toV18(stored);
  return {
    ...old,
    schemaVersion: 19,
    chapters: old.chapters.map((chapter) => ({
      ...chapter,
      scenes: chapter.scenes.map((scene) =>
        scene.kind === "combat"
          ? {
              ...scene,
              levels: scene.levels.map((level) => ({ ...level, pieces: [] })),
            }
          : scene,
      ),
    })),
  };
}

type StoredV20 = Extract<Stored, { schemaVersion: 20 }>;
/**
 * Avant la v20, un plan n’a pas d’effets, et ses durées d’affichage et de
 * caméra sont des secondes entières : elles restent les mêmes.
 */
function toV20(stored: Exclude<Stored, { schemaVersion: 21 | 22 }>): StoredV20 {
  if (stored.schemaVersion === 20) return stored;
  return { ...toV19(stored), schemaVersion: 20 };
}

type StoredV21 = Extract<Stored, { schemaVersion: 21 }>;
/**
 * Avant la v21, une image dure le temps de sa caméra, sinon son affichage ;
 * une vidéo dure jusqu’à sa fin, inconnue ici : elle reçoit `shotSeconds`. Le
 * sous-titre d’un plan devient un sous-titre de la cinématique, sur tout le
 * temps du plan, avec l’ID du plan. Les débuts se saisissent en absolu.
 */
function toV21(stored: Exclude<Stored, { schemaVersion: 22 }>): StoredV21 {
  if (stored.schemaVersion === 21) return stored;
  const old = toV20(stored);
  return {
    ...old,
    schemaVersion: 21,
    chapters: old.chapters.map((chapter) => ({
      ...chapter,
      scenes: chapter.scenes.map((scene) => {
        if (scene.kind !== "cinematic") return scene;
        const { shots: oldShots, ...rest } = scene;
        const shots = oldShots.map(({ caption, ...shot }) => {
          const seconds =
            shot.kind === "video"
              ? shotSeconds
              : shot.camera
                ? Math.round(cameraSeconds(shot.camera) * 1000) / 1000
                : shot.seconds;
          return { ...shot, seconds: Math.min(seconds, maxShotSeconds) };
        });
        const starts = shotStarts(shots);
        const subtitles = oldShots.flatMap(({ caption, id }, index) =>
          caption
            ? [
                {
                  id,
                  start: Math.min(starts[index]!, maxCinematicSeconds),
                  seconds: shots[index]!.seconds,
                  ...caption,
                },
              ]
            : [],
        );
        return { ...rest, shots, subtitles, relativeTiming: false };
      }),
    })),
  };
}

/** Les effets sans durée en v20/v21 vont jusqu’à la fin du plan. */
function migrate(stored: Stored): Scenario {
  if (stored.schemaVersion === 22) return stored as Scenario;
  const old = toV21(stored);
  for (const chapter of old.chapters)
    for (const scene of chapter.scenes) {
      if (scene.kind !== "cinematic") continue;
      for (const shot of scene.shots)
        for (const effect of shot.effects ?? []) {
          const timed =
            "at" in effect ? effect : Object.assign(effect, { at: 0 });
          fitEffect(timed, shot.seconds);
        }
    }
  return { ...old, schemaVersion: 22 } as Scenario;
}

/** Refuse tout contenu tronqué, prolongé ou invalide. */
export function decodeScenario(bytes: Uint8Array): Scenario {
  const decoder = createDecoder(bytes);
  const stored = scenarioCodec.decode(decoder);
  if (decoder.pos !== bytes.length)
    throw new Error("Octets supplémentaires après le scénario");
  // Le type de scène est vérifié par validateSchema.
  const scenario = migrate(stored);
  validateScenario(scenario);
  return scenario;
}
