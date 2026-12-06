import { For, If, untrack } from "@gin-quin/voby";
import type {
  Camera,
  Framing,
  Scene,
  Shot,
} from "../../../../../packages/game/src/scenario";
import { confirmAction } from "../../components/confirm";
import { MediaDropTile } from "./MediaDropTile";
import { mediaUrl, type Media } from "./MediaCatalog";

type Cinematic = Extract<Scene, { kind: "cinematic" }>;

/** Liste ordonnée des plans d’une scène cinématique. */
export function CinematicEditor({
  scenarioId,
  scene,
  media,
  changed,
  onPreview,
}: {
  scenarioId: string;
  scene: Cinematic;
  /** Catalogue du scénario : un envoi y ajoute le média. */
  media: Media[];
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
        ? { kind: "video", id, asset, sound: true }
        : { kind: "image", id, asset },
    );
    changed();
  }
  const indexOf = (shot: Shot) =>
    scene.shots.findIndex(({ id }) => id === shot.id);
  function move(shot: Shot, offset: number) {
    const from = indexOf(shot);
    const to = from + offset;
    if (to < 0 || to >= scene.shots.length) return;
    scene.shots.splice(to, 0, ...scene.shots.splice(from, 1));
    changed();
  }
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

  const zoomSlider = (framing: Framing, label: string, tone: string) => (
    <label class={`camera-zoom ${tone}`}>
      <span>{label}</span>
      <input
        type="range"
        min={100}
        max={400}
        step={5}
        value={framing.zoom}
        onInput={(event) => (framing.zoom = event.currentTarget.valueAsNumber)}
        onChange={changed}
      />
      <output>
        {() =>
          `×${(framing.zoom / 100).toLocaleString("fr-FR", { maximumFractionDigits: 2 })}`
        }
      </output>
    </label>
  );

  /** Cadres Début et Fin posés sur l’image, zooms et durée à côté. */
  const cameraEditor = (
    shot: Extract<Shot, { kind: "image" }>,
    camera: Camera,
  ) => (
    <div class="camera">
      <div class="framer">
        <img src={url(shot.asset)} alt="" />
        {(
          [
            [camera.from, "Début", "from"],
            [camera.to, "Fin", "to"],
          ] as const
        ).map(([framing, label, tone]) => (
          <div
            class={`frame ${tone}`}
            style={frameStyle(framing)}
            onPointerDown={(event) => drag(event, framing)}
          >
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div class="camera-controls">
        {zoomSlider(camera.from, "Début", "from")}
        {zoomSlider(camera.to, "Fin", "to")}
        <label class="camera-seconds">
          <span>Durée</span>
          <input
            type="number"
            min={1}
            max={600}
            value={camera.seconds}
            onChange={(event) => {
              const input = event.currentTarget;
              const value = Math.round(input.valueAsNumber);
              if (Number.isFinite(value))
                camera.seconds = Math.min(600, Math.max(1, value));
              input.value = String(camera.seconds);
              changed();
            }}
          />
          <span>s</span>
        </label>
        <p>
          Glisse les cadres sur l’image : la caméra part du cadre Début et finit
          sur le cadre Fin.
        </p>
      </div>
    </div>
  );

  const toggle = (
    label: string,
    title: string,
    checked: () => boolean,
    set: (on: boolean) => void,
  ) => (
    <label class="toggle" title={title}>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(event) => {
          set(event.currentTarget.checked);
          changed();
        }}
      />
      {label}
    </label>
  );

  return (
    <div class="cinematic">
      <h2>Plans de la cinématique</h2>
      <If when={() => scene.shots.length > 0}>
        <p class="hint">
          Clique sur une miniature pour prévisualiser la scène depuis ce plan.
        </p>
      </If>
      <ol class="shots">
        <For values={() => scene.shots}>
          {(shot) => (
            <li class="shot">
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
                          ? `Image · caméra ${shot.camera.seconds} s`
                          : "Image fixe"
                    }
                  </span>
                </div>
                {shot.kind === "image"
                  ? toggle(
                      "Caméra",
                      "Mouvement de caméra sur l’image",
                      () => !!shot.camera,
                      (on) =>
                        (shot.camera = on
                          ? {
                              from: { x: 50, y: 50, zoom: 100 },
                              to: { x: 50, y: 50, zoom: 150 },
                              seconds: 8,
                            }
                          : undefined),
                    )
                  : toggle(
                      "Son",
                      "Le son de la vidéo coupe la musique de fond",
                      () => shot.sound,
                      (on) => (shot.sound = on),
                    )}
                <div class="shot-tools">
                  <button
                    class="icon-button"
                    type="button"
                    title="Monter"
                    aria-label="Monter"
                    disabled={() => scene.shots[0]?.id === shot.id}
                    onClick={() => move(shot, -1)}
                  >
                    ↑
                  </button>
                  <button
                    class="icon-button"
                    type="button"
                    title="Descendre"
                    aria-label="Descendre"
                    disabled={() => scene.shots.at(-1)?.id === shot.id}
                    onClick={() => move(shot, 1)}
                  >
                    ↓
                  </button>
                  <button
                    class="icon-button danger"
                    type="button"
                    title="Retirer le plan"
                    aria-label="Retirer le plan"
                    onClick={() => remove(shot)}
                  >
                    ✕
                  </button>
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
        media={media}
        onAdd={addShot}
      />
    </div>
  );
}
