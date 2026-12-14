import { For } from "@gin-quin/voby";
import { LineIcon } from "../../components/LineIcon";
import { Select } from "../../components/Select";
import {
  effectBounds,
  fitEffect,
  minShotSeconds,
  remainingSeconds,
  maxShotEffects,
  shotEffectKinds,
  type EffectParam,
  type Shot,
  type ShotEffect,
  type ShotEffectKind,
} from "../../../../../packages/game/src/scenario";
import { Stepper } from "../../components/Stepper";
import { reorderable } from "./reorder";
import { readShotTime } from "./shot-effects";

type Without<T> = T extends unknown ? Omit<T, "id" | "at" | "duration"> : never;

/** Nom, explication et réglages par défaut de chaque effet. */
const effectInfo: Record<
  ShotEffectKind,
  { label: string; title: string; defaults: Without<ShotEffect> }
> = {
  shake: {
    label: "Caméra à l’épaule",
    title: "Tremblement continu de l’image, comme une caméra tenue à la main",
    defaults: { kind: "shake", intensity: 50, frequency: 1 },
  },
  tv: {
    label: "Parasites télé",
    title:
      "Lignes de balayage, neige et scintillement ; par moments, déchirures, décalage RVB, défilement et barres de changement de chaîne",
    defaults: { kind: "tv", intensity: 50, frequency: 1 },
  },
  steps: {
    label: "Saccades",
    title:
      "La caméra (ou la vidéo) n’avance que par sauts : mouvement haché, sans fluidité",
    defaults: { kind: "steps", rate: 12 },
  },
  punch: {
    label: "Coup de zoom",
    title: "Bref zoom avant qui retombe aussitôt, sur un temps fort",
    defaults: { kind: "punch", every: 0, strength: 7 },
  },
  flash: {
    label: "Flash",
    title: "L’écran s’illumine de la couleur choisie, puis revient",
    defaults: { kind: "flash", color: "#ffffff" },
  },
  flare: {
    label: "Éclat lumineux",
    title: "Halo coloré au centre de l’écran, avec un trait horizontal",
    defaults: { kind: "flare", color: "#ff2a2a" },
  },
  quake: {
    label: "Secousse",
    title: "Forte secousse de l’image, qui s’amortit jusqu’à sa fin",
    defaults: { kind: "quake", intensity: 50 },
  },
  zap: {
    label: "Changement de chaîne",
    title:
      "Un instant de neige sans image, puis l’image redescend en se recalant",
    defaults: { kind: "zap" },
  },
  signalLoss: {
    label: "Perte de signal",
    title:
      "L’image se décolore, se déchire et se brouille jusqu’au noir, où elle reste",
    defaults: { kind: "signalLoss" },
  },
  tvOff: {
    label: "Extinction télé",
    title:
      "L’image s’écrase en une ligne, puis en un point, comme une vieille télé qu’on éteint ; puis le noir",
    defaults: { kind: "tvOff" },
  },
};

/** Libellé, unité, explication de chaque réglage ; `percent` : entier. */
const paramInfo: Record<
  EffectParam,
  { label: string; unit: string; title: string; percent?: boolean }
> = {
  intensity: {
    label: "Intensité",
    unit: "%",
    title: "Intensité",
    percent: true,
  },
  strength: {
    label: "Force",
    unit: "%",
    title: "Zoom ajouté au coup",
    percent: true,
  },
  frequency: { label: "Fréquence", unit: "Hz", title: "Fois par seconde" },
  rate: { label: "Sauts", unit: "/s", title: "Sauts par seconde" },
  at: { label: "Départ", unit: "s", title: "Secondes depuis le début du plan" },
  every: {
    label: "Toutes les",
    unit: "s",
    title: "Répétition, en secondes ; 0 : une seule fois",
  },
  duration: {
    label: "Durée",
    unit: "s",
    title: "Avec 0 s, l’effet dure jusqu’à la fin du plan.",
  },
};
const frequencyTitle: Partial<Record<ShotEffectKind, string>> = {
  shake: "Vitesse du tremblement, en oscillations par seconde",
  tv: "Parasites par seconde, en moyenne",
};

