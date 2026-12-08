import {
  $,
  For,
  If,
  useCleanup,
  useMemo,
  useEventListener,
  type Observable,
} from "@gin-quin/voby";
import {
  mediaUses,
  type Scenario,
} from "../../../../../packages/game/src/scenario";

import { LineIcon } from "../../components/LineIcon";
import { Select } from "../../components/Select";
import { confirmAction } from "../../components/confirm";
import {
  acceptedTypes,
  catalogDragType,
  filterMedia,
  type MediaSlot,
} from "./media-drop";
import { mediaHover, previewMedia } from "./media-hover";

/** Entrée du catalogue de médias d’un scénario (D1), fichier dans R2. */
export interface Media {
  id: string;
  name: string;
  type: string;
  size: number;
  /** Dossier de la médiathèque (sons) ; absent ou `null` à la racine. */
  folder?: string | null;
}

export interface MediaPicker {
  slot: MediaSlot;
  label: string;
  choose: (item: Media) => void;
}

export type OpenMediaPicker = (picker: MediaPicker) => void;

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

const families = [
  { type: "image", label: "Image", plural: "Images" },
  { type: "video", label: "Vidéo", plural: "Vidéos" },
  { type: "audio", label: "Son", plural: "Sons" },
];
/**
 * Dossiers créés mais encore vides, par scénario. Un dossier n’existe en base
 * qu’à travers ses médias.
 * ponytail: un dossier vide disparaît au rechargement ; une table dédiée s’il
 * doit survivre.
 */
