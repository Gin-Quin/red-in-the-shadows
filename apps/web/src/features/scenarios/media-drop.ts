export type MediaSlot = "plans" | "music" | "cover" | "banner";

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
  plans: [...imageTypes, "video/mp4", "video/webm"],
  music: [
    "audio/mpeg",
    "audio/ogg",
    "audio/wav",
    "audio/mp4",
    "audio/aac",
    "audio/flac",
    "audio/webm",
  ],
};

// Seuls les types sont lisibles pendant dragover ; la valeur (ID du média)
// devient lisible au drop. Le type identifie donc le scénario et la cible.
export const catalogDragType = (scenarioId: string, slot: MediaSlot) =>
  `application/x-red-in-the-shadows-${scenarioId}-${slot}`;

export function fileIssue(
  slot: MediaSlot,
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
