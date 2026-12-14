import { For } from "@gin-quin/voby";
import { LineIcon } from "../../components/LineIcon";
import {
  maxCaption,
  maxCinematicSeconds,
  maxSpeaker,
  maxSubtitles,
  type Subtitle,
} from "../../../../../packages/game/src/scenario";
import {
  clampSeconds,
  secondsField,
  toMs,
  type Cinematic,
} from "./CinematicEditor";
import { Toggle } from "./Toggle";

/** Temps d’un nouveau sous-titre, en secondes. */
const subtitleSeconds = 3;

/**
 * Sous-titres d’une cinématique, sur son horloge et indépendants des plans,
 * rangés par début. Un nouveau suit le dernier, avec la même personne.
 */
export function CinematicSubtitles({
  scene,
  changed,
  onPreview,
}: {
  scene: Cinematic;
  changed: () => void;
  /** Ouvre l’aperçu de la scène à cet instant de son horloge. */
  onPreview: (at: number) => void;
}) {
  const speakers = `speakers-${scene.id}`;
  function add() {
    const last = scene.subtitles.at(-1);
    scene.subtitles.push({
      id: crypto.randomUUID(),
      start: last ? toMs(last.start + last.seconds) : 0,
      seconds: subtitleSeconds,
      ...(last?.speaker && { speaker: last.speaker }),
      text: "",
      players: last?.players ?? true,
    });
    changed();
  }
  function remove(subtitle: Subtitle) {
    scene.subtitles.splice(
      scene.subtitles.findIndex(({ id }) => id === subtitle.id),
      1,
    );
    changed();
  }

  return (
    <section class="subtitles">
      <header class="editor-section-head">
        <h2>
          Sous-titres <small>{() => scene.subtitles.length}</small>
        </h2>
      </header>
      <ol class="subtitle-list">
        <For values={() => scene.subtitles}>
          {(subtitle) => (
            <li class="subtitle-row">
              <button
                class="icon-button"
                type="button"
                title="Lancer la scène depuis ce sous-titre"
                aria-label="Lancer la scène depuis ce sous-titre"
                onClick={() => onPreview(subtitle.start)}
              >
                ▶
              </button>
              {secondsField(
                "Début",
                "Apparition, sur l’horloge de la cinématique",
                () => subtitle.start,
                (value) => {
                  subtitle.start = toMs(value);
                  scene.subtitles.sort((a, b) => a.start - b.start);
                  changed();
                },
                { min: 0, max: maxCinematicSeconds },
              )}
              {secondsField(
                "Durée",
                "Temps d’affichage",
                () => subtitle.seconds,
                (value) => {
                  subtitle.seconds = clampSeconds(value);
                  changed();
                },
              )}
              <input
                class="subtitle-speaker"
                maxLength={maxSpeaker}
                list={speakers}
                aria-label="Personne qui parle"
                placeholder="Qui parle ?"
                value={subtitle.speaker ?? ""}
                onInput={(event) => {
                  const name = event.currentTarget.value.trim();
                  if (name) subtitle.speaker = name;
                  else delete subtitle.speaker;
                  changed();
                }}
              />
              <textarea
                rows={1}
                maxLength={maxCaption}
                aria-label="Texte du sous-titre"
                placeholder="Texte"
                value={subtitle.text}
                onInput={(event) => {
                  subtitle.text = event.currentTarget.value;
                  changed();
                }}
              />
              <Toggle
                label="Joueurs"
                title="Montré aussi aux joueurs ; sinon, au MJ seul"
                checked={() => subtitle.players}
                set={(on) => {
                  subtitle.players = on;
                  changed();
                }}
              />
              <button
                class="icon-button danger"
                type="button"
                title="Retirer le sous-titre"
                aria-label="Retirer le sous-titre"
                onClick={() => remove(subtitle)}
              >
                <LineIcon name="cross" />
              </button>
            </li>
          )}
        </For>
      </ol>
      <datalist id={speakers}>
        <For
          values={() => [
            ...new Set(scene.subtitles.flatMap(({ speaker }) => speaker ?? [])),
          ]}
        >
          {(name) => <option value={name} />}
        </For>
      </datalist>
      <button
        class="button ghost subtitle-add"
        type="button"
        disabled={() => scene.subtitles.length >= maxSubtitles}
        onClick={add}
      >
        + Sous-titre
      </button>
    </section>
  );
}
