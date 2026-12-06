import type { Scene } from "../../../../../packages/game/src/scenario";
import { mediaUrl, type Media } from "./MediaCatalog";
import { MediaDropTile } from "./MediaDropTile";

interface DetailsProps {
  scenarioId: string;
  scene: Scene;
  media: Media[];
  changed: () => void;
}

export function SceneDetails({
  scenarioId,
  scene,
  media,
  changed,
}: DetailsProps) {
  const setCover = (id?: string) => {
    scene.cover = id;
    changed();
  };

  return (
    <section
      class="scene-details"
      aria-label="Informations générales de la scène"
    >
      <MediaDropTile
        slot="cover"
        scenarioId={scenarioId}
        media={media}
        preview={() => scene.cover && mediaUrl(scenarioId, scene.cover)}
        current={() => scene.cover}
        onAdd={(item) => setCover(item.id)}
        onRemove={() => setCover()}
      />
      <div class="scene-fields">
        <label class="scene-title-field">
          Titre
          <input
            value={scene.title}
            maxLength={120}
            onInput={(event) => {
              scene.title = event.currentTarget.value;
              changed();
            }}
          />
        </label>
        <label class="scene-notes-field">
          Notes du MJ
          <textarea
            rows={4}
            value={scene.notes}
            placeholder="Ambiance, personnages présents, tests possibles, suites…"
            onInput={(event) => {
              scene.notes = event.currentTarget.value;
              changed();
            }}
          />
        </label>
      </div>
      <p class="hint">
        Clique sur la couverture pour choisir une image, ou pour la retirer ; tu
        peux aussi y glisser un fichier ou une image du scénario.
      </p>
    </section>
  );
}
