import { LineIcon } from "../../components/LineIcon";
import {
  $,
  $$,
  For,
  If,
  untrack,
  useCleanup,
  useEventListener,
} from "@gin-quin/voby";
import { current } from "../../../../../packages/game/src/combat";
import {
  cameraSeconds,
  type Camera,
  type Framing,
  type Scene,
  type Shot,
} from "../../../../../packages/game/src/scenario";
import { CombatRolls } from "../tactical/CombatRolls";
import {
  CombatJournal,
  CombatStage,
  createTable,
  GodPanel,
} from "../tactical/CombatTable";
import { fakePlayers } from "./fake-players";
import { mediaUrl, type Media } from "./MediaCatalog";
import { MusicPlayer, stopSceneAudition } from "./MusicPlayer";

type View = "gm" | "players";

/** Plan monté sur la scène ; le dernier monté est au-dessus. */
interface Layer {
  shot: Shot;
  element?: HTMLElement;
}

/**
 * Applique le mouvement de caméra d’un plan à son image : chaque étape part
 * et arrive en douceur.
 */
function play(image: HTMLImageElement, camera: Camera | undefined) {
  if (!camera) return;
  const total = cameraSeconds(camera);
  let elapsed = 0;
  const frame = ({ x, y, zoom }: Framing, offset: number) => ({
    transformOrigin: `${x}% ${y}%`,
    transform: `scale(${zoom / 100})`,
    offset,
    easing: "ease-in-out",
  });
  image.animate(
    [
      frame(camera.from, 0),
      ...camera.steps.map((step) =>
        frame(step, (elapsed += step.seconds) / total),
      ),
    ],
    { duration: total * 1000, fill: "forwards" },
  );
}

