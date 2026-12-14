import {
  $,
  For,
  If,
  untrack,
  useCleanup,
  useEventListener,
  useMemo,
  type Observable,
} from "@gin-quin/voby";
import {
  mediaUses,
  scenesOf,
  type Scenario,
} from "../../../../../packages/game/src/scenario";

import { LineIcon, type LineIconName } from "../../components/LineIcon";
import { Select } from "../../components/Select";
import { confirmAction, showMessage } from "../../components/confirm";
import {
  cleanTag,
  clock,
  folderName,
  formatOf,
  longClock,
  matches,
  megabytes,
  shelfFamily,
  shelfOf,
  shelves,
  sortMedia,
  sorts,
  tagHue,
  waveBars,
  waveHue,
  type Shelf,
  type Sort,
} from "./library";
import {
  acceptedTypes,
  catalogDestination,
  catalogDragType,
  catalogFiles,
  slotShelves,
  type MediaSlot,
} from "./media-drop";
import { mediaHover, previewMedia } from "./media-hover";
import { MusicPlayer } from "./MusicPlayer";

/** Entrée du catalogue de médias d’un scénario (D1), fichier dans R2. */
export interface Media {
  id: string;
  name: string;
  type: string;
  size: number;
  /**
   * Dossier de la médiathèque, obligatoire. Dans R2, la clé suit la famille du
   * type puis ce dossier : `image/Décors/<id>`.
   */
  folder: string;
  /** Étiquettes libres, pour ranger et chercher. */
  tags: string[];
  favorite: boolean;
  /** Notes du MJ. */
  notes: string;
  /** Audio rangé parmi les sons (bruitages, ambiances) plutôt que les musiques. */
  sound: boolean;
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

/** Envoie un fichier dans un dossier du catalogue ; alerte en cas d’échec. */
export async function uploadMedia(
  scenarioId: string,
  media: Media[],
  file: File,
  folder: string,
  /** Fichier audio rangé parmi les sons. */
  sound = false,
): Promise<Media | undefined> {
  uploading(uploading() + 1);
  try {
    const response = await fetch(`/api/scenarios/${scenarioId}/assets`, {
      method: "POST",
      headers: {
        "Content-Type": file.type,
        "X-File-Name": encodeURIComponent(file.name),
        "X-Folder": encodeURIComponent(folder),
        ...(sound && { "X-Sound": "1" }),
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

const shelfIcons: Record<Shelf, LineIconName> = {
  music: "music",
  sound: "wave",
  image: "image",
  video: "film",
};
const shelfLabel = (item: Media) =>
  shelves.find(({ id }) => id === shelfOf(item))!.label;
/**
 * Dossiers créés mais encore vides, par scénario, en `rayon/nom`. Un dossier
 * n’existe en base qu’à travers ses médias.
 * ponytail: un dossier vide disparaît au rechargement ; une table dédiée s’il
 * doit survivre.
 */
const createdFolders: Record<string, Observable<string[]>> = {};
// Affichage et tri suivent l’utilisateur d’un scénario à l’autre.
const view = $<"grid" | "list">("grid");
const sort = $<Sort>("name");
const plural = (n: number) => `${n} média${n > 1 ? "s" : ""}`;

/** Durée et dimensions lues une fois par média, sans le garder en mémoire. */
interface Details {
  duration?: number;
  width?: number;
  height?: number;
}
const details = new Map<string, Observable<Details>>();
function detailsOf(scenarioId: string, item: Media) {
  const known = details.get(item.id);
  if (known) return known;
  const found = $<Details>({});
  details.set(item.id, found);
  const src = mediaUrl(scenarioId, item.id);
  if (item.type.startsWith("image/")) {
    const image = new Image();
    image.onload = () =>
      found({ width: image.naturalWidth, height: image.naturalHeight });
    image.src = src;
    return found;
  }
  const player = document.createElement(
    item.type.startsWith("video/") ? "video" : "audio",
  );
  player.preload = "metadata";
  player.onloadedmetadata = () => {
    const video = player instanceof HTMLVideoElement ? player : undefined;
    found({
      duration: Number.isFinite(player.duration) ? player.duration : undefined,
      width: video?.videoWidth || undefined,
      height: video?.videoHeight || undefined,
    });
    player.removeAttribute("src");
    player.load();
  };
  player.src = src;
  return found;
}
const dimensions = ({ width, height }: Details) =>
  width && height ? `${width} × ${height}` : "";

/** Onde décorative d’un son : l’image par défaut d’un fichier audio. */
function Waveform({ seed }: { seed: string }) {
  const bars = waveBars(seed);
  const step = 240 / bars.length;
  const d = bars
    .map((bar, i) => {
      const x = ((i + 0.5) * step).toFixed(1);
      return `M${x} ${(50 - bar * 40).toFixed(1)}V${(50 + bar * 40).toFixed(1)}`;
    })
    .join("");
  return (
    <svg
      class="waveform"
      data-hue={waveHue(seed)}
      viewBox="0 0 240 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path class="waveform-axis" d="M0 50H240" />
      <path class="waveform-bars" d={d} />
    </svg>
  );
}

/**
 * Médiathèque du scénario. En grand dans la zone centrale, elle range, étiquette
 * et prévisualise les médias ; ouverte par un champ (`picker`), elle se limite
 * aux médias compatibles et un clic choisit. Supprimer un média le retire des
 * scènes, enregistre le scénario, puis l’efface du catalogue et de R2.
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
  /** Absent quand la médiathèque occupe la zone centrale : rien à fermer. */
  close?: () => void;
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
      for (const scene of scenesOf(scenario)) {
        if (scene.ambience === item.id) scene.ambience = undefined;
        if (scene.cover === item.id) scene.cover = undefined;
        scene.playlist = scene.playlist.filter((asset) => asset !== item.id);
        if (scene.kind === "combat")
          for (const level of scene.levels) {
            if (level.render === item.id) level.render = undefined;
            level.references = level.references.filter(
              (asset) => asset !== item.id,
            );
            for (const element of level.elements)
              if (element.reference === item.id) element.reference = undefined;
          }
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

  type Changes = Partial<
    Pick<Media, "folder" | "name" | "tags" | "notes" | "favorite" | "sound">
  >;
  /** Modifie la fiche d’un média ; revient en arrière si le serveur refuse. */
  async function update(item: Media, changes: Changes) {
    const keys = Object.keys(changes) as (keyof Changes)[];
    const previous = Object.fromEntries(keys.map((key) => [key, item[key]]));
    Object.assign(item, changes);
    const response = await fetch(mediaUrl(scenarioId, item.id), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes),
    }).catch(() => undefined);
    if (response?.ok) return;
    Object.assign(item, previous);
    alert("Modification impossible. Réessaie dans un instant.");
  }

  const destination = (open?: Shelf, folder?: string) =>
    catalogDestination(picker?.slot, open, folder);
  const { types } = destination();
  const rootShelves = shelves.filter(({ id }) =>
    types.some((type) => type.startsWith(shelfFamily(id) + "/")),
  );

  // Emplacement : racine (tous les rayons), puis un rayon et ses dossiers.
  const shelf = $<Shelf | undefined>(picker && slotShelves[picker.slot]);
  /** Dossier tout juste créé, encore sans nom, en tête du rayon ouvert. */
  const drafting = $(false);
  function go(next?: Shelf) {
    shelf(next);
    drafting(false);
  }
  const query = $("");
  const selectedId = $<string>();
  let search: HTMLInputElement | undefined;

  const created = (createdFolders[scenarioId] ??= $<string[]>([]));
  /** Dossiers d’un rayon : ceux de ses médias et ceux créés vides. */
  const foldersOf = (open: Shelf) =>
    [
      ...new Set([
        ...media
          .filter((item) => shelfOf(item) === open)
          .map(({ folder }) => folder),
        ...created()
          .filter((path) => path.startsWith(open + "/"))
          .map((path) => path.slice(open.length + 1)),
      ]),
    ].sort((a, b) => a.localeCompare(b, "fr"));
  /**
   * Nomme le dossier `from` (vide : celui en cours de création) ; ses médias
   * le suivent. Un nom invalide ou vide est ignoré.
   */
  function nameFolder(open: Shelf, from: string, value: string) {
    const to = folderName(value);
    if (!to || to === from) return;
    created([
      ...created().filter(
        (path) => path !== `${open}/${from}` && path !== `${open}/${to}`,
      ),
      `${open}/${to}`,
    ]);
    for (const item of media)
      if (from && shelfOf(item) === open && item.folder === from)
        void update(item, { folder: to });
  }

  /** Médias de l’emplacement qui répondent à la recherche, triés. */
  const visible = useMemo(() => {
    const open = shelf();
    return sortMedia(
      media.filter(
        (item) =>
          types.includes(item.type) &&
          (!open || shelfOf(item) === open) &&
          matches(item, query()),
      ),
      sort(),
    );
  });
  // Sections : un rayon par section à la racine, un dossier dans un rayon.
  // Clés `niveau|rayon|dossier`, pour que For garde chaque section tant
  // qu’elle reste affichée.
  const sections = useMemo(() => {
    const open = shelf();
    const items = visible();
    if (!open)
      return rootShelves
        .filter(({ id }) => items.some((item) => shelfOf(item) === id))
        .map(({ id }) => `shelf|${id}|`);
    const names = query().trim()
      ? [...new Set(items.map(({ folder }) => folder))].sort((a, b) =>
          a.localeCompare(b, "fr"),
        )
      : foldersOf(open);
    return [
      ...(drafting() ? [`draft|${open}|`] : []),
      ...names.map((name) => `folder|${open}|${name}`),
    ];
  });

  async function upload(files: File[], open = shelf(), folder?: string) {
    const target = destination(open, folder);
    const { accepted, rejected } = catalogFiles(files, target.types);
    if (rejected.length) {
      const what =
        rejected.length === 1
          ? `« ${rejected[0]!.name} »`
          : `${rejected.length} fichiers`;
      const where =
        folder ??
        shelves.find(({ id }) => id === open)?.plural ??
        target.folder;
      const formats = new Intl.ListFormat("fr").format(
        new Set(target.types.map(formatOf)),
      );
      showMessage(
        `Impossible d’ajouter ${what} dans « ${where} ». Seuls les formats ${formats} sont acceptés ici.`,
      );
    }
    for (const file of accepted)
      await uploadMedia(scenarioId, media, file, target.folder, target.sound);
  }

  useEventListener(window, "keydown", (event: KeyboardEvent) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      search?.focus();
      search?.select();
    } else if (
      event.key === "Escape" &&
      !event.defaultPrevented &&
      !document.querySelector("dialog[open], :popover-open")
    ) {
      if (close) close();
      // Pas pendant une saisie : les notes s’enregistrent en quittant le champ.
      else if (!(event.target instanceof HTMLTextAreaElement))
        selectedId(undefined);
    }
  });

  const moveType = `application/x-red-in-the-shadows-${scenarioId}-move`;
  function drag(event: DragEvent, item: Media) {
    const data = event.dataTransfer;
    if (!data) return;
    data.effectAllowed = "copyMove";
    data.setData(moveType, item.id);
    for (const slot of Object.keys(acceptedTypes) as MediaSlot[])
      if (acceptedTypes[slot].includes(item.type))
        data.setData(catalogDragType(scenarioId, slot), item.id);
  }

  // Le dossier, le rayon et le fond de la médiathèque se partagent un seul
  // surlignage. Seule la cible la plus précise traite le dépôt.
  const dropping = $<symbol>();
  function dropTarget(open?: Shelf, folder?: string) {
    const zone = Symbol();
    function transfer(event: DragEvent) {
      const data = event.dataTransfer;
      if (!data) return;
      const move = open && data.types.includes(moveType);
      if (!move && !data.types.includes("Files")) return;
      event.preventDefault();
      event.stopPropagation();
      return { data, move };
    }
    return {
      "data-drop": () => String(dropping() === zone),
      onDragOver(event: DragEvent) {
        const drag = transfer(event);
        if (!drag) return;
        drag.data.dropEffect = drag.move ? "move" : "copy";
        dropping(zone);
      },
      onDragLeave(event: DragEvent) {
        if (dropping() !== zone) return;
        if (
          event.relatedTarget instanceof Node &&
          (event.currentTarget as Node).contains(event.relatedTarget)
        )
          return;
        dropping(undefined);
      },
      onDrop(event: DragEvent) {
        dropping(undefined);
        const drag = transfer(event);
        if (!drag) return;
        if (!drag.move) return upload([...drag.data.files], open, folder);
        const id = drag.data.getData(moveType);
        const item = media.find((item) => item.id === id);
        if (!item) return;
        if (shelfOf(item) !== open || !types.includes(item.type)) {
          const where = folder ?? shelves.find(({ id }) => id === open)!.plural;
          return showMessage(
            `Impossible de déplacer « ${item.name} » dans « ${where} ». Ce type de média n’y est pas accepté.`,
          );
        }
        if (folder && item.folder !== folder) void update(item, { folder });
      },
    };
  }

  function Tags({ tags, limit }: { tags: () => string[]; limit?: number }) {
    return (
      <If when={() => tags().length}>
        <span class="tag-list">
          <For values={() => (limit ? tags().slice(0, limit) : tags())}>
            {(tag) => (
              <span class="tag" data-hue={tagHue(tag)}>
                {tag}
              </span>
            )}
          </For>
          <If when={() => limit && tags().length > limit}>
            <span class="tag">+{() => tags().length - limit!}</span>
          </If>
        </span>
      </If>
    );
  }

  function Card(item: Media) {
    const family = item.type.split("/")[0]!;
    const url = mediaUrl(scenarioId, item.id);
    const info = detailsOf(scenarioId, item);
    // Survoler 0,6 s agrandit l’image ou joue le média ; une barre néon
    // suit la lecture.
    const hover = mediaHover(previewMedia);
    useCleanup(hover.onPointerLeave);
    const playing = $(false);
    const progress = $(0);
    const playbackEvents = {
      onPlaying: () => playing(true),
      onWaiting: () => playing(false),
      onPause: () => playing(false),
      onEnded: () => playing(false),
      onError: () => playing(false),
      onTimeUpdate: (event: Event) => {
        const player = event.currentTarget as HTMLMediaElement;
        progress(
          player.duration > 0 && Number.isFinite(player.duration)
            ? player.currentTime / player.duration
            : 0,
        );
      },
    };
    return (
      <li draggable={true} onDragStart={(event) => drag(event, item)}>
        <button
          {...hover}
          class="library-card"
          type="button"
          aria-pressed={picker ? undefined : () => selectedId() === item.id}
          aria-label={
            picker
              ? () => `Choisir ${item.name}`
              : () => `Aperçu de ${item.name}`
          }
          onClick={() => {
            // Recliquer le média ouvert ferme l’aperçu.
            if (!picker)
              return selectedId(selectedId() === item.id ? undefined : item.id);
            picker.choose(item);
            close?.();
          }}
        >
          <span class="library-thumb" data-kind={family}>
            {family === "image" ? (
              <img src={url} loading="lazy" alt="" draggable={false} />
            ) : family === "video" ? (
              <>
                <video
                  {...playbackEvents}
                  src={url}
                  playsInline
                  preload="metadata"
                />
                <span class="library-badge">
                  <LineIcon name="play" />
                </span>
              </>
            ) : (
              <>
                <Waveform seed={item.id} />
                <audio {...playbackEvents} src={url} preload="none" />
              </>
            )}
            {family !== "image" && (
              <span
                class="library-progress"
                data-playing={() => String(playing())}
                style={{ "--progress": progress }}
                role="progressbar"
                aria-label="Lecture de l’aperçu"
                aria-valuemin={0}
                aria-valuemax={1}
                aria-valuenow={progress}
              />
            )}
          </span>
          <span class="media-name">{() => item.name}</span>
          <small class="media-meta">
            <LineIcon name={shelfIcons[shelfOf(item)]} />
            {() =>
              [
                shelfLabel(item),
                megabytes(item.size),
                family === "image"
                  ? dimensions(info())
                  : clock(info().duration),
              ]
                .filter(Boolean)
                .join(" · ")
            }
          </small>
          <Tags tags={() => item.tags} limit={3} />
        </button>
        {!picker && (
          <button
            class="library-star"
            type="button"
            aria-pressed={() => item.favorite}
            aria-label={() =>
              item.favorite
                ? `Retirer ${item.name} des favoris`
                : `Ajouter ${item.name} aux favoris`
            }
            title={() => (item.favorite ? "Favori" : "Ajouter aux favoris")}
            onClick={() => update(item, { favorite: !item.favorite })}
          >
            <LineIcon name="star" />
          </button>
        )}
      </li>
    );
  }

  function Section({ section }: { section: string }) {
    const [level, open, ...rest] = section.split("|") as [string, Shelf];
    const name = rest.join("|");
    const isShelf = level === "shelf";
    const draft = level === "draft";
    const items = useMemo(() =>
      draft
        ? []
        : visible().filter((item) =>
            isShelf ? shelfOf(item) === open : item.folder === name,
          ),
    );
    // Replié le temps de se concentrer sur un autre dossier, comme un chapitre.
    const unfolded = $(true);
    const title = isShelf
      ? shelves.find(({ id }) => id === open)!.plural
      : name || "Nouveau dossier";
    return (
      <section
        class="library-section"
        {...(!draft && dropTarget(open, isShelf ? undefined : name))}
      >
        <header class="library-section-head">
          <button
            class="chapter-fold"
            type="button"
            aria-expanded={unfolded}
            aria-label={() => `${unfolded() ? "Replier" : "Déplier"} ${title}`}
            title={() => (unfolded() ? "Replier" : "Déplier")}
            onClick={() => unfolded(!unfolded())}
          >
            <LineIcon name="chevron" />
          </button>
          {picker && !isShelf ? (
            <h3>{title}</h3>
          ) : isShelf ? (
            <h3>
              <button
                type="button"
                title={`Ouvrir ${title}`}
                onClick={() => go(open)}
              >
                {title}
              </button>
            </h3>
          ) : (
            <input
              class="folder-title"
              aria-label={
                draft ? "Nom du nouveau dossier" : `Nom du dossier ${name}`
              }
              placeholder="Nom du dossier…"
              value={name}
              maxLength={100}
              ref={(input) => draft && queueMicrotask(() => input.focus())}
              onKeyDown={(event) => {
                const input = event.currentTarget;
                if (event.key === "Enter") input.blur();
                if (event.key !== "Escape") return;
                event.preventDefault();
                input.value = name;
                input.blur();
              }}
              onBlur={(event) => {
                nameFolder(open, name, event.currentTarget.value);
                if (draft) drafting(false);
                else event.currentTarget.value = name;
              }}
            />
          )}
          <small>{() => items().length}</small>
          {!picker && !isShelf && !draft && (
            <label
              class="button library-folder-import"
              title={`Importer dans « ${name} »`}
            >
              <LineIcon name="upload" /> Importer
              <input
                type="file"
                aria-label={`Importer dans ${name}`}
                accept={destination(open).types.join(",")}
                multiple
                onChange={(event) => {
                  const input = event.currentTarget;
                  const files = [...(input.files ?? [])];
                  input.value = "";
                  upload(files, open, name);
                }}
              />
            </label>
          )}
        </header>
        <If when={unfolded}>
          <ul class="media-list">
            <For values={items}>{Card}</For>
          </ul>
          <If when={() => !items().length}>
            <p class="hint">
              {draft
                ? "Nomme le dossier, puis glisses-y des médias ou des fichiers."
                : "Dossier vide : glisses-y des médias ou des fichiers."}
            </p>
          </If>
        </If>
      </section>
    );
  }

  const allTags = useMemo(() => {
    const tags = new Map<string, string>();
    for (const item of media)
      for (const tag of item.tags)
        if (!tags.has(tag.toLocaleLowerCase()))
          tags.set(tag.toLocaleLowerCase(), tag);
    return [...tags.values()].sort((a, b) => a.localeCompare(b, "fr"));
  });

  function Preview(item: Media) {
    const url = mediaUrl(scenarioId, item.id);
    const family = item.type.split("/")[0]!;
    const info = detailsOf(scenarioId, item);
    const renaming = $(false);
    const adding = $(false);
    function rename(input: HTMLInputElement) {
      const name = input.value.trim();
      renaming(false);
      if (name && name !== item.name) update(item, { name });
    }
    function addTag(raw: string) {
      const tag = cleanTag(raw);
      if (
        tag &&
        item.tags.length < 20 &&
        !item.tags.some(
          (other) => other.toLocaleLowerCase() === tag.toLocaleLowerCase(),
        )
      )
        update(item, { tags: [...item.tags, tag] });
    }
    const suggestions = () =>
      allTags()
        .filter(
          (tag) =>
            !item.tags.some(
              (other) => other.toLocaleLowerCase() === tag.toLocaleLowerCase(),
            ),
        )
        .slice(0, 8);
    return (
      <>
        <header class="editor-section-head">
          <h2>Aperçu</h2>
          <div class="preview-tools">
            <button
              class="library-star"
              type="button"
              aria-pressed={() => item.favorite}
              aria-label={() =>
                item.favorite ? "Retirer des favoris" : "Ajouter aux favoris"
              }
              title={() => (item.favorite ? "Favori" : "Ajouter aux favoris")}
              onClick={() => update(item, { favorite: !item.favorite })}
            >
              <LineIcon name="star" />
            </button>
            <button
              class="icon-button"
              type="button"
              aria-label="Fermer l’aperçu"
              title="Fermer"
              onClick={() => selectedId(undefined)}
            >
              <LineIcon name="cross" />
            </button>
          </div>
        </header>
        <div class="preview-media" data-kind={family}>
          {family === "image" ? (
            <img src={url} alt="" />
          ) : family === "video" ? (
            <video src={url} controls playsInline preload="metadata" />
          ) : (
            <>
              <Waveform seed={item.id} />
              <MusicPlayer tracks={[url]} autoplay={false} repeat={false} />
            </>
          )}
        </div>
        {() =>
          renaming() ? (
            <input
              class="preview-rename"
              aria-label="Nom du média"
              value={item.name}
              maxLength={200}
              ref={(input) =>
                queueMicrotask(() => {
                  input.focus();
                  input.select();
                })
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") rename(event.currentTarget);
                if (event.key === "Escape") {
                  event.preventDefault();
                  renaming(false);
                }
              }}
              onBlur={(event) => renaming() && rename(event.currentTarget)}
            />
          ) : (
            <h3 class="preview-name">{() => item.name}</h3>
          )
        }
        <p class="preview-meta">
          <LineIcon name={shelfIcons[shelfOf(item)]} />
          {() =>
            [shelfLabel(item), formatOf(item.type), megabytes(item.size)].join(
              " · ",
            )
          }
        </p>
        <If when={() => info().duration ?? dimensions(info())}>
          <p class="preview-meta">
            <LineIcon name={family === "image" ? "image" : "clock"} />
            {() => {
              const { duration } = info();
              return [
                duration && longClock(duration),
                duration &&
                  family === "audio" &&
                  `${Math.round((item.size * 8) / duration / 1000)} kb/s`,
                dimensions(info()),
              ]
                .filter(Boolean)
                .join(" · ");
            }}
          </p>
        </If>

        <section class="preview-section">
          <h3>Tags</h3>
          <ul class="tag-list">
            <For values={() => item.tags}>
              {(tag) => (
                <li class="tag" data-hue={tagHue(tag)}>
                  <button
                    type="button"
                    title="Chercher ce tag"
                    onClick={() => {
                      go();
                      query(tag);
                    }}
                  >
                    {tag}
                  </button>
                  <button
                    type="button"
                    aria-label={`Retirer le tag ${tag}`}
                    title="Retirer"
                    onClick={() =>
                      update(item, {
                        tags: item.tags.filter((other) => other !== tag),
                      })
                    }
                  >
                    <LineIcon name="cross" />
                  </button>
                </li>
              )}
            </For>
            <li>
              {() =>
                adding() ? (
                  <form
                    class="tag-form"
                    onSubmit={(event) => {
                      event.preventDefault();
                      const input = event.currentTarget
                        .elements[0] as HTMLInputElement;
                      addTag(input.value);
                      input.value = "";
                    }}
                  >
                    <input
                      aria-label="Nouveau tag"
                      placeholder="Nouveau tag…"
                      maxLength={32}
                      ref={(input) => queueMicrotask(() => input.focus())}
                      onKeyDown={(event) => {
                        if (event.key !== "Escape") return;
                        event.preventDefault();
                        adding(false);
                      }}
                      onBlur={(event) => {
                        addTag(event.currentTarget.value);
                        adding(false);
                      }}
                    />
                  </form>
                ) : (
                  <button
                    class="tag-add"
                    type="button"
                    onClick={() => adding(true)}
                  >
                    + Ajouter un tag
                  </button>
                )
              }
            </li>
          </ul>
          <If when={() => adding() && suggestions().length}>
            <div class="tag-suggestions" aria-label="Tags existants">
              <For values={suggestions}>
                {(tag) => (
                  <button
                    class="tag"
                    data-hue={tagHue(tag)}
                    type="button"
                    // Avant le blur du champ, qui fermerait la saisie.
                    onPointerDown={(event) => event.preventDefault()}
                    onClick={() => addTag(tag)}
                  >
                    + {tag}
                  </button>
                )}
              </For>
            </div>
          </If>
        </section>

        <section class="preview-section">
          <h3>Notes</h3>
          <textarea
            aria-label="Notes"
            rows={3}
            maxLength={2000}
            placeholder="Ambiance, usage, crédits…"
            value={item.notes}
            onChange={(event) => {
              const notes = event.currentTarget.value.trim();
              if (notes !== item.notes) update(item, { notes });
            }}
          />
        </section>

        <section class="preview-section">
          <h3>Rangement</h3>
          {family === "audio" && (
            <div class="preview-shelf" role="group" aria-label="Rayon">
              {(["music", "sound"] as const).map((id) => (
                <button
                  class="button ghost"
                  type="button"
                  aria-pressed={() => shelfOf(item) === id}
                  onClick={() => update(item, { sound: id === "sound" })}
                >
                  <LineIcon name={shelfIcons[id]} />
                  {shelves.find((entry) => entry.id === id)!.label}
                </button>
              ))}
            </div>
          )}
          <Select
            label="Dossier"
            placeholder="Dossier"
            options={() =>
              foldersOf(shelfOf(item)).map((name) => ({
                value: name,
                label: name,
              }))
            }
            value={() => item.folder}
            onSelect={(name) =>
              name !== item.folder && update(item, { folder: name })
            }
          />
        </section>

        <section class="preview-section">
          <h3>Actions</h3>
          <div class="preview-actions">
            <a class="button ghost" href={url} target="_blank" rel="noopener">
              <LineIcon name="open" /> Ouvrir
            </a>
            <button
              class="button ghost"
              type="button"
              onClick={() => renaming(true)}
            >
              <LineIcon name="pencil" /> Renommer
            </button>
            <button
              class="button ghost danger"
              type="button"
              onClick={() => remove(item)}
            >
              <LineIcon name="trash" /> Supprimer
            </button>
          </div>
        </section>
      </>
    );
  }
  const selected = useMemo(() => media.find(({ id }) => id === selectedId()));

  const shortcut = /Mac|iP(hone|ad)/.test(navigator.platform)
    ? "⌘ K"
    : "Ctrl + K";
  const catalog = (
    <>
      <header class={picker ? "library-head" : "scene-form-head"}>
        <div class="library-title">
          {picker ? (
            <h2>Médiathèque</h2>
          ) : (
            <>
              <div class="scene-heading">
                <span class="scene-kind">
                  {() => `${media.length} média${media.length > 1 ? "s" : ""}`}
                </span>
                <h2>Médiathèque</h2>
              </div>
              <div class="library-views" role="group" aria-label="Affichage">
                <button
                  class="icon-button"
                  type="button"
                  aria-pressed={() => view() === "grid"}
                  aria-label="Grille"
                  title="Grille"
                  onClick={() => view("grid")}
                >
                  <LineIcon name="grid" />
                </button>
                <button
                  class="icon-button"
                  type="button"
                  aria-pressed={() => view() === "list"}
                  aria-label="Liste"
                  title="Liste"
                  onClick={() => view("list")}
                >
                  <LineIcon name="list" />
                </button>
              </div>
              <Select
                label="Trier"
                placeholder="Trier"
                options={() =>
                  Object.entries(sorts).map(([value, label]) => ({
                    value,
                    label,
                  }))
                }
                value={sort}
                onSelect={(value) => sort(value as Sort)}
              />
              <label
                class="button library-import"
                title={() => `Importer dans « ${destination().folder} »`}
              >
                <LineIcon name="upload" /> Importer
                <input
                  type="file"
                  accept={() => destination(shelf()).types.join(",")}
                  multiple
                  onChange={(event) => {
                    const input = event.currentTarget;
                    const files = [...(input.files ?? [])];
                    input.value = "";
                    upload(files);
                  }}
                />
              </label>
            </>
          )}
          {close && (
            <button
              type="button"
              class="icon-button"
              aria-label="Fermer la médiathèque"
              title="Fermer"
              onClick={close}
            >
              <LineIcon name="cross" />
            </button>
          )}
        </div>
        {picker && <p class="library-target">{picker.label}</p>}
        <label class="library-search">
          <LineIcon name="search" />
          <input
            type="search"
            aria-label="Rechercher un média, un tag ou un dossier"
            placeholder="Rechercher un média, un tag, un dossier…"
            value={query}
            ref={(el) => {
              search = el;
              queueMicrotask(() => el.focus({ preventScroll: true }));
            }}
            onInput={(event) => query(event.currentTarget.value)}
          />
          <kbd>{shortcut}</kbd>
        </label>
        {rootShelves.length > 1 && (
          <div class="library-shelves" role="group" aria-label="Rayons">
            <button
              type="button"
              aria-pressed={() => !shelf()}
              onClick={() => go()}
            >
              <LineIcon name="layers" /> Tous
            </button>
            {rootShelves.map(({ id, plural }) => (
              <button
                type="button"
                aria-pressed={() => shelf() === id}
                onClick={() => go(id)}
                {...dropTarget(id)}
              >
                <LineIcon name={shelfIcons[id]} /> {plural}
              </button>
            ))}
          </div>
        )}
      </header>
      <div class={picker ? "library-body" : "scene-content library-body"}>
        <div class="library-content" data-view={view} {...dropTarget()}>
          {() => {
            const open = shelves.find(({ id }) => id === shelf());
            return (
              !picker &&
              open && (
                <div class="library-folder-bar">
                  <nav class="library-path" aria-label="Emplacement">
                    <button type="button" onClick={() => go()}>
                      <LineIcon name="home" /> Médiathèque
                    </button>
                    <span aria-hidden="true">›</span>
                    <button
                      type="button"
                      aria-current="location"
                      onClick={() => go(open.id)}
                    >
                      {open.plural}
                    </button>
                  </nav>
                  <button
                    class="button library-folder-add"
                    type="button"
                    onClick={() => drafting(true)}
                  >
                    + Dossier
                  </button>
                </div>
              )
            );
          }}
          <If when={() => uploading() > 0}>
            <p class="hint" role="status">
              Envoi en cours…
            </p>
          </If>
          <For values={sections}>
            {(section) => <Section section={section} />}
          </For>
          <If when={() => !sections().length}>
            <p class="hint">
              {() =>
                query().trim()
                  ? "Aucun résultat."
                  : picker
                    ? "Aucun média compatible. Dépose des fichiers ici pour les importer."
                    : "Aucun média. Importe des fichiers ou dépose-les ici."
              }
            </p>
          </If>
        </div>
        {() => {
          // Fermé tant qu’aucun média n’est choisi : la grille prend la place.
          const item = selected();
          return (
            item && (
              <aside class="panel library-preview" aria-label="Aperçu">
                {untrack(() => Preview(item))}
              </aside>
            )
          );
        }}
      </div>
    </>
  );
  return picker ? (
    <div
      class="panel media-library picker"
      aria-label="Médiathèque"
      role="region"
    >
      {catalog}
    </div>
  ) : (
    catalog
  );
}
