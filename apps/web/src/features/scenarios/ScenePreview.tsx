import { $, $$, For, If, untrack, useEventListener } from "@gin-quin/voby";
import type {
  Camera,
  Framing,
  Scene,
  Shot,
} from "../../../../../packages/game/src/scenario";
import { mediaUrl, type Media } from "./MediaCatalog";
import { MusicPlayer } from "./MusicPlayer";

type View = "gm" | "players";

/** Applique le mouvement de caméra d’un plan à son image. */
function play(image: HTMLImageElement, camera: Camera | undefined) {
  if (!camera) return;
  const frame = ({ x, y, zoom }: Framing) => ({
    transformOrigin: `${x}% ${y}%`,
    transform: `scale(${zoom / 100})`,
  });
  image.animate([frame(camera.from), frame(camera.to)], {
    duration: camera.seconds * 1000,
    easing: "ease-in-out",
    fill: "forwards",
  });
}

/**
 * Lance une scène en plein écran telle qu’elle se jouera, vue du MJ (notes,
 * plans, musique) ou des joueurs (seulement ce qu’on leur montre). La playlist
 * boucle pendant toute la scène et se tait pendant une vidéo sonore.
 * ponytail: les plans se suivent au clic ; la table de jeu décidera qui les lance.
 */
export function ScenePreview({
  scenarioId,
  scene,
  media,
  pending,
  start,
  onClose,
}: {
  scenarioId: string;
  scene: Scene;
  media: Media[];
  /** Contenu propre au type, pas encore développé. */
  pending?: string;
  /** Plan montré à l’ouverture. */
  start?: string;
  onClose: () => void;
}) {
  const url = (asset: string) => mediaUrl(scenarioId, asset);
  const nameOf = (asset: string) =>
    media.find(({ id }) => id === asset)?.name ?? "Média supprimé";
  const shots = () => (scene.kind === "cinematic" ? scene.shots : []);
  const view = $<View>("gm");
  // Remontrer le plan affiché le relance.
  const index = $(
    Math.max(
      0,
      shots().findIndex(({ id }) => id === start),
    ),
    { equals: false },
  );
  const shot = () => shots()[index()];
  let dialog: HTMLDialogElement | undefined;
  let music: HTMLAudioElement | undefined;

  // La musique de l’éditeur se tait : celle de l’aperçu prend le relais.
  for (const audio of document.querySelectorAll("audio")) audio.pause();

  function syncMusic() {
    const current = untrack(shot);
    if (current?.kind === "video" && current.sound) music?.pause();
    else music?.play().catch(() => {});
  }
  function go(to: number) {
    if (to < 0 || to >= shots().length) return;
    index(to);
    syncMusic();
  }
  useEventListener(window, "keydown", (event: KeyboardEvent) => {
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === "ArrowRight") go(index() + 1);
    else if (event.key === "ArrowLeft") go(index() - 1);
  });

  const thumb = (item: Shot) =>
    item.kind === "image" ? (
      <img src={url(item.asset)} alt="" loading="lazy" />
    ) : (
      <video src={url(item.asset)} preload="metadata" muted />
    );

  const stage = () => {
    const current = shot();
    return untrack(() => {
      if (!current)
        return scene.cover ? (
          <img src={url(scene.cover)} alt="" />
        ) : (
          <p class="stage-title">{scene.title || "Sans titre"}</p>
        );
      return current.kind === "image" ? (
        <img
          src={url(current.asset)}
          alt=""
          onLoad={(event) => play(event.currentTarget, current.camera)}
        />
      ) : (
        <video
          src={url(current.asset)}
          autoPlay
          playsInline
          muted={!current.sound}
          onEnded={() => music?.play().catch(() => {})}
        />
      );
    });
  };

  return (
    <dialog
      class="preview"
      data-view={view}
      aria-label={`Aperçu de la scène ${scene.title}`}
      ref={(element) => {
        dialog = element;
        element.showModal();
      }}
      onClose={onClose}
    >
      <header class="preview-bar">
        <span class="preview-label">Aperçu</span>
        <div class="view-switch" role="group" aria-label="Point de vue">
          {(
            [
              ["gm", "MJ"],
              ["players", "Joueurs"],
            ] as const
          ).map(([value, label]) => (
            <button
              type="button"
              aria-pressed={() => view() === value}
              onClick={() => view(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <If when={() => shots().length > 1}>
          <span class="preview-keys">Clic ou → : plan suivant</span>
        </If>
        <button
          class="icon-button"
          type="button"
          aria-label="Fermer l’aperçu"
          title="Fermer l’aperçu (Échap)"
          onClick={() => dialog?.close()}
        >
          ✕
        </button>
      </header>

      <div class="preview-stage">
        <div class="stage" onClick={() => go(index() + 1)}>
          {stage}
        </div>
      </div>

      {/* Réservé au MJ ; reste monté pour que la musique continue. */}
      <aside class="preview-gm">
        <h2>{() => scene.title || "Sans titre"}</h2>
        <If when={() => scene.playlist.length > 0}>
          {() => (
            <MusicPlayer
              tracks={untrack(() => scene.playlist.map(url))}
              onPlayer={(player) => {
                music = player;
                syncMusic();
              }}
            />
          )}
        </If>
        <If when={pending}>
          <p class="pending">{pending}</p>
        </If>
        <h3>Notes du MJ</h3>
        <p class="preview-notes">
          {() => scene.notes || "Aucune note pour cette scène."}
        </p>
      </aside>

      <If when={() => shots().length > 0}>
        <nav class="preview-strip" aria-label="Plans">
          <button
            class="icon-button"
            type="button"
            aria-label="Plan précédent"
            disabled={() => index() === 0}
            onClick={() => go(index() - 1)}
          >
            ‹
          </button>
          <For values={shots}>
            {(item, position) => (
              <button
                class="shot-thumb"
                type="button"
                aria-current={() => shot()?.id === item.id}
                title={nameOf(item.asset)}
                onClick={() => go($$(position))}
              >
                {thumb(item)}
              </button>
            )}
          </For>
          <button
            class="icon-button"
            type="button"
            aria-label="Plan suivant"
            disabled={() => index() >= shots().length - 1}
            onClick={() => go(index() + 1)}
          >
            ›
          </button>
        </nav>
      </If>
    </dialog>
  );
}
