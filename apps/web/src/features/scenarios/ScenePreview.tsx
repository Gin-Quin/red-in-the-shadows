import { LineIcon } from "../../components/LineIcon";
import {
  $,
  $$,
  For,
  If,
  untrack,
  useAnimationLoop,
  useCleanup,
  useEffect,
  useEventListener,
} from "@gin-quin/voby";
import { current } from "../../../../../packages/game/src/combat";
import {
  cameraSeconds,
  shotStarts,
  type Framing,
  type Scene,
  type Shot,
  type Subtitle,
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
import { ShotCanvas } from "./shot-canvas";
import { cameraForShot } from "./shot-effects";

type View = "gm" | "players";

/** Plan monté sur la scène ; le dernier monté est au-dessus. */
interface Layer {
  shot: Shot;
  /** Début du plan dans le repère de performance.now(), conservé pendant sa sortie. */
  startedAt: number;
  element?: HTMLElement;
}

/**
 * Applique le mouvement de caméra d’un plan à son image : chaque étape part
 * et arrive en douceur.
 */
function play(image: HTMLImageElement, { shot, startedAt }: Layer) {
  if (shot.kind !== "image" || !shot.camera) return;
  const camera = cameraForShot(shot.camera, shot.seconds);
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
    {
      duration: total * 1000,
      delay: startedAt - performance.now(),
      fill: "forwards",
    },
  );
}

/**
 * Dessine un plan à effets dans son canvas, image par image, tant qu’il est
 * affiché. Les effets suivent le plan même si le média charge en retard ou
 * si la vidéo se termine avant lui. Le média reste dessous : une vidéo
 * muette masquée serait mise en pause par le navigateur.
 */
function playEffects(
  canvas: HTMLCanvasElement,
  source: HTMLImageElement | HTMLVideoElement,
  { shot, startedAt }: Layer,
) {
  const renderer = new ShotCanvas(canvas, source, shot);
  const frame = () => {
    if (!canvas.isConnected) return;
    renderer.draw(Math.max(0, (performance.now() - startedAt) / 1000));
    requestAnimationFrame(frame);
  };
  frame();
}

/** Mêmes sous-titres, dans le même ordre : rien à redessiner. */
const sameSubtitles = (a: Subtitle[], b: Subtitle[]) =>
  a.length === b.length && a.every((item, k) => item === b[k]);

/**
 * Lance une scène en plein écran telle qu’elle se jouera, vue du MJ (notes,
 * plans, musique) ou des joueurs (seulement ce qu’on leur montre). La playlist
 * démarre seule et boucle selon ses réglages, et se tait pendant une vidéo sonore.
 * Une cinématique suit son horloge : chaque plan y démarre à son début, les
 * sous-titres s’y affichent, et changer de plan la place au début du plan.
 * ponytail: les plans se suivent au clic ou en lecture auto ; la table de jeu
 * décidera qui les lance.
 */