/** Petit menu « + Effet » d’un plan, jusqu’au maximum d’effets. */
export function AddEffect({
  shot,
  changed,
}: {
  shot: Shot;
  changed: () => void;
}) {
  function add(kind: string) {
    const { defaults } = effectInfo[kind as ShotEffectKind];
    const effect: ShotEffect = { id: crypto.randomUUID(), at: 0, ...defaults };
    (shot.effects ??= []).push(effect);
    changed();
  }
  return () =>
    (shot.effects?.length ?? 0) < maxShotEffects && (
      <div class="effect-add">
        <Select
          label="Ajouter un effet"
          placeholder="+ Effet"
          options={() =>
            shotEffectKinds
              .filter(
                (kind) =>
                  kind !== "steps" || shot.kind === "video" || shot.camera,
              )
              .map((kind) => ({ value: kind, label: effectInfo[kind].label }))
          }
          value={() => undefined}
          onSelect={add}
        />
      </div>
    );
}

/**
 * Effets visuels d’un plan, empilés : chacun avec ses réglages, dans l’ordre
 * de dessin. Sans effet, le plan n’en garde pas la liste.
 */
export function ShotEffects({
  shot,
  changed,
}: {
  shot: Shot;
  changed: () => void;
}) {
  const effects = () => shot.effects ?? [];
  const order = reorderable(effects, changed);
  function remove(effect: ShotEffect) {
    const list = effects();
    list.splice(
      list.findIndex(({ id }) => id === effect.id),
      1,
    );
    if (!list.length) shot.effects = undefined;
    changed();
  }

  /** Réglage numérique : décimales au millième, entier pour un pourcentage. */
  const field = (effect: ShotEffect, param: EffectParam) => {
    const record = effect as Partial<Record<EffectParam, number>>;
    const value = () => record[param] ?? 0;
    const info = paramInfo[param];
    const [min, upper] = effectBounds[param];
    const allowsZero = param === "duration" || min === 0;
    const max = () => {
      if (param === "at") return remainingSeconds(shot.seconds, minShotSeconds);
      if (param === "duration")
        return remainingSeconds(shot.seconds, effect.at);
      return upper;
    };
    return (
      <label
        class="duration"
        title={
          (param === "frequency" && frequencyTitle[effect.kind]) || info.title
        }
      >
        <span>{info.label}</span>
        <Stepper by={info.percent ? undefined : 0.1}>
          <input
            type="number"
            min={allowsZero ? 0 : min}
            max={max}
            step={info.percent ? 1 : "any"}
            value={value}
            onChange={(event) => {
              const input = event.currentTarget;
              const typed = readShotTime(input, allowsZero);
              if (Number.isFinite(typed)) {
                const rounded = info.percent
                  ? Math.round(typed)
                  : Math.round(typed * 1000) / 1000;
                // Le scénario conserve une durée absente pour suivre la fin du plan.
                if (param === "duration" && rounded <= 0)
                  effect.duration = undefined;
                else record[param] = Math.min(max(), Math.max(min, rounded));
                if (param === "at") fitEffect(effect, shot.seconds);
              }
              input.value = String(value());
              changed();
            }}
          />
        </Stepper>
        <span>{info.unit}</span>
      </label>
    );
  };

  return (
    <ol class="effects" {...order.list}>
      <For values={effects}>
        {(effect) => (
          <li class="effect" {...order.row(effect)}>
            <span class="effect-name" title={effectInfo[effect.kind].title}>
              {effectInfo[effect.kind].label}
            </span>
            <div class="effect-params">
              {field(effect, "at")}
              {field(effect, "duration")}
              {Object.keys(effect).map((key) => {
                if (
                  key === "id" ||
                  key === "kind" ||
                  key === "at" ||
                  key === "duration"
                )
                  return;
                if (key !== "color") return field(effect, key as EffectParam);
                const colored = effect as { color: string };
                return (
                  <label class="duration" title="Couleur de l’effet">
                    <span>Couleur</span>
                    <input
                      type="color"
                      value={() => colored.color}
                      onChange={(event) => {
                        colored.color = event.currentTarget.value;
                        changed();
                      }}
                    />
                  </label>
                );
              })}
            </div>
            <button
              class="icon-button danger"
              type="button"
              title="Retirer l’effet"
              aria-label="Retirer l’effet"
              onClick={() => remove(effect)}
            >
              <LineIcon name="cross" />
            </button>
            {order.handle(effect, "l’effet")}
          </li>
        )}
      </For>
    </ol>
  );
}
