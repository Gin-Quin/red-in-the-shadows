import { For, If } from "@gin-quin/voby";
import type { Scene } from "../../../../../packages/game/src/scenario";
import { confirmAction } from "../../components/confirm";
import { mediaUrl, type Media } from "./MediaCatalog";
import { MediaDropTile } from "./MediaDropTile";
import { MusicPlayer } from "./MusicPlayer";

/** Musiques de fond de la scène, jouées à la suite et en boucle. */
export function MusicPlaylist({
  scenarioId,
  scene,
  media,
  changed,
}: {
  scenarioId: string;
  scene: Scene;
  media: Media[];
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
  function move(track: string, offset: number) {
    const from = scene.playlist.indexOf(track);
    const to = from + offset;
    if (to < 0 || to >= scene.playlist.length) return;
    scene.playlist.splice(to, 0, ...scene.playlist.splice(from, 1));
    changed();
  }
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
    <section class="playlist">
      <h2>Musiques de fond</h2>
      <If when={() => scene.playlist.length > 0}>
        <p class="hint">
          Jouées à la suite et en boucle pendant toute la scène ; une vidéo
          sonore les coupe.
        </p>
      </If>
      <ol class="tracks">
        <For values={() => scene.playlist}>
          {(track) => (
            <li class="track">
              <span class="track-name" title={() => nameOf(track)}>
                {() => nameOf(track)}
              </span>
              <MusicPlayer tracks={[mediaUrl(scenarioId, track)]} />
              <div class="shot-tools">
                <button
                  class="icon-button"
                  type="button"
                  title="Monter"
                  aria-label="Monter"
                  disabled={() => scene.playlist[0] === track}
                  onClick={() => move(track, -1)}
                >
                  ↑
                </button>
                <button
                  class="icon-button"
                  type="button"
                  title="Descendre"
                  aria-label="Descendre"
                  disabled={() => scene.playlist.at(-1) === track}
                  onClick={() => move(track, 1)}
                >
                  ↓
                </button>
                <button
                  class="icon-button danger"
                  type="button"
                  title="Retirer de la playlist"
                  aria-label="Retirer de la playlist"
                  onClick={() => remove(track)}
                >
                  ✕
                </button>
              </div>
            </li>
          )}
        </For>
      </ol>
      <MediaDropTile
        slot="music"
        scenarioId={scenarioId}
        media={media}
        onAdd={add}
      />
    </section>
  );
}