/**
 * Lance une scène en plein écran telle qu’elle se jouera, vue du MJ (notes,
 * plans, musique) ou des joueurs (seulement ce qu’on leur montre). La playlist
 * démarre seule et boucle selon ses réglages, et se tait pendant une vidéo sonore.
 * ponytail: les plans se suivent au clic ou en lecture auto ; la table de jeu
 * décidera qui les lance.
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
  /** Plan ou niveau montré à l’ouverture. */
  start?: string;
  onClose: () => void;
}) {
  const url = (asset: string) => mediaUrl(scenarioId, asset);
  const nameOf = (asset: string) =>
    media.find(({ id }) => id === asset)?.name ?? "Média supprimé";
  const shots = () => (scene.kind === "cinematic" ? scene.shots : []);
  const view = $<View>("gm");
  // `shots().length` : après le dernier plan, la scène est au noir.
  const index = $(
    Math.max(
      0,
      shots().findIndex(({ id }) => id === start),
    ),
  );
  const shot = () => shots()[index()];
  const layers = $<Layer[]>(shot() ? [{ shot: shot()! }] : []);
  let transition = 0;
  // Combat : le MJ choisit le niveau regardé ; un joueur ne verra que celui
  // de son personnage.
  const levels = () => (scene.kind === "combat" ? scene.levels : []);
  const levelId = $(
    levels().find(({ id }) => id === start)?.id ?? levels()[0]?.id,
  );
  // Combat : vrai moteur, joué localement ; le MJ a ses pouvoirs, un joueur
  // ne voit que son HUD.
  const table =
    scene.kind === "combat" ? createTable(scenarioId, scene) : undefined;
  const player = $(fakePlayers[0]!.id);
  const viewer = () => (view() === "players" ? player() : undefined);
  let dialog: HTMLDialogElement | undefined;
  const ended = $(false);
  const videoSound = () => {
    const current = shot();
    return current?.kind === "video" && current.sound && !ended();
  };

  // La musique de l’éditeur se tait : celle de l’aperçu prend le relais.
  stopSceneAudition();

  // Réglages lus à l’ouverture : l’éditeur est caché pendant l’aperçu.
  const autoplay = scene.kind === "cinematic" && scene.autoplay;
  const loop = scene.kind === "cinematic" && scene.loop;
  /** Plan suivant ; après le dernier, le premier en boucle, sinon le noir. */
  const advance = () => {
    const to = index() + 1;
    go(loop && to >= shots().length ? 0 : to);
  };
  /** Lecture auto : avance, sauf si le MJ a changé de plan entre-temps. */
  function later(seconds: number) {
    const run = transition;
    setTimeout(() => run === transition && advance(), seconds * 1000);
  }
  useCleanup(() => {
    transition++;
  });

  /**
   * Passe au plan `to` : le plan affiché s’efface vers le noir, puis le
   * suivant apparaît ; un plan enchaîné apparaît directement par-dessus.
   */
  async function go(to: number) {
    if (to < 0 || to > shots().length) return;
    const run = ++transition;
    const next = shots()[to];
    index(to);
    ended(false);
    const top = layers().at(-1);
    if (!next?.crossfade && top?.element && top.shot.fadeOut) {
      await top.element
        .animate([{ opacity: 0 }], {
          duration: top.shot.fadeOut,
          fill: "forwards",
        })
        .finished.catch(() => {});
      if (run !== transition) return;
    }
    layers(next ? [...(next.crossfade ? layers() : []), { shot: next }] : []);
  }
  /** Fait apparaître un plan chargé, puis retire ceux qu’il recouvre. */
  function appear(layer: Layer, element: HTMLElement) {
    if (layer.element) return;
    layer.element = element;
    element
      .animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: layer.shot.fadeIn,
        fill: "forwards",
      })
      .finished.then(() => {
        const list = layers();
        const at = list.indexOf(layer);
        if (at > 0) layers(list.slice(at));
      })
      .catch(() => {});
    const item = layer.shot;
    if (autoplay && item.kind === "image")
      later(item.camera ? cameraSeconds(item.camera) : item.seconds);
  }
  useEventListener(window, "keydown", (event: KeyboardEvent) => {
    if (event.target instanceof HTMLInputElement) return;
    if (event.key === "ArrowRight") advance();
    else if (event.key === "ArrowLeft") go(index() - 1);
  });

  const thumb = (item: Shot) =>
    item.kind === "image" ? (
      <img src={url(item.asset)} alt="" loading="lazy" />
    ) : (
      <video src={url(item.asset)} preload="metadata" muted />
    );

  // ponytail: le son d’une vidéo qui s’efface coupe net à la fin du fondu.
  // La vignette reste fixe pendant la caméra et s’efface avec son plan.
  const layerView = (layer: Layer) => {
    const item = layer.shot;
    const isCurrent = () => shot()?.id === item.id;
    const show = (event: Event) =>
      appear(layer, (event.currentTarget as HTMLElement).parentElement!);
    return (
      <div class="layer">
        {item.kind === "image" ? (
          <img
            src={url(item.asset)}
            alt=""
            onLoad={(event) => {
              show(event);
              play(event.currentTarget, item.camera);
            }}
            onError={show}
          />
        ) : (
          <video
            src={url(item.asset)}
            autoPlay
            playsInline
            muted={!item.sound}
            onLoadedData={show}
            onPlay={() => isCurrent() && ended(false)}
            onEnded={() => {
              if (!isCurrent()) return;
              ended(true);
              if (autoplay) advance();
            }}
            onError={(event) => {
              show(event);
              if (!isCurrent()) return;
              ended(true);
              if (autoplay) later(0);
            }}
          />
        )}
        {item.vignette && <div class="vignette" />}
      </div>
    );
  };
  const stage = shots().length ? (
    <For values={layers}>{layerView}</For>
  ) : scene.cover ? (
    <img src={url(scene.cover)} alt="" />
  ) : (
    <p class="stage-title">{scene.title || "Sans titre"}</p>
  );

  // Garder les lecteurs montés lorsqu’on change de point de vue.
  const gm = (
    <aside class="preview-gm">
      {table && <GodPanel table={table} />}
      {!table && <h2>{() => scene.title || "Sans titre"}</h2>}
      <If when={() => scene.playlist.length > 0}>
        {() => (
          <MusicPlayer
            tracks={untrack(() => scene.playlist.map(url))}
            blocked={videoSound}
            autoplay={scene.musicAutoplay}
            repeat={scene.musicLoop}
          />
        )}
      </If>
      {() =>
        scene.ambience && (
          <section>
            <h3>Ambiance sonore</h3>
            <MusicPlayer
              tracks={[url(scene.ambience)]}
              ambience
              blocked={videoSound}
            />
          </section>
        )
      }
      <If when={pending}>
        <p class="pending">{pending}</p>
      </If>
      <h3>
        <LineIcon name="notes" /> Notes du MJ
      </h3>
      <p class="preview-notes">
        {() => scene.notes || "Aucune note pour cette scène."}
      </p>
    </aside>
  );

  function clearTool() {
    table?.mode(undefined);
    table?.hovered(undefined);
  }

  return (
    <dialog
      class="preview"
      data-view={view}
      data-kind={scene.kind}
      aria-label={`Aperçu de la scène ${scene.title}`}
      ref={(element) => {
        dialog = element;
        element.showModal();
      }}
      onClose={onClose}
      onCancel={(event) => {
        // Échap range d’abord l’outil en cours.
        if (!table?.mode()) return;
        event.preventDefault();
        table.mode(undefined);
      }}
    >
      {table && <CombatRolls rolls={table.rolls} />}
      <header class="preview-bar">
        {table && (
          <>
            <img
              class="preview-cover"
              src={() =>
                scene.cover ? url(scene.cover) : "/regles/images/accueil.webp"
              }
              alt=""
            />
            <div class="preview-title">
              <strong>Combat tactique</strong>
              <span>
                {() => {
                  const c = table.combat();
                  if (c?.phase === "over") return "Combat terminé";
                  const actor = c && current(c);
                  return actor ? `Tour de ${actor.name}` : "Placement initial";
                }}
              </span>
            </div>
          </>
        )}
        <span class="preview-label control-face">
          <LineIcon name="screen" /> Aperçu
        </span>
        <div class="view-switch" role="group" aria-label="Point de vue">
          {(
            [
              ["gm", "MJ", "user"],
              ["players", "Joueurs", "users"],
            ] as const
          ).map(([value, label, icon]) => (
            <button
              type="button"
              aria-pressed={() => view() === value}
              onClick={() => {
                if (view() !== value) clearTool();
                view(value);
              }}
            >
              <LineIcon name={icon} /> {label}
            </button>
          ))}
        </div>
        <If when={() => table && view() === "players"}>
          <div class="view-switch" role="group" aria-label="Joueur">
            {fakePlayers.map(({ id, name }) => (
              <button
                type="button"
                aria-pressed={() => player() === id}
                onClick={() => {
                  if (player() !== id) clearTool();
                  player(id);
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </If>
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
          <LineIcon name="cross" />
        </button>
      </header>

      <div class="preview-stage">
        {table ? (
          <CombatStage table={table} viewer={viewer} level={levelId} />
        ) : (
          <div class="stage" onClick={advance}>
            {stage}
          </div>
        )}
      </div>

      {table ? (
        <div class="combat-sidebar">
          {gm}
          {() => {
            const combat = table.combat();
            return combat && <CombatJournal c={combat} />;
          }}
        </div>
      ) : (
        gm
      )}

      <If when={() => levels().length > 1}>
        <nav class="preview-strip" aria-label="Niveaux">
          <For values={levels}>
            {(item) => (
              <button
                class="level-tab"
                type="button"
                aria-current={() => levelId() === item.id}
                onClick={() => {
                  if (levelId() !== item.id) clearTool();
                  levelId(item.id);
                }}
              >
                {() => item.name || "Sans nom"}
              </button>
            )}
          </For>
        </nav>
      </If>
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
            disabled={() => !loop && index() >= shots().length}
            onClick={advance}
          >
            ›
          </button>
        </nav>
      </If>
    </dialog>
  );
}
