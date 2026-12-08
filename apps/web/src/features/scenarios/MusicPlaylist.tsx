import { For } from "@gin-quin/voby";
import { LineIcon } from "../../components/LineIcon";
import type { Scene } from "../../../../../packages/game/src/scenario";
import { confirmAction } from "../../components/confirm";
import { mediaUrl, type Media, type OpenMediaPicker } from "./MediaCatalog";
import { MediaDropTile } from "./MediaDropTile";
import { MusicPlayer } from "./MusicPlayer";
import { reorderable } from "./reorder";
import { Toggle } from "./Toggle";

/** Musiques de fond de la scène, jouées à la suite. */
export function MusicPlaylist({
  scenarioId,
  scene,
  media,
  openPicker,
  changed,
}: {
  scenarioId: string;
  scene: Scene;
  media: Media[];
  openPicker: OpenMediaPicker;
  changed: () => void;
}) {
  const nameOf = (asset: string) =>
    media.find(({ id }) => id === asset)?.name ?? "Média supprimé";

  function add({ id }: Media) {
    // ponytail: une piste n’apparaît qu’une fois ; un doublon déposé est ignoré.
    if (scene.playlist.includes(id)) return;
    scene.playlist.push(id);
    changed();
  }
  const order = reorderable(() => scene.playlist, changed);
  async function remove(track: string) {
    if (
      !(await confirmAction(
        `Retirer « ${nameOf(track)} » de la playlist ? Le média reste dans les médias du scénario.`,
        "Retirer",
      ))
    )
      return;
    scene.playlist.splice(scene.playlist.indexOf(track), 1);
    changed();
  }

  return (
    <section class="panel playlist">
      <header class="editor-section-head">
        <h2>
          Musiques de fond <small>{() => scene.playlist.length}</small>
        </h2>
        <div class="playback">
          <Toggle
            label="Lecture auto"
            title="La playlist démarre d’elle-même au lancement de la scène"
            checked={() => scene.musicAutoplay}
            set={(on) => {
              scene.musicAutoplay = on;
              changed();
            }}
          />
          <Toggle
            label="Boucle"
            title="Après la dernière piste, la playlist reprend à la première"
            checked={() => scene.musicLoop}
            set={(on) => {
              scene.musicLoop = on;
              changed();
            }}
          />
        </div>
      </header>
      <ol class="tracks" {...order.list}>
        <For values={() => scene.playlist}>
          {(track) => (
            <li class="track" {...order.row(track)}>
              <span class="track-name" title={() => nameOf(track)}>
                {() => nameOf(track)}
              </span>
              <MusicPlayer tracks={[mediaUrl(scenarioId, track)]} />
              <div class="shot-tools">
                <button
                  class="icon-button danger"
                  type="button"
                  title="Retirer de la playlist"
                  aria-label="Retirer de la playlist"
                  onClick={() => remove(track)}
                >
                  <LineIcon name="cross" />
                </button>
                {order.handle(track, "la musique")}
              </div>
            </li>
          )}
        </For>
      </ol>
      <MediaDropTile
        slot="music"
        scenarioId={scenarioId}
        openPicker={openPicker}
        media={media}
        onAdd={add}
      />
    </section>
  );
}
