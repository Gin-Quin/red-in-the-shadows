import { $, For, If } from "@gin-quin/voby";
import {
  mediaUses,
  type Scenario,
} from "../../../../../packages/game/src/scenario";

import { confirmAction } from "../../components/confirm";
import { acceptedTypes, catalogDragType } from "./media-drop";

/** Entrée du catalogue de médias d’un scénario (D1), fichier dans R2. */
export interface Media {
  id: string;
  name: string;
  type: string;
  size: number;
}

export const mediaUrl = (scenarioId: string, asset: string) =>
  `/api/scenarios/${scenarioId}/assets/${asset}`;

/** Envois en cours, toutes pages confondues. */
export const uploading = $(0);

/** Envoie un fichier dans le catalogue du scénario ; alerte en cas d’échec. */
export async function uploadMedia(
  scenarioId: string,
  media: Media[],
  file: File,
): Promise<Media | undefined> {
  uploading(uploading() + 1);
  try {
    const response = await fetch(`/api/scenarios/${scenarioId}/assets`, {
      method: "POST",
      headers: {
        "Content-Type": file.type,
        "X-File-Name": encodeURIComponent(file.name),
      },
      body: file,
    });
    const body = (await response.json().catch(() => ({}))) as Media & {
      error?: string;
    };
    if (response.ok) {
      media.push(body);
      return body;
    }
    alert(`${file.name} : ${body.error ?? "envoi impossible"}.`);
  } catch {
    alert(`${file.name} : envoi impossible. Réessaie dans un instant.`);
  } finally {
    uploading(uploading() - 1);
  }
}

const ACCEPT = [...acceptedTypes.plans, ...acceptedTypes.music].join(",");
const TYPE_LABELS: Record<string, string> = {
  image: "Image",
  video: "Vidéo",
  audio: "Son",
};
const megabytes = (size: number) =>
  `${(size / 1_000_000).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} Mo`;

/**
 * Médias du scénario. Supprimer un média le retire des scènes, enregistre le
 * scénario, puis l’efface du catalogue et de R2.
 */
export function MediaCatalog({
  scenarioId,
  scenario,
  media,
  changed,
  flush,
}: {
  scenarioId: string;
  scenario: Scenario;
  media: Media[];
  changed: () => void;
  /** Enregistre tout de suite ; `false` si l’enregistrement échoue. */
  flush: () => Promise<boolean>;
}) {
  async function remove(item: Media) {
    const uses = mediaUses(scenario).filter(
      ({ asset }) => asset === item.id,
    ).length;
    const question = uses
      ? `« ${item.name} » est utilisé ${uses} fois dans le scénario ; il en sera retiré. Le supprimer définitivement ?`
      : `Supprimer définitivement « ${item.name} » ?`;
    if (!(await confirmAction(question, "Supprimer"))) return;
    if (uses) {
      if (scenario.banner === item.id) scenario.banner = undefined;
      for (const scene of scenario.scenes) {
        if (scene.cover === item.id) scene.cover = undefined;
        scene.playlist = scene.playlist.filter((asset) => asset !== item.id);
        if (scene.kind !== "cinematic") continue;
        scene.shots = scene.shots.filter(({ asset }) => asset !== item.id);
      }
      changed();
    }
    const response =
      (await flush()) &&
      (await fetch(mediaUrl(scenarioId, item.id), { method: "DELETE" }).catch(
        () => undefined,
      ));
    if (!response || !response.ok)
      return alert("Suppression impossible. Réessaie dans un instant.");
    media.splice(
      media.findIndex(({ id }) => id === item.id),
      1,
    );
  }

  const dropping = $(false);
  const upload = async (files: File[]) => {
    for (const file of files) await uploadMedia(scenarioId, media, file);
  };

  return (
    <>
      <h3>Médias du scénario</h3>
      <ul class="media-list">
        <For values={() => media}>
          {(item) => (
            <li>
              <div
                class="media-drag"
                draggable={true}
                title={`Glisser « ${item.name} » vers une tuile`}
                onDragStart={(event) => {
                  const data = event.dataTransfer;
                  if (!data) return;
                  data.effectAllowed = "copy";
                  const slot = item.type.startsWith("audio/")
                    ? "music"
                    : "plans";
                  data.setData(catalogDragType(scenarioId, slot), item.id);
                  if (acceptedTypes.cover.includes(item.type))
                    for (const slot of ["cover", "banner"] as const)
                      data.setData(catalogDragType(scenarioId, slot), item.id);
                }}
              >
                <span class="media-grip" aria-hidden="true">
                  ⠿
                </span>
                <span class="media-type">
                  {TYPE_LABELS[item.type.split("/")[0]!] ?? "Fichier"}
                </span>
                <span class="media-name" title={item.name}>
                  {item.name}
                </span>
                <span class="media-size">{megabytes(item.size)}</span>
              </div>
              <button
                class="link"
                type="button"
                title={`Supprimer ${item.name}`}
                onClick={() => remove(item)}
              >
                ✕
              </button>
            </li>
          )}
        </For>
      </ul>
      <label
        class="button ghost upload"
        data-drop={dropping}
        onDragOver={(event) => {
          // Seuls les fichiers externes : les médias du catalogue y sont déjà.
          if (!event.dataTransfer?.types.includes("Files")) return;
          event.preventDefault();
          event.dataTransfer.dropEffect = "copy";
          dropping(true);
        }}
        onDragLeave={(event) => {
          if (!(
            event.relatedTarget instanceof Node &&
            event.currentTarget.contains(event.relatedTarget)
          ))
            dropping(false);
        }}
        onDrop={(event) => {
          event.preventDefault();
          dropping(false);
          upload([...(event.dataTransfer?.files ?? [])]);
        }}
      >
        {() =>
          dropping() ? "Déposer les fichiers ici" : "+ Ajouter des médias"
        }
        <input
          type="file"
          accept={ACCEPT}
          multiple
          onChange={(event) => {
            const input = event.currentTarget;
            const files = [...(input.files ?? [])];
            input.value = "";
            upload(files);
          }}
        />
      </label>
      <If when={() => uploading() > 0}>
        <p class="hint" role="status">
          Envoi en cours…
        </p>
      </If>
    </>
  );
}
