import type { Scene } from "../../../../../packages/game/src/scenario";
import { mediaUrl, type Media, type OpenMediaPicker } from "./MediaCatalog";
import { MediaDropTile } from "./MediaDropTile";
import { CaptionField } from "./CaptionField";

interface DetailsProps {
  scenarioId: string;
  scene: Scene;
  media: Media[];
  openPicker: OpenMediaPicker;
  changed: () => void;
}

export function SceneDetails({
  scenarioId,
  scene,
  media,
  openPicker,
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
        openPicker={openPicker}
        media={media}
        preview={() => scene.cover && mediaUrl(scenarioId, scene.cover)}
        current={() => scene.cover}
        onAdd={(item) => setCover(item.id)}
        onRemove={() => setCover()}
      />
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
      {scene.kind === "free" && (
        <CaptionField target={scene} changed={changed} />
      )}
    </section>
  );
}
