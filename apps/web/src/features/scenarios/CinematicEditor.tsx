import { $$, For, untrack, type FunctionMaybe } from "@gin-quin/voby";
import { LineIcon } from "../../components/LineIcon";
import {
  cameraSeconds,
  imageSeconds,
  maxCameraSteps,
  maxFade,
  shotDefaults,
  type Camera,
  type Framing,
  type Scene,
  type Shot,
} from "../../../../../packages/game/src/scenario";
import { confirmAction } from "../../components/confirm";
import { MediaDropTile } from "./MediaDropTile";
import { reorderable } from "./reorder";
import { Toggle } from "./Toggle";
import { mediaUrl, type Media, type OpenMediaPicker } from "./MediaCatalog";

type Cinematic = Extract<Scene, { kind: "cinematic" }>;

/** Liste ordonnée des plans d’une scène cinématique. */
export function CinematicEditor({
  scenarioId,
  scene,
  media,
  openPicker,
  changed,
  onPreview,
}: {
  scenarioId: string;
  scene: Cinematic;
  /** Catalogue du scénario : un envoi y ajoute le média. */
  media: Media[];
  openPicker: OpenMediaPicker;
  changed: () => void;
  /** Ouvre l’aperçu de la scène sur ce plan. */
  onPreview: (shot: string) => void;
}) {
  const url = (asset: string) => mediaUrl(scenarioId, asset);
  const nameOf = (asset: string) =>
    media.find(({ id }) => id === asset)?.name ?? "Média supprimé";

  function addShot({ id: asset, type }: Media) {
    const id = crypto.randomUUID();
    scene.shots.push(
      type.startsWith("video/")
        ? { kind: "video", id, asset, sound: true, ...shotDefaults }
        : { kind: "image", id, asset, seconds: imageSeconds, ...shotDefaults },
    );
    changed();
  }
  const indexOf = (shot: Shot) =>
    scene.shots.findIndex(({ id }) => id === shot.id);
  const order = reorderable(() => scene.shots, changed);
  async function remove(shot: Shot) {
    if (
      !(await confirmAction(
        `Retirer « ${nameOf(shot.asset)} » de la cinématique ? Le média reste dans les médias du scénario.`,
        "Retirer",
      ))
    )
      return;
    scene.shots.splice(indexOf(shot), 1);
    changed();
  }

  const thumb = (shot: Shot) =>
    shot.kind === "image" ? (
      <img src={url(shot.asset)} alt="" loading="lazy" />
    ) : (
      <video src={url(shot.asset)} preload="metadata" muted />
    );

  /** Fenêtre visible d’un cadrage, en % de l’image : voir `play`. */
  const frameStyle = (framing: Framing) => () => {
    const size = 10_000 / framing.zoom;
    const free = 100 - size;
    return {
      width: `${size}%`,
      height: `${size}%`,
      left: `${(framing.x * free) / 100}%`,
      top: `${(framing.y * free) / 100}%`,
      // Le plus petit cadre reste au-dessus, donc saisissable.
      zIndex: framing.zoom,
    };
  };
  /** Déplace un cadre sur l’image ; enregistre au relâchement. */
  function drag(event: PointerEvent, framing: Framing) {
    const frame = event.currentTarget as HTMLElement;
    const box = frame.parentElement!.getBoundingClientRect();
    // Marge de déplacement du cadre, en % de l’image.
    const free = 100 - 10_000 / framing.zoom;
    if (free <= 0) return;
    event.preventDefault();
    frame.setPointerCapture(event.pointerId);
    const { clientX, clientY } = event;
    const { x, y } = framing;
    const shift = (from: number, pixels: number, length: number) =>
      Math.min(
        100,
        Math.max(0, Math.round(from + (pixels / length) * (10_000 / free))),
      );
    frame.onpointermove = (move) => {
      framing.x = shift(x, move.clientX - clientX, box.width);
      framing.y = shift(y, move.clientY - clientY, box.height);
    };
    frame.onpointerup = () => {
      frame.onpointermove = frame.onpointerup = null;
      changed();
    };
  }

  const zoomSlider = (framing: Framing, label: () => string) => (
    <>
      <input
        type="range"
        min={100}
        max={400}
        step={5}
        aria-label={() => `Zoom ${label()}`}
        value={framing.zoom}
        onInput={(event) => (framing.zoom = event.currentTarget.valueAsNumber)}
        onChange={changed}
      />
      <output>
        {() =>
          `×${(framing.zoom / 100).toLocaleString("fr-FR", { maximumFractionDigits: 2 })}`
        }
      </output>
    </>
  );

  /**
   * Cadres posés sur l’image : Début, étapes, Fin ; zoom et durée de chaque
   * étape à côté. Une nouvelle étape s’ajoute après la dernière, qui devient
   * intermédiaire.
   */
  const cameraEditor = (
    shot: Extract<Shot, { kind: "image" }>,
    camera: Camera,
  ) => {
    const role = (index: FunctionMaybe<number>) => {
      const last = () => $$(index) === camera.steps.length - 1;
      return {
        label: () => (last() ? "Fin" : `Étape ${$$(index) + 1}`),
        tone: () => (last() ? "to" : "step"),
      };
    };
    const frame = (
      framing: Framing,
      label: () => string,
      tone: () => string,
    ) => (
      <div
        class={() => `frame ${tone()}`}
        style={frameStyle(framing)}
        onPointerDown={(event) => drag(event, framing)}
      >
        <span>{label}</span>
      </div>
    );
    function addStep() {
      const last = camera.steps.at(-1)!;
      camera.steps.push({
        x: last.x,
        y: last.y,
        zoom: Math.min(400, last.zoom + 25),
        seconds: 4,
      });
      changed();
    }
    return (
      <div class="camera">
        <div class="framer">
          <img src={url(shot.asset)} alt="" />
          {frame(
            camera.from,
            () => "Début",
            () => "from",
          )}
          <For values={() => camera.steps}>
            {(step, index) => {
              const { label, tone } = role(index);
              return frame(step, label, tone);
            }}
          </For>
        </div>
        <div class="camera-controls">
          <div class="camera-step from">
            <span>Début</span>
            {zoomSlider(camera.from, () => "Début")}
          </div>
          <For values={() => camera.steps}>
            {(step, index) => {
              const { label, tone } = role(index);
              return (
                <div class={() => `camera-step ${tone()}`}>
                  <span>{label}</span>
                  {zoomSlider(step, label)}
                  {seconds(
                    "",
                    "Durée pour rejoindre ce cadre depuis le précédent",
                    () => step.seconds,
                    (value) => (step.seconds = value),
                  )}
                  <button
                    class="icon-button danger"
                    type="button"
                    title="Retirer cette étape"
                    aria-label="Retirer cette étape"
                    disabled={() => camera.steps.length === 1}
                    onClick={() => {
                      camera.steps.splice($$(index), 1);
                      changed();
                    }}
                  >
                    <LineIcon name="cross" />
                  </button>
                </div>
              );
            }}
          </For>
          <button
            class="button ghost camera-add"
            type="button"
            disabled={() => camera.steps.length >= maxCameraSteps}
            onClick={addStep}
          >
            + Étape
          </button>
          <p>
            Glisse les cadres sur l’image : la caméra part de Début, passe par
            chaque étape dans l’ordre et finit sur Fin.
          </p>
        </div>
      </div>
    );
  };

  const toggle = (
    label: string,
    title: string,
    checked: () => boolean,
    set: (on: boolean) => void,
  ) => (
    <Toggle
      label={label}
      title={title}
      checked={checked}
      set={(on) => {
        set(on);
        changed();
      }}
    />
  );

  /**
   * Durée saisie en secondes. `unit` : unités enregistrées par seconde, 1000
   * pour un fondu en millisecondes, au dixième de seconde.
   */
  const seconds = (
    label: string,
    title: string,
    get: () => number,
    set: (value: number) => void,
    {
      min = 1,
      max = 600,
      unit = 1,
      disabled,
    }: {
      min?: number;
      max?: number;
      unit?: number;
      disabled?: () => boolean;
    } = {},
  ) => {
    const precision = unit === 1 ? 1 : 10;
    return (
      <label class="duration" title={title}>
        {label && <span>{label}</span>}
        <input
          type="number"
          min={min / unit}
          max={max / unit}
          step={1 / precision}
          value={get() / unit}
          disabled={disabled}
          onChange={(event) => {
            const input = event.currentTarget;
            const value =
              (Math.round(input.valueAsNumber * precision) * unit) / precision;
            if (Number.isFinite(value))
              set(Math.min(max, Math.max(min, value)));
            input.value = String(get() / unit);
            changed();
          }}
        />
        <span>s</span>
      </label>
    );
  };
  const fade = (
    label: string,
    title: string,
    get: () => number,
    set: (ms: number) => void,
    disabled?: () => boolean,
  ) =>
    seconds(label, title, get, set, {
      min: 0,
      max: maxFade,
      unit: 1000,
      disabled,
    });

  return (
    <section class="panel cinematic">
      <header class="editor-section-head">
        <h2>
          Plans <small>{() => scene.shots.length}</small>
        </h2>
        <div class="playback">
          {toggle(
            "Lecture auto",
            "Chaque plan passe au suivant à la fin de sa durée, de sa caméra ou de sa vidéo",
            () => scene.autoplay,
            (on) => (scene.autoplay = on),
          )}
          {toggle(
            "Boucle",
            "Après le dernier plan, la cinématique reprend au premier",
            () => scene.loop,
            (on) => (scene.loop = on),
          )}
        </div>
      </header>
      <ol class="shots" {...order.list}>
        <For values={() => scene.shots}>
          {(shot) => (
            <li class="shot" {...order.row(shot)}>
              <div class="shot-row">
                <button
                  class="shot-thumb"
                  type="button"
                  title="Prévisualiser la scène depuis ce plan"
                  onClick={() => onPreview(shot.id)}
                >
                  {thumb(shot)}
                </button>
                <div class="shot-info">
                  <span class="shot-name">{() => nameOf(shot.asset)}</span>
                  <span class="shot-meta">
                    {() =>
                      shot.kind === "video"
                        ? `Vidéo · ${shot.sound ? "sonore" : "muette"}`
                        : shot.camera
                          ? `Image · caméra ${cameraSeconds(shot.camera)} s`
                          : "Image fixe"
                    }
                  </span>
                </div>
                <div class="fades">
                  {() =>
                    scene.autoplay &&
                    shot.kind === "image" &&
                    !shot.camera &&
                    untrack(() =>
                      seconds(
                        "Durée",
                        "Durée d’affichage en lecture auto",
                        () => shot.seconds,
                        (value) => (shot.seconds = value),
                      ),
                    )
                  }
                  {fade(
                    "Entrée",
                    "Fondu d’entrée, en secondes ; 0 : coupe franche",
                    () => shot.fadeIn,
                    (ms) => (shot.fadeIn = ms),
                  )}
                  {toggle(
                    "Enchaîné",
                    "Fondu enchaîné : le plan apparaît sur le précédent, sans passer par le noir",
                    () => shot.crossfade,
                    (on) => (shot.crossfade = on),
                  )}
                  {fade(
                    "Sortie",
                    "Fondu de sortie vers le noir, en secondes ; 0 : coupe franche. Sans effet si le plan suivant s’enchaîne.",
                    () => shot.fadeOut,
                    (ms) => (shot.fadeOut = ms),
                    () => !!scene.shots[indexOf(shot) + 1]?.crossfade,
                  )}
                </div>
                <div class="shot-toggles">
                  {toggle(
                    "Vignette",
                    "Assombrit les bords du plan",
                    () => shot.vignette,
                    (on) => (shot.vignette = on),
                  )}
                  {shot.kind === "image"
                    ? toggle(
                        "Caméra",
                        "Mouvement de caméra sur l’image",
                        () => !!shot.camera,
                        (on) =>
                          (shot.camera = on
                            ? {
                                from: { x: 50, y: 50, zoom: 100 },
                                steps: [
                                  { x: 50, y: 50, zoom: 150, seconds: 8 },
                                ],
                              }
                            : undefined),
                      )
                    : toggle(
                        "Son",
                        "Le son de la vidéo coupe la musique de fond",
                        () => shot.sound,
                        (on) => (shot.sound = on),
                      )}
                </div>
                <div class="shot-tools">
                  <button
                    class="icon-button danger"
                    type="button"
                    title="Retirer le plan"
                    aria-label="Retirer le plan"
                    onClick={() => remove(shot)}
                  >
                    <LineIcon name="cross" />
                  </button>
                  {order.handle(shot, "le plan")}
                </div>
              </div>
              {shot.kind === "image" &&
                (() => {
                  const camera = shot.camera;
                  return camera && untrack(() => cameraEditor(shot, camera));
                })}
            </li>
          )}
        </For>
      </ol>
      <MediaDropTile
        slot="plans"
        scenarioId={scenarioId}
        openPicker={openPicker}
        media={media}
        onAdd={addShot}
      />
    </section>
  );
}
