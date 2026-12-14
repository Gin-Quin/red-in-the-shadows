import { $, $$, For, store, untrack, type FunctionMaybe } from "@gin-quin/voby";
import { LineIcon } from "../../components/LineIcon";
import { Stepper } from "../../components/Stepper";
import {
  cameraSeconds,
  maxCameraSteps,
  maxCinematicSeconds,
  maxFade,
  maxShotSeconds,
  minShotSeconds,
  setShotSeconds,
  shotStarts,
  type Camera,
  type Framing,
  type Scene,
  type Shot,
} from "../../../../../packages/game/src/scenario";
import { confirmAction, showMessage } from "../../components/confirm";
import { mediaDrop } from "./MediaDropTile";
import { duplicateShot, splitDurations } from "./duplicate-shot";
import {
  applyVideoLength,
  insertShot,
  relocateShot,
  replaceShotImage,
  resizeShot,
  setShotStart,
} from "./edit-shots";
import { reorderable } from "./reorder";
import { Toggle } from "./Toggle";
import { cameraForShot, cameraPosition, readShotTime } from "./shot-effects";
import { AddEffect, ShotEffects } from "./ShotEffects";
import { mediaUrl, type Media, type OpenMediaPicker } from "./MediaCatalog";
import { mediaSeconds } from "./playlist";

export type Cinematic = Extract<Scene, { kind: "cinematic" }>;

/** Au millième de seconde : les sommes de décimales restent exactes. */
export const toMs = (seconds: number) => Math.round(seconds * 1000) / 1000;
/** Temps d’un plan ou d’un sous-titre, dans ses bornes. */
export const clampSeconds = (seconds: number) =>
  Math.min(maxShotSeconds, Math.max(minShotSeconds, toMs(seconds)));

/**
 * Durée saisie en secondes, au millième près (1,35 s). `unit` : unités
 * enregistrées par seconde, 1000 pour un fondu en millisecondes. `set` reçoit
 * une valeur dans ses bornes.
 */
