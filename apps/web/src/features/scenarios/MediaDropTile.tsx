import { $ } from "@gin-quin/voby";
import { confirmAction } from "../../components/confirm";
import { uploadMedia, type Media } from "./MediaCatalog";
import {
  acceptedTypes,
  catalogDragType,
  fileIssue,
  type MediaSlot,
} from "./media-drop";

interface TileProps {
  slot: MediaSlot;
  scenarioId: string;
  media: Media[];
  onAdd: (item: Media) => void;
  preview?: () => string | undefined;
  /** Média déjà posé : un clic propose de le retirer au lieu d’en choisir un. */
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
    title: "Bannière du scénario",
    action: "Bannière du scénario, choisir une image très large",
    detail: "Image très large, montrée aussi dans la liste de tes scénarios",
  },
  music: {
    title: "Ajouter des musiques",
    action: "Ajouter des musiques depuis des fichiers",
    detail: "Pistes audio",
  },
  plans: {
    title: "Ajouter des plans",
    action: "Ajouter des plans depuis des fichiers",
    detail: "Images et vidéos",
  },
} satisfies Record<MediaSlot, Record<"title" | "action" | "detail", string>>;

export function MediaDropTile({
  slot,
  scenarioId,
  media,
  onAdd,
  preview,
  current,
  onRemove,
}: TileProps) {
  const single = slot === "cover" || slot === "banner";
  const text = tileText[slot];
  const types = acceptedTypes[slot];
  const catalogType = catalogDragType(scenarioId, slot);
  const choices = () => media.filter((item) => types.includes(item.type));
  const currentName = () => {
    const id = current?.();
    return (
      id && (media.find((item) => item.id === id)?.name ?? "Média supprimé")
    );
  };
  const hover = $<"ready" | "invalid">();
  const feedback = $("");
  const busy = $(false);
  let input: HTMLInputElement;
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
          const item = await uploadMedia(scenarioId, media, file);
          if (item) onAdd(item);
        }
      } finally {
        busy(false);
      }
    });
  }

  function dragOver(event: DragEvent) {
    const data = event.dataTransfer;
    if (!data) return;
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
    event.preventDefault();
    hover(undefined);
    const data = event.dataTransfer;
    if (!data) return;
    if (data.types.includes(catalogType))
      addCatalogItem(data.getData(catalogType));
    else if (data.files.length) addFiles(Array.from(data.files));
    else feedback("Choisis un média compatible dans ce scénario.");
  }

  async function click() {
    const name = currentName();
    if (!name) return input.click();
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
      <div
        class={`media-tile media-tile-${slot}`}
        data-drop={hover}
        aria-busy={busy}
        onDragOver={dragOver}
        onDragLeave={(event) => {
          if (!(
            event.relatedTarget instanceof Node &&
            event.currentTarget.contains(event.relatedTarget)
          ))
            hover(undefined);
        }}
        onDrop={drop}
      >
        <button
          type="button"
          class="media-tile-upload"
          aria-label={() => {
            const name = currentName();
            return name ? `${text.title} : ${name}, retirer` : text.action;
          }}
          onClick={click}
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
            <span class="media-tile-plus">+</span>
          </span>
          <span class="media-tile-caption">
            <strong>{text.title}</strong>
            <span>
              {() => {
                if (hover() === "ready") return "Déposer ici";
                if (hover() === "invalid") return "Dépôt incompatible";
                if (busy()) return "Importation en cours…";
                return currentName() ? "" : text.detail;
              }}
            </span>
          </span>
        </button>
      </div>
      <input
        hidden
        ref={(element) => (input = element)}
        type="file"
        accept={types.join(",")}
        multiple={!single}
        onChange={(event) => {
          const files = Array.from(event.currentTarget.files ?? []);
          event.currentTarget.value = "";
          addFiles(files);
        }}
      />
      <span class="drop-feedback" role="status">
        {feedback}
      </span>
    </div>
  );
}