export function ScenePreview({
  scenarioId,
  scene,
  media,
  pending,
  at = 0,
  onClose,
}: {
  scenarioId: string;
  scene: Scene;
  media: Media[];
  /** Contenu propre au type, pas encore développé. */
  pending?: string;
  /** Instant de l’horloge d’une cinématique à l’ouverture, en secondes. */
  at?: number;
  onClose: () => void;
}) {
  const url = (asset: string) => mediaUrl(scenarioId, asset);
  const nameOf = (asset: string) =>
    media.find(({ id }) => id === asset)?.name ?? "Média supprimé";
  const shots = () => (scene.kind === "cinematic" ? scene.shots : []);
  const subtitles = scene.kind === "cinematic" ? scene.subtitles : [];
  // Lus à l’ouverture : l’éditeur est caché pendant l’aperçu.
  const starts = shotStarts(shots());
  const view = $<View>("gm");
  // `shots().length` : après le dernier plan, la scène est au noir.
  const index = $(
    Math.max(
      0,
      starts.findLastIndex((start) => start <= at),
    ),
  );
  const shot = () => shots()[index()];
  let base = at;
  let since = performance.now();
  const layerAt = (shot: Shot, i: number): Layer => ({
    shot,
    startedAt: since + (starts[i]! - base) * 1000,
  });
  const layers = $<Layer[]>(shot() ? [layerAt(shot()!, index())] : []);
  let transition = 0;
  // Combat : le MJ choisit le niveau regardé ; un joueur ne verra que celui
  // de son personnage.
  const levels = () => (scene.kind === "combat" ? scene.levels : []);
  const levelId = $(levels()[0]?.id);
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
  /** Plan qui suit ; après le dernier, le premier en boucle, sinon le noir. */
  const following = () => {
    const to = index() + 1;
    return loop && to >= shots().length ? 0 : to;
  };
  const advance = () => go(following());
  // L’image du plan suivant se charge d’avance : la coupe tombe à l’heure.
  useEffect(() => {
    const after = shots()[following()];
    if (after?.kind === "image") new Image().src = url(after.asset);
  });
  useCleanup(() => {
    transition++;
  });

  /** Horloge de la cinématique, en secondes ; négative avant son début. */
  const now = () => base + (performance.now() - since) / 1000;
  const seek = (time: number) => {
    base = time;
    since = performance.now();
  };
  const shown = $<Subtitle[]>([], { equals: sameSubtitles });
  /** Fondu de sortie du plan affiché avant `to`, en secondes. */
  function fadeOut(to: number) {
    const top = layers().at(-1);
    return !shots()[to]?.crossfade && top?.element && top.shot.id === shot()?.id
      ? Math.min(top.shot.seconds, top.shot.fadeOut / 1000)
      : 0;
  }
  if (scene.kind === "cinematic")
    useAnimationLoop(() => {
      const end = starts[index() + 1];
      // Sans lecture auto, l’horloge attend le MJ à la fin du plan.
      if (!autoplay && end !== undefined && now() > end) seek(end);
      const t = now();
      shown(
        subtitles.filter(
          ({ start, seconds, text }) =>
            text && start <= t && t < start + seconds,
        ),
      );
      // Le fondu de sortie finit au début du plan suivant.
      if (autoplay && end !== undefined && t >= end - fadeOut(following()))
        go(following(), Math.max(0, end - t));
    });

  /**
   * Passe au plan `to` et place l’horloge à son début, moins le fondu : le
   * plan affiché s’efface vers le noir, puis le suivant apparaît ; un plan
   * enchaîné apparaît directement par-dessus. Le plan affiché reste dessous
   * tant que le suivant charge : une coupe franche ne passe pas par le noir.
   */
  async function go(to: number, remaining?: number) {
    if (to < 0 || to > shots().length) return;
    const run = ++transition;
    const next = shots()[to];
    // En lecture auto, garder l’horloge continue, même quand un plan
    // raccourci dure moins que son fondu de sortie.
    const fade = Math.min(fadeOut(to), remaining ?? Infinity);
    if (remaining === undefined || to === 0) seek(starts[to]! - fade);
    index(to);
    ended(false);
    const top = layers().at(-1);
    if (top?.element && fade > 0) {
      await top.element
        .animate([{ opacity: 0 }], {
          duration: fade * 1000,
          fill: "forwards",
        })
        .finished.catch(() => {});
      if (run !== transition) return;
    }
    layers(next ? [...layers(), layerAt(next, to)] : []);
  }
  /**
   * Fait apparaître un plan chargé et retire ceux qu’il recouvre : dès son
   * apparition s’il vient du noir, à la fin de son fondu s’il est enchaîné.
   */
  function appear(layer: Layer, element: HTMLElement) {
    if (layer.element) return;
    layer.element = element;
    const uncover = () => {
      const list = layers();
      const at = list.indexOf(layer);
      if (at > 0) layers(list.slice(at));
    };
    const animation = element.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: layer.shot.fadeIn,
      fill: "forwards",
    });
    (layer.shot.crossfade ? animation.finished : animation.ready)
      .then(uncover)
      .catch(() => {});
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
    const show = (media: HTMLElement) => appear(layer, media.parentElement!);
    // Avec des effets, le plan se dessine dans un canvas, caméra comprise.
    let canvas: HTMLCanvasElement | undefined;
    return (
      <div class="layer">
        {item.kind === "image" ? (
          <img
            src={url(item.asset)}
            alt=""
            onLoad={({ currentTarget: image }) =>
              // Décodée d’abord : elle ne s’affiche pas vide une image.
              image
                .decode()
                .catch(() => {})
                .then(() => {
                  show(image);
                  if (canvas) playEffects(canvas, image, layer);
                  else play(image, layer);
                })
            }
            onError={(event) => show(event.currentTarget)}
          />
        ) : (
          <video
            src={url(item.asset)}
            autoPlay
            playsInline
            muted={!item.sound}
            onLoadedData={(event) => {
              show(event.currentTarget);
              if (canvas) playEffects(canvas, event.currentTarget, layer);
            }}
            onPlay={() => isCurrent() && ended(false)}
            onEnded={() => isCurrent() && ended(true)}
            onError={(event) => {
              show(event.currentTarget);
              if (isCurrent()) ended(true);
            }}
          />
        )}
        {!!item.effects?.length && (
          <canvas class="shot-effects-canvas" ref={(c) => (canvas = c)} />
        )}
        {item.vignette && <div class="vignette" />}
      </div>
    );
  };
  /**
   * Sous-titres affichés, empilés : celui d’une scène libre, ou ceux de
   * l’horloge d’une cinématique. Un joueur ne voit que ceux qu’on lui destine.
   */
  const captions = () =>
    (scene.kind === "free"
      ? scene.caption
        ? [scene.caption]
        : []
      : shown()
    ).filter(({ players }) => players || view() === "gm");
  const subtitleView = ({
    text,
    players,
    speaker,
  }: {
    text: string;
    players: boolean;
    speaker?: string;
  }) => (
    <p class={players ? "subtitle" : "subtitle gm-only"}>
      {!players && <small>MJ</small>}
      {speaker && <b>{speaker}</b>}
      {text}
    </p>
  );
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
            // Cinématique : la musique se place à l’horloge, comme les
            // sous-titres, et la suit en lecture auto.
            clock={scene.kind === "cinematic" ? now : undefined}
            follow={autoplay}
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
            <div class="subtitle-stack">
              <For values={captions}>{subtitleView}</For>
            </div>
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
