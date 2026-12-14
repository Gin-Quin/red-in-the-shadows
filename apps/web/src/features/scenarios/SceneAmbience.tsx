import { $, useCleanup } from "@gin-quin/voby";
import type { Scene } from "../../../../../packages/game/src/scenario";
import rain from "../../assets/audio/ambience/sfx_rain.mp3" with { type: "file" };
import snow from "../../assets/audio/ambience/sfx_snow.mp3" with { type: "file" };
import wind from "../../assets/audio/ambience/sfx_wind.mp3" with { type: "file" };
import { LineIcon } from "../../components/LineIcon";
import {
  mediaUrl,
  uploadMedia,
  type Media,
  type OpenMediaPicker,
} from "./MediaCatalog";
import { fileIssue, slotFolders } from "./media-drop";
import { MusicPlayer } from "./MusicPlayer";

const presets = [
  { label: "Pluie", url: rain },
  { label: "Neige", url: snow },
  { label: "Vent", url: wind },
];
type Preset = (typeof presets)[number];

export function SceneAmbience({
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
  let revision = 0;
  useCleanup(() => {
    revision++;
  });
  const status = $("");
  function attach(id?: string) {
    if (scene.ambience === id) return;
    if (id) scene.ambience = id;
    else delete scene.ambience;
    changed();
  }
  async function importSound(file: File, operation: number) {
    const issue = fileIssue("ambience", [file]);
    if (issue) {
      status(issue);
      return;
    }
    status("Importation en cours…");
    const item = await uploadMedia(
      scenarioId,
      media,
      file,
      slotFolders.ambience,
      true,
    );
    if (operation !== revision) return;
    if (item) attach(item.id);
    status(item ? "" : "L’importation a échoué.");
  }
  // ponytail: un préréglage se reconnaît au nom du média qu’il a importé.
  const presetMedia = (preset: Preset) =>
    media.find(({ name }) => name === `${preset.label}.mp3`);
  const isActive = (preset: Preset) =>
    !!scene.ambience && presetMedia(preset)?.id === scene.ambience;
  /** Active le préréglage, importé une seule fois ; le réappuyer l’enlève. */
  async function toggle(preset: Preset) {
    const operation = ++revision;
    status("");
    if (isActive(preset)) return attach(undefined);
    const existing = presetMedia(preset);
    if (existing) return attach(existing.id);
    status("Importation en cours…");
    try {
      const response = await fetch(preset.url);
      if (!response.ok) throw Error();
      const blob = await response.blob();
      if (operation === revision)
        await importSound(
          new File([blob], `${preset.label}.mp3`, {
            type: "audio/mpeg",
          }),
          operation,
        );
    } catch {
      if (operation === revision) status("Cette ambiance est indisponible.");
    }
  }
  return (
    <section class="playlist scene-ambience">
      <h2>Ambiance sonore</h2>
      <button
        class="button ghost ambience-picker"
        type="button"
        onClick={() =>
          openPicker({
            slot: "ambience",
            label: "Ambiance sonore",
            choose: (item) => {
              revision++;
              status("");
              attach(item.id);
            },
          })
        }
      >
        {() =>
          media.find((item) => item.id === scene.ambience)?.name ??
          "Choisir un son"
        }
      </button>
      <div
        class="ambience-presets"
        role="group"
        aria-label="Ambiances prédéfinies"
      >
        {presets.map((preset) => (
          <button
            class="button ghost"
            type="button"
            aria-pressed={() => isActive(preset)}
            onClick={() => toggle(preset)}
          >
            {preset.label}
          </button>
        ))}
      </div>
      {() =>
        scene.ambience && (
          <button
            class="icon-button danger"
            type="button"
            title="Retirer l’ambiance"
            aria-label="Retirer l’ambiance"
            onClick={() => {
              revision++;
              status("");
              attach(undefined);
            }}
          >
            <LineIcon name="cross" />
          </button>
        )
      }
      <span role="status">{status}</span>
      {() =>
        scene.ambience && (
          <MusicPlayer
            ambience
            tracks={[mediaUrl(scenarioId, scene.ambience)]}
          />
        )
      }
    </section>
  );
}
