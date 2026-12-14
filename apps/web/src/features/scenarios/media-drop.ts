import { referenceTypes } from "../../../../../packages/game/src/scenario";
import { shelfFamily, type Shelf } from "./library";

export type MediaSlot =
  | "plans"
  | "shotImage"
  | "music"
  | "ambience"
  | "cover"
  | "banner"
  | "reference";

const audioTypes = [
  "audio/mpeg",
  "audio/ogg",
  "audio/wav",
  "audio/mp4",
  "audio/aac",
  "audio/flac",
  "audio/webm",
];
const imageTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
];

export const acceptedTypes: Record<MediaSlot, string[]> = {
  cover: imageTypes,
  banner: imageTypes,
  // Images de référence d’un rendu de carte : formats de l’API d’images.
  reference: referenceTypes,
  plans: [...imageTypes, "video/mp4", "video/webm"],
  shotImage: imageTypes,
  music: audioTypes,
  ambience: audioTypes,
};

/** Dossier d’un fichier déposé directement sur une scène, selon sa place. */
export const slotFolders: Record<MediaSlot, string> = {
  cover: "Couvertures",
  banner: "Bannières",
  reference: "Références",
  plans: "Cinématiques",
  shotImage: "Cinématiques",
  music: "Musiques",
  ambience: "Ambiances",
};

/**
 * Rayon où s’ouvre la médiathèque pour une place ; les autres rayons
 * compatibles restent à un clic. Les plans s’ouvrent sur images et vidéos.
 */
export const slotShelves: Record<MediaSlot, Shelf | undefined> = {
  cover: "image",
  banner: "image",
  reference: "image",
  plans: undefined,
  shotImage: "image",
  music: "music",
  ambience: "sound",
};

/** Le rayon peut restreindre les formats du champ, jamais les élargir. */
export function catalogDestination(
  slot?: MediaSlot,
  shelf?: Shelf,
  folder?: string,
) {
  const types = slot
    ? acceptedTypes[slot]
    : [...acceptedTypes.plans, ...acceptedTypes.music];
  return {
    folder: folder ?? (slot ? slotFolders[slot] : "À ranger"),
    sound: shelf ? shelf === "sound" : slot === "ambience",
    types: shelf
      ? types.filter((type) => type.startsWith(shelfFamily(shelf) + "/"))
      : types,
  };
}

/** Un lot mixte donne lieu à un seul avertissement, sans perdre les fichiers valides. */
export function catalogFiles(files: readonly File[], types: readonly string[]) {
  const accepted: File[] = [];
  const rejected: File[] = [];
  for (const file of files) {
    if (types.includes(file.type)) accepted.push(file);
    else rejected.push(file);
  }
  return { accepted, rejected };
}

// Seuls les types sont lisibles pendant dragover ; la valeur (ID du média)
// devient lisible au drop. Le type identifie donc le scénario et la cible.
export const catalogDragType = (scenarioId: string, slot: MediaSlot) =>
  `application/x-red-in-the-shadows-${scenarioId}-${slot}`;

export function fileIssue(
  slot: Exclude<MediaSlot, "shotImage">,
  files: readonly Pick<File, "type">[],
) {
  if (
    (slot === "cover" || slot === "banner") &&
    (files.length > 1 || files.some((file) => !imageTypes.includes(file.type)))
  )
    return `Choisis une seule image pour la ${slot === "cover" ? "couverture" : "bannière"}.`;
  if (files.some((file) => !acceptedTypes[slot].includes(file.type)))
    return slot === "plans"
      ? "Choisis des images ou des vidéos dans un format accepté."
      : "Choisis un fichier audio dans un format accepté.";
}