const createdFolders: Record<string, Observable<string[]>> = {};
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
  picker,
  close,
}: {
  scenarioId: string;
  picker?: MediaPicker;
  close: () => void;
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
        if (scene.ambience === item.id) scene.ambience = undefined;
        if (scene.cover === item.id) scene.cover = undefined;
        scene.playlist = scene.playlist.filter((asset) => asset !== item.id);
        if (scene.kind === "combat")
          for (const level of scene.levels)
            if (level.render === item.id) level.render = undefined;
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

  /** Range un média ; revient en arrière si le serveur refuse. */
  async function move(item: Media, target: string | null) {
    const previous = item.folder ?? null;
    if (previous === target) return;
    item.folder = target;
    const response = await fetch(mediaUrl(scenarioId, item.id), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ folder: target }),
    }).catch(() => undefined);
    if (response?.ok) return;
    item.folder = previous;
    alert("Rangement impossible. Réessaie dans un instant.");
  }

  const query = $("");
  const filter = $("");
  const types = picker
    ? acceptedTypes[picker.slot]
    : [...acceptedTypes.plans, ...acceptedTypes.music];
  const filters = families.filter((family) =>
    types.some((type) => type.startsWith(family.type + "/")),
  );

  // Dossiers : seulement quand la médiathèque ne montre que des sons.
  const soundsOnly = () =>
    filter() === "audio" ||
    (filters.length === 1 && filters[0]!.type === "audio");
  const created = (createdFolders[scenarioId] ??= $<string[]>([]));
  const folders = useMemo(() =>
    [
      ...new Set([
        ...media.flatMap(({ folder }) => (folder ? [folder] : [])),
        ...created(),
      ]),
    ].sort((a, b) => a.localeCompare(b, "fr")),
  );
  /** `undefined` : tous les sons ; `null` : sans dossier. */
  const folder = $<string | null | undefined>(undefined);
  function createFolder(event: SubmitEvent) {
    event.preventDefault();
    const input = (event.currentTarget as HTMLFormElement)
      .elements[0] as HTMLInputElement;
    const name = input.value.trim();
    input.value = "";
    if (!name) return;
    if (!folders().includes(name)) created([...created(), name]);
    folder(name);
  }
  const visible = useMemo(() =>
    filterMedia(media, types, filter(), query()).filter(
      (item) =>
        !soundsOnly() ||
        folder() === undefined ||
        (item.folder ?? null) === folder(),
    ),
  );

  const dropping = $(false);
  const upload = async (files: File[]) => {
    // Un son importé dans un dossier ouvert y est rangé.
    const target = soundsOnly() ? folder() : undefined;
    for (const file of files) {
      const added = await uploadMedia(scenarioId, media, file);
      const item = added && media.find(({ id }) => id === added.id);
      if (item && target && item.type.startsWith("audio/"))
        await move(item, target);
    }
  };
  useEventListener(window, "keydown", (event: KeyboardEvent) => {
    if (
      event.key === "Escape" &&
      !event.defaultPrevented &&
      !document.querySelector("dialog[open], :popover-open")
    )
      close();
  });

  function drag(event: DragEvent, item: Media) {
    const data = event.dataTransfer;
    if (!data) return;
    data.effectAllowed = "copy";
    for (const slot of Object.keys(acceptedTypes) as MediaSlot[])
      if (acceptedTypes[slot].includes(item.type))
        data.setData(catalogDragType(scenarioId, slot), item.id);
  }

  return (
    <aside
      id="scenario-library"
      class="panel media-library"
      aria-label="Médiathèque"
    >
      <header class="editor-section-head">
        <h2>Médiathèque</h2>
        <button
          type="button"
          class="icon-button"
          aria-label="Fermer la médiathèque"
          title="Fermer"
          onClick={close}
        >
          <LineIcon name="cross" />
        </button>
      </header>
      {picker && <p class="library-target">{picker.label}</p>}
      <input
        type="search"
        aria-label="Rechercher un média"
        placeholder="Rechercher un média…"
        ref={(el) => queueMicrotask(() => el.focus({ preventScroll: true }))}
        onInput={(event) => query(event.currentTarget.value)}
      />
      {filters.length > 1 && (
        <div class="library-filters" aria-label="Filtrer par type">
          {[{ type: "", plural: "Tous" }, ...filters].map((family) => (
            <button
              type="button"
              aria-pressed={() => filter() === family.type}
              onClick={() => filter(family.type)}
            >
              {family.plural}
            </button>
          ))}
        </div>
      )}
      <If when={soundsOnly}>
        <div class="library-filters" aria-label="Dossiers de sons">
          <button
            type="button"
            aria-pressed={() => folder() === undefined}
            onClick={() => folder(undefined)}
          >
            Tous les dossiers
          </button>
          <button
            type="button"
            aria-pressed={() => folder() === null}
            onClick={() => folder(null)}
          >
            Sans dossier
          </button>
          <For values={folders}>
            {(name) => (
              <button
                type="button"
                aria-pressed={() => folder() === name}
                onClick={() => folder(name)}
              >
                {name}
              </button>
            )}
          </For>
        </div>
        <form class="library-folder-form" onSubmit={createFolder}>
          <input
            aria-label="Nom du nouveau dossier"
            placeholder="Nouveau dossier…"
            maxLength={100}
            required
          />
          <button class="button ghost">+ Dossier</button>
        </form>
      </If>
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
        + Importer
        <input
          type="file"
          accept={types.join(",")}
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
      <ul class="media-list">
        <For values={visible}>
          {(item) => {
            const family = item.type.split("/")[0]!;
            const preview = mediaHover(previewMedia);
            useCleanup(preview.onPointerLeave);
            const playing = $(false);
            const playbackEvents = {
              onPlaying: () => playing(true),
              onWaiting: () => playing(false),
              onPause: () => playing(false),
              onEnded: () => playing(false),
              onError: () => playing(false),
            };
            const contents = (
              <>
                <span class="library-thumb" data-kind={family}>
                  {family === "image" ? (
                    <img
                      src={mediaUrl(scenarioId, item.id)}
                      loading="lazy"
                      alt=""
                      draggable={false}
                    />
                  ) : family === "video" ? (
                    <video
                      {...playbackEvents}
                      src={mediaUrl(scenarioId, item.id)}
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <>
                      <span aria-hidden="true">♫</span>
                      <audio
                        {...playbackEvents}
                        src={mediaUrl(scenarioId, item.id)}
                        preload="none"
                      />
                    </>
                  )}
                  <If when={playing}>
                    <span class="library-playing">
                      <span aria-hidden="true">▶</span> En lecture
                    </span>
                  </If>
                </span>
                <span class="media-name">{item.name}</span>
                <small>
                  {families.find((entry) => entry.type === family)?.label} ·{" "}
                  {megabytes(item.size)}
                </small>
              </>
            );
            return (
              <li draggable={true} onDragStart={(event) => drag(event, item)}>
                {picker ? (
                  <button
                    {...preview}
                    class="library-item"
                    type="button"
                    aria-label={`Choisir ${item.name}`}
                    onClick={() => {
                      picker.choose(item);
                      close();
                    }}
                  >
                    {contents}
                  </button>
                ) : (
                  <div {...preview} class="library-item">
                    {contents}
                  </div>
                )}
                {family === "audio" && (
                  <If when={() => folders().length > 0}>
                    <Select
                      label={`Dossier de ${item.name}`}
                      placeholder="Sans dossier"
                      options={() => [
                        { value: "", label: "Sans dossier" },
                        ...folders().map((name) => ({
                          value: name,
                          label: name,
                        })),
                      ]}
                      value={() => item.folder ?? ""}
                      onSelect={(value) => move(item, value || null)}
                    />
                  </If>
                )}
                <button
                  class="library-delete icon-button danger"
                  type="button"
                  aria-label={`Supprimer ${item.name}`}
                  title={`Supprimer ${item.name}`}
                  onClick={() => remove(item)}
                >
                  <LineIcon name="trash" />
                </button>
              </li>
            );
          }}
        </For>
      </ul>
      <If when={() => !visible().length}>
        <p class="hint">
          {() =>
            query().trim()
              ? "Aucun résultat."
              : picker
                ? "Aucun média compatible. Importe un fichier pour le choisir ici."
                : soundsOnly() && folder() !== undefined
                  ? "Aucun son dans ce dossier."
                  : "Aucun média de ce type."
          }
        </p>
      </If>
    </aside>
  );
}