export const secondsField = (
  label: string,
  title: string,
  get: () => number,
  set: (value: number) => void,
  {
    min = minShotSeconds,
    max = maxShotSeconds,
    unit = 1,
    emptyAsZero = false,
    disabled,
  }: {
    min?: number;
    max?: number;
    unit?: number;
    emptyAsZero?: boolean;
    disabled?: () => boolean;
  } = {},
) => (
  <label class="duration" title={title}>
    {label && <span>{label}</span>}
    <Stepper by={0.1}>
      <input
        type="number"
        min={min / unit}
        max={max / unit}
        step="any"
        value={() => get() / unit}
        disabled={disabled}
        onChange={(event) => {
          const input = event.currentTarget;
          // En millisecondes entières, puis dans l’unité enregistrée.
          const value =
            (Math.round(readShotTime(input, emptyAsZero) * 1000) * unit) / 1000;
          if (Number.isFinite(value)) set(Math.min(max, Math.max(min, value)));
          input.value = String(get() / unit);
        }}
      />
    </Stepper>
    <span>s</span>
  </label>
);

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
  /** Ouvre l’aperçu de la scène à cet instant de son horloge. */
  onPreview: (at: number) => void;
}) {
  const url = (asset: string) => mediaUrl(scenarioId, asset);
  /** Durée lisible, au millième : « 1,35 ». */
  const duration = (value: number) =>
    value.toLocaleString("fr-FR", { maximumFractionDigits: 3 });
  const nameOf = (asset: string) =>
    media.find(({ id }) => id === asset)?.name ?? "Média supprimé";

  async function addShot(item: Media, beforeId?: string) {
    const shot = insertShot(scene.shots, item, beforeId);
    if (!shot)
      return showMessage(
        "Insertion impossible à cet emplacement sans décaler les autres plans.",
      );
    changed();
    if (shot.kind !== "video" || beforeId !== undefined) return;
    // Ne pas écraser une durée déjà retouchée pendant le chargement.
    const length = await mediaSeconds(url(shot.asset));
    if (length && applyVideoLength(scene.shots, shot, clampSeconds(length)))
      changed();
  }
  function chooseImage(shot: Extract<Shot, { kind: "image" }>) {
    openPicker({
      slot: "shotImage",
      label: `Remplacer l’image du plan ${indexOf(shot) + 1}`,
      choose: (item) => {
        if (indexOf(shot) >= 0 && replaceShotImage(shot, item)) changed();
      },
    });
  }
  const indexOf = (shot: Shot) =>
    scene.shots.findIndex(({ id }) => id === shot.id);
  function relocate(from: number, to?: number) {
    if (from < 0) return;
    const issue = relocateShot(scene.shots, from, to);
    if (issue) return showMessage(issue);
    changed();
  }
  const order = reorderable(() => scene.shots, changed, {}, relocate);
  function duplicate(shot: Shot) {
    const durations = splitDurations(shot.seconds);
    if (!durations) return;
    const copy = duplicateShot(store.unwrap(shot));
    setShotSeconds(shot, durations.first);
    setShotSeconds(copy, durations.second);
    scene.shots.splice(indexOf(shot) + 1, 0, copy);
    changed();
  }
  async function remove(shot: Shot) {
    if (indexOf(shot) === 0 && scene.shots.length > 1)
      return showMessage(
        "Retirer le premier plan décalerait les suivants. Le premier plan doit commencer à 0 s.",
      );
    if (
      !(await confirmAction(
        `Retirer « ${nameOf(shot.asset)} » de la cinématique ? Le média reste dans les médias du scénario.`,
        "Retirer",
      ))
    )
      return;
    relocate(indexOf(shot));
  }

  /** Seule l’origine de la saisie change en mode relatif. */
  const startField = (shot: Shot) => () => {
    const relative = scene.relativeTiming;
    return untrack(() =>
      seconds(
        relative ? "Après" : "Début",
        relative
          ? "Secondes après le début du plan précédent. Les autres débuts restent fixes."
          : "Début du plan sur l’horloge de la cinématique ; le plan précédent s’allonge ou raccourcit d’autant",
        () => {
          const index = indexOf(shot);
          if (index < 1) return 0;
          return relative
            ? scene.shots[index - 1]!.seconds
            : shotStarts(scene.shots)[index]!;
        },
        (value) => setShotStart(scene.shots, indexOf(shot), value, relative),
        {
          min: relative ? minShotSeconds : 0,
          max: relative ? maxShotSeconds : maxCinematicSeconds,
          disabled: () => indexOf(shot) < 1,
        },
      ),
    );
  };
  function insertButton(before?: Shot, index?: FunctionMaybe<number>) {
    const unavailable = () => {
      if (!before) return;
      const previous = scene.shots[$$(index!) - 1];
      if (!previous) return "Le premier plan commence déjà à 0 s";
      if (!splitDurations(previous.seconds))
        return "Le plan précédent est trop court pour être partagé";
    };
    const label = () =>
      unavailable() ??
      (before
        ? `Insérer un plan avant le plan ${$$(index!) + 1}`
        : scene.shots.length
          ? "Insérer un plan après le dernier plan"
          : "Insérer un plan");
    const { props, pick, hover, busy, feedback } = mediaDrop({
      slot: "plans",
      scenarioId,
      media,
      openPicker,
      onAdd: (item) => addShot(item, before?.id),
    });
    return (
      <button
        type="button"
        class="shot-insert"
        {...props}
        disabled={() => !!unavailable()}
        aria-label={label}
        title={() =>
          before && !unavailable()
            ? "Partager la durée du plan précédent sans décaler les autres plans"
            : label()
        }
        onClick={() => pick(label())}
      >
        {() => !unavailable() && <LineIcon name="plus" />}
        <span role="status">
          {() => {
            const reason = unavailable();
            if (reason) return reason;
            if (hover() === "invalid") return "Dépôt incompatible";
            if (busy()) return "Importation en cours…";
            return feedback() || "Insérer un plan";
          }}
        </span>
      </button>
    );
  }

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
      cameraPosition(from + (pixels / length) * (10_000 / free), from);
    frame.onpointermove = (move) => {
      framing.x = shift(x, move.clientX - clientX, box.width);
      framing.y = shift(y, move.clientY - clientY, box.height);
    };
    frame.onpointerup = () => {
      frame.onpointermove = frame.onpointerup = null;
      changed();
    };
  }

  const positionField = (
    framing: Framing,
    axis: "x" | "y",
    label: () => string,
  ) => (
    <label
      class="position-field"
      title={
        axis === "x"
          ? "De 0 (gauche) à 100 (droite)"
          : "De 0 (haut) à 100 (bas)"
      }
    >
      <span>{axis.toUpperCase()}</span>
      <Stepper>
        <input
          type="number"
          min={0}
          max={100}
          step={1}
          aria-label={() => `Position ${axis.toUpperCase()} ${label()}`}
          value={() => framing[axis]}
          onChange={(event) => {
            const input = event.currentTarget;
            const value = cameraPosition(input.valueAsNumber, framing[axis]);
            input.value = String(value);
            if (value === framing[axis]) return;
            framing[axis] = value;
            changed();
          }}
        />
      </Stepper>
    </label>
  );

  const frameControls = (framing: Framing, label: () => string) => (
    <>
      <input
        type="range"
        min={100}
        max={400}
        step={5}
        aria-label={() => `Zoom ${label()}`}
        value={() => framing.zoom}
        onInput={(event) => (framing.zoom = event.currentTarget.valueAsNumber)}
        onChange={changed}
      />
      <label class="zoom-field" title="Zoom, de ×1 (image entière) à ×4">
        <span>×</span>
        <Stepper by={0.05}>
          <input
            type="number"
            min={1}
            max={4}
            step="any"
            aria-label={() => `Zoom ${label()}`}
            value={() => framing.zoom / 100}
            onChange={(event) => {
              const input = event.currentTarget;
              const zoom = Math.round(input.valueAsNumber * 100);
              if (Number.isFinite(zoom))
                framing.zoom = Math.min(400, Math.max(100, zoom));
              input.value = String(framing.zoom / 100);
              changed();
            }}
          />
        </Stepper>
      </label>
      {positionField(framing, "x", label)}
      {positionField(framing, "y", label)}
    </>
  );

  const role = (camera: Camera, index: FunctionMaybe<number>) => {
    const last = () => $$(index) === camera.steps.length - 1;
    return {
      last,
      label: () => (last() ? "Fin" : `Étape ${$$(index) + 1}`),
      tone: () => (last() ? "to" : "step"),
    };
  };
  const cameraFrames = (camera: Camera, editable: boolean) => {
    const frame = (
      framing: Framing,
      label: () => string,
      tone: () => string,
    ) => (
      <span
        class={() => `frame ${tone()}`}
        style={frameStyle(framing)}
        onPointerDown={editable ? (event) => drag(event, framing) : undefined}
      >
        {editable && <span>{label}</span>}
      </span>
    );
    return (
      <>
        {frame(
          camera.from,
          () => "Début",
          () => "from",
        )}
        <For values={() => camera.steps}>
          {(step, index) => {
            const { label, tone } = role(camera, index);
            return frame(step, label, tone);
          }}
        </For>
      </>
    );
  };

  /**
   * Cadres posés sur l’image : Début, étapes, Fin ; zoom et durée de chaque
   * étape à côté. Une nouvelle étape s’ajoute après la dernière, qui devient
   * intermédiaire.
   */
  const cameraEditor = (
    shot: Extract<Shot, { kind: "image" }>,
    camera: Camera,
  ) => {
    function insertAfter(index: number, frame: Framing, seconds: number) {
      const previous = camera.steps[index];
      // Si Fin devient une étape, partager le temps restant avec la nouvelle Fin.
      if (previous?.seconds === 0) {
        const remaining = cameraForShot(camera, shot.seconds).steps[index]!
          .seconds;
        previous.seconds = clampSeconds(remaining / 2);
      }
      const { x, y, zoom } = frame;
      camera.steps.splice(index + 1, 0, { x, y, zoom, seconds });
      changed();
    }
    /**
     * Copie un cadre juste après lui : la caméra s’y arrête le temps de la
     * copie. Début (`index` -1) donne une première étape d’une seconde.
     */
    function duplicate(index: number) {
      const step = camera.steps[index];
      insertAfter(index, step ?? camera.from, step?.seconds ?? 1);
    }
    const duplicateButton = (index: () => number) => (
      <button
        class="icon-button camera-duplicate"
        type="button"
        title="Dupliquer ce cadre : la caméra s’y arrête"
        aria-label="Dupliquer ce cadre"
        disabled={() => camera.steps.length >= maxCameraSteps}
        onClick={() => duplicate(index())}
      >
        <LineIcon name="copy" />
      </button>
    );
    function addStep() {
      const last = camera.steps.at(-1)!;
      insertAfter(
        camera.steps.length - 1,
        {
          ...last,
          zoom: Math.min(400, last.zoom + 25),
        },
        0,
      );
    }
    return (
      <div class="camera">
        <div class="framer">
          <img src={() => url(shot.asset)} alt="" />
          {cameraFrames(camera, true)}
        </div>
        <div class="camera-controls">
          <div class="camera-step from">
            <span>Début</span>
            {frameControls(camera.from, () => "Début")}
            {duplicateButton(() => -1)}
          </div>
          <For values={() => camera.steps}>
            {(step, index) => {
              const { label, tone, last } = role(camera, index);
              return (
                <div class={() => `camera-step ${tone()}`}>
                  <span>{label}</span>
                  {frameControls(step, label)}
                  {() =>
                    seconds(
                      "",
                      last()
                        ? "Avec 0 s, la caméra rejoint ce cadre à la fin du plan."
                        : "Durée pour rejoindre ce cadre depuis le précédent",
                      () => step.seconds,
                      (value) =>
                        (step.seconds = value === 0 ? 0 : clampSeconds(value)),
                      { min: last() ? 0 : minShotSeconds, emptyAsZero: last() },
                    )
                  }
                  {duplicateButton(() => $$(index))}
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
            Glisse les cadres ou saisis X et Y de 0 à 100. À 50 sur les deux
            axes, le cadre est centré. À ×1, l’image entière reste visible.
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

  function seconds(
    ...[label, title, get, set, options]: Parameters<typeof secondsField>
  ) {
    return secondsField(
      label,
      title,
      get,
      (value) => {
        set(value);
        changed();
      },
      options,
    );
  }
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
      emptyAsZero: true,
      unit: 1000,
      disabled,
    });

  const shotSettings = (shot: Shot) => (
    <>
      <div class="shot-settings">
        <div class="shot-controls">
          {seconds(
            "Durée",
            "La durée ajuste le début de ce plan, ou la fin de la scène pour le dernier plan. Le premier commence à 0 s.",
            () => shot.seconds,
            (value) => resizeShot(scene.shots, indexOf(shot), value),
            { disabled: () => indexOf(shot) === 0 && scene.shots.length > 1 },
          )}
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
                          {
                            x: 50,
                            y: 50,
                            zoom: 150,
                            seconds: 0,
                          },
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
          <AddEffect shot={shot} changed={changed} />
        </div>
        <ShotEffects shot={shot} changed={changed} />
      </div>
      {shot.kind === "image" &&
        (() => {
          const camera = shot.camera;
          return camera && untrack(() => cameraEditor(shot, camera));
        })}
    </>
  );

  return (
    <section class="cinematic">
      <header class="editor-section-head">
        <h2>
          Plans <small>{() => scene.shots.length}</small>
        </h2>
        <div class="playback">
          {toggle(
            "Débuts relatifs",
            "Saisir le début depuis celui du plan précédent. Les autres plans gardent leur début.",
            () => scene.relativeTiming,
            (on) => (scene.relativeTiming = on),
          )}
          {toggle(
            "Lecture auto",
            "Les plans se suivent à l’horloge ; sinon, elle s’arrête à la fin de chaque plan jusqu’au clic du MJ",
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
          {(shot, index) => {
            const open = $(false);
            const toggleSettings = () => open(!open());
            const settingsLabel = () =>
              open() ? "Replier le plan" : "Modifier le plan";
            const canDuplicate = () => !!splitDurations(shot.seconds);
            return (
              <li class="shot" {...order.row(shot)}>
                {() =>
                  $$(index) > 0 && untrack(() => insertButton(shot, index))
                }
                <div class="shot-row">
                  {shot.kind === "image" ? (
                    <button
                      class="shot-image replace-image"
                      type="button"
                      title="Remplacer l’image"
                      aria-label={() =>
                        `Remplacer l’image du plan ${$$(index) + 1}`
                      }
                      onClick={() => chooseImage(shot)}
                    >
                      <img src={() => url(shot.asset)} alt="" loading="lazy" />
                      {() => shot.camera && cameraFrames(shot.camera, false)}
                    </button>
                  ) : (
                    <button
                      class="shot-image"
                      type="button"
                      aria-expanded={open}
                      aria-label={settingsLabel}
                      title={settingsLabel}
                      onClick={toggleSettings}
                    >
                      <video src={url(shot.asset)} preload="metadata" muted />
                    </button>
                  )}
                  <button
                    class="shot-summary"
                    type="button"
                    aria-expanded={open}
                    title={settingsLabel}
                    onClick={toggleSettings}
                  >
                    <span class="shot-info">
                      <span class="shot-name">{() => nameOf(shot.asset)}</span>
                      <span class="shot-meta">
                        {() =>
                          shot.kind === "video"
                            ? `Vidéo · ${shot.sound ? "sonore" : "muette"}`
                            : shot.camera
                              ? `Image · caméra ${duration(cameraSeconds(cameraForShot(shot.camera, shot.seconds)))} s`
                              : "Image fixe"
                        }
                        {() => {
                          const count = shot.effects?.length;
                          return count
                            ? ` · ${count} effet${count > 1 ? "s" : ""}`
                            : "";
                        }}
                      </span>
                    </span>
                    <LineIcon name="chevron" />
                  </button>
                  {startField(shot)}
                  <div class="shot-tools">
                    <button
                      class="icon-button"
                      aria-label="Lancer la scène depuis ce plan"
                      type="button"
                      title="Lancer la scène depuis ce plan"
                      onClick={() =>
                        onPreview(shotStarts(scene.shots)[indexOf(shot)]!)
                      }
                    >
                      <LineIcon name="play" />
                    </button>
                    <button
                      class="icon-button"
                      type="button"
                      disabled={() => !canDuplicate()}
                      title={() =>
                        canDuplicate()
                          ? "Dupliquer le plan"
                          : "Plan trop court pour créer deux plans de 0,01 s minimum"
                      }
                      aria-label="Dupliquer le plan"
                      onClick={() => duplicate(shot)}
                    >
                      <LineIcon name="copy" />
                    </button>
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
                {() => open() && untrack(() => shotSettings(shot))}
              </li>
            );
          }}
        </For>
      </ol>
      {insertButton()}
    </section>
  );
}
