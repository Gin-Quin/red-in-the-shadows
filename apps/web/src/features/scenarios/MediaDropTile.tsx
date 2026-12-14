import { $ } from "@gin-quin/voby";
import { confirmAction } from "../../components/confirm";
import { LineIcon } from "../../components/LineIcon";
import { uploadMedia, type Media, type OpenMediaPicker } from "./MediaCatalog";
import {
  acceptedTypes,
  catalogDragType,
  fileIssue,
  slotFolders,
  type MediaSlot,
} from "./media-drop";

interface DropProps {
  /** L’ambiance et le remplacement d’une image ont leur propre commande. */
  slot: Exclude<MediaSlot, "ambience" | "shotImage">;
  scenarioId: string;
  media: Media[];
  openPicker: OpenMediaPicker;
  onAdd: (item: Media) => void;
}

interface TileProps extends DropProps {
  slot: Exclude<DropProps["slot"], "plans">;
  preview?: () => string | undefined;
  current?: () => string | undefined;
  onRemove?: () => void;
}

const tileText = {
  cover: {
    title: "Couverture de la scène",
    action: "Couverture de la scène, choisir une image",
    detail: "",
  },
  banner: {
    title: "Bannière",
    action: "Bannière du scénario, choisir une image très large",
    detail: "Image très large",
  },
  music: {
    title: "Ajouter des musiques",
    action: "Ajouter des musiques",
    detail: "Pistes audio",
  },
  reference: {
    title: "Image de référence",
    action: "Choisir une image de référence",
    detail: "PNG, JPEG ou WebP",
  },
} satisfies Record<
  TileProps["slot"],
  Record<"title" | "action" | "detail", string>
>;

/** Même choix et même dépôt pour les tuiles et les boutons d’insertion. */
export function mediaDrop({
  slot,
  scenarioId,
  media,
  openPicker,
  onAdd,
}: DropProps) {
  const single = slot === "cover" || slot === "banner";
  const types = acceptedTypes[slot];
  const catalogType = catalogDragType(scenarioId, slot);
  const choices = () => media.filter((item) => types.includes(item.type));
  const hover = $<"ready" | "invalid">();
  const feedback = $("");
  const busy = $(false);
  let queue = Promise.resolve();

  function addCatalogItem(id: string) {
    // Relire le catalogue si le média a été retiré pendant un envoi précédent.
    queue = queue.then(() => {
      const item = choices().find((item) => item.id === id);
      if (item) onAdd(item);
      feedback(item ? "" : "Ce média est indisponible.");
    });
  }

  function addFiles(files: File[]) {
    if (!files.length) return;
    const issue = fileIssue(slot, files);
    feedback(issue ?? "");
    if (issue) return;
    queue = queue.then(async () => {
      busy(true);
      try {
        for (const file of files) {
          const item = await uploadMedia(
            scenarioId,
            media,
            file,
            slotFolders[slot],
          );
          if (item) onAdd(item);
        }
      } finally {
        busy(false);
      }
    });
  }

  function dragOver(event: DragEvent) {
    const data = event.dataTransfer;
    if (!data || data.types.includes("text/x-reorder")) return;
    event.preventDefault();
    // Certains navigateurs masquent aussi les types MIME des fichiers avant le dépôt.
    const files = Array.from(data.items).filter((item) => item.kind === "file");
    const compatible =
      data.types.includes(catalogType) ||
      (data.types.includes("Files") &&
        (!single || files.length <= 1) &&
        files.every((file) => !file.type || types.includes(file.type)));
    data.dropEffect = compatible ? "copy" : "none";
    hover(compatible ? "ready" : "invalid");
  }

  function drop(event: DragEvent) {
    const data = event.dataTransfer;
    if (!data || data.types.includes("text/x-reorder")) return;
    event.preventDefault();
    hover(undefined);
    if (data.types.includes(catalogType))
      addCatalogItem(data.getData(catalogType));
    else if (data.files.length) addFiles(Array.from(data.files));
    else feedback("Choisis un média compatible dans ce scénario.");
  }

  return {
    hover,
    feedback,
    busy,
    pick: (label: string) =>
      openPicker({
        slot,
        label,
        choose: (item) => addCatalogItem(item.id),
      }),
    props: {
      "data-drop": hover,
      "aria-busy": busy,
      onDragOver: dragOver,
      onDragLeave(event: DragEvent) {
        if (!(
          event.relatedTarget instanceof Node &&
          (event.currentTarget as Node).contains(event.relatedTarget)
        ))
          hover(undefined);
      },
      onDrop: drop,
    },
  };
}

export function MediaDropTile(props: TileProps) {
  const { slot, media, preview, current, onRemove } = props;
  const { hover, feedback, busy, pick, props: dropProps } = mediaDrop(props);
  const text = tileText[slot];
  const currentName = () => {
    const id = current?.();
    return (
      id && (media.find((item) => item.id === id)?.name ?? "Média supprimé")
    );
  };

  async function remove() {
    const name = currentName();
    if (!name) return;
    if (
      await confirmAction(
        `Retirer « ${name} » ${slot === "banner" ? "du scénario" : "de la scène"} ? Le média reste dans les médias du scénario.`,
        "Retirer",
      )
    )
      onRemove?.();
  }

  return (
    <div class={`media-action media-action-${slot}`}>
      <div class={`media-tile media-tile-${slot}`} {...dropProps}>
        <button
          type="button"
          class="media-tile-upload"
          aria-label={() =>
            currentName()
              ? `${text.title} · ${currentName()}, remplacer`
              : text.action
          }
          title={text.action}
          onClick={() => pick(text.title)}
        >
          {() => {
            const src = preview?.();
            return src && <img class="media-tile-preview" src={src} alt="" />;
          }}
          <span class="media-tile-icons" aria-hidden="true">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              {slot !== "music" ? (
                <>
                  <rect x="3" y="5" width="18" height="14" rx="1" />
                  <path d="m3 15 5-5 5 5 3-3 5 5" />
                  <circle cx="16" cy="9" r="1" />
                </>
              ) : (
                <>
                  <path d="M9 17V6l11-3v11M9 9l11-3" />
                  <ellipse cx="6" cy="18" rx="3" ry="2" />
                  <ellipse cx="17" cy="15" rx="3" ry="2" />
                </>
              )}
            </svg>
          </span>
          <span class="media-tile-caption">
            <strong>{text.title}</strong>
            <span>
              {() => {
                if (hover() === "invalid") return "Dépôt incompatible";
                if (busy()) return "Importation en cours…";
                return currentName() ? "" : text.detail;
              }}
            </span>
          </span>
        </button>
        {() =>
          currentName() &&
          onRemove && (
            <button
              type="button"
              class="icon-button danger media-remove"
              aria-label={`Retirer la ${slot === "banner" ? "bannière" : "couverture"}`}
              title="Retirer l’image"
              onClick={remove}
            >
              <LineIcon name="cross" />
            </button>
          )
        }
      </div>
      <span class="drop-feedback" role="status">
        {feedback}
      </span>
    </div>
  );
}
