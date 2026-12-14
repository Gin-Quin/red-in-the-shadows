import { $, For, store, untrack } from "@gin-quin/voby";
import {
  type MapLevel,
  type Scene,
} from "../../../../../packages/game/src/scenario";
import { confirmAction } from "../../components/confirm";
import { LineIcon } from "../../components/LineIcon";
import { loadCatalog } from "../../lib/catalogs";
import { MapMaker, type MapHost } from "../map-maker/MapMaker";
import { mediaUrl, type Media, type OpenMediaPicker } from "./MediaCatalog";
import { newLevel } from "./combat-map";

type Combat = Extract<Scene, { kind: "combat" }>;

/** Créatures du bestiaire proposées au placement, par nom. */
const creatures = $<{ value: string; label: string; revision: number }[]>([]);
void loadCatalog("bestiary").then((catalog) =>
  creatures(
    Object.values(catalog.definitions)
      .map(({ id, name, revision, tier }) => ({
        value: id,
        label: tier ? `${name} (tier ${tier})` : name,
        revision,
      }))
      .sort((a, b) => a.label.localeCompare(b.label, "fr")),
  ),
);

/** Niveaux d’une scène de combat, chacun édité par le créateur de cartes. */
export function CombatEditor({
  scenarioId,
  scene,
  media,
  openPicker,
  changed,
}: {
  scenarioId: string;
  scene: Combat;
  media: Media[];
  openPicker: OpenMediaPicker;
  changed: () => void;
}) {
  const selected = $(scene.levels[0]?.id);
  const indexOf = (level: MapLevel) =>
    scene.levels.findIndex(({ id }) => id === level.id);

  function add() {
    const level = newLevel(`Niveau ${scene.levels.length + 1}`);
    scene.levels.push(level);
    selected(level.id);
    changed();
  }
  function duplicate(level: MapLevel) {
    const copy = {
      ...structuredClone(store.unwrap(level)),
      id: crypto.randomUUID(),
      name: `${level.name} (copie)`,
    };
    // Les créatures sont dupliquées ; les départs des joueurs restent uniques.
    copy.tokens = copy.tokens
      .filter((token) => token.kind === "creature")
      .map((token) => ({ ...token, id: crypto.randomUUID() }));
    scene.levels.splice(indexOf(level) + 1, 0, copy);
    selected(copy.id);
    changed();
  }
  async function remove(level: MapLevel) {
    if (
      !(await confirmAction(
        `Supprimer le niveau « ${level.name || "Sans nom"} » ? Son rendu et ses sprites restent dans les médias du scénario.`,
        "Supprimer",
      ))
    )
      return;
    const index = indexOf(level);
    scene.levels.splice(index, 1);
    selected(scene.levels[Math.min(index, scene.levels.length - 1)]?.id);
    changed();
  }

  return (
    <div class="combat">
      <h2>Niveaux du combat</h2>
      <p class="hint">
        Un niveau par étage ou partie de la carte. Un personnage ne voit que le
        niveau où il se trouve ; toi, tu les vois tous.
      </p>
      <div class="level-tabs" role="tablist" aria-label="Niveaux">
        <For values={() => scene.levels}>
          {(level) => (
            <button
              type="button"
              role="tab"
              aria-selected={() => selected() === level.id}
              onClick={() => selected(level.id)}
            >
              {() => level.name || "Sans nom"}
            </button>
          )}
        </For>
        <button class="button ghost" type="button" onClick={add}>
          + Niveau
        </button>
      </div>
      {() => {
        const id = selected();
        return untrack(() => {
          const level = scene.levels.find((level) => level.id === id);
          return (
            level && (
              <LevelEditor
                scenarioId={scenarioId}
                level={level}
                firstStart={() =>
                  scene.levels
                    .slice(0, indexOf(level))
                    .reduce(
                      (n, { tokens }) =>
                        n +
                        tokens.filter(({ kind }) => kind === "start").length,
                      0,
                    )
                }
                media={media}
                openPicker={openPicker}
                changed={changed}
                onDuplicate={() => duplicate(level)}
                onRemove={() => remove(level)}
              />
            )
          );
        });
      }}
    </div>
  );
}

function LevelEditor({
  scenarioId,
  level,
  firstStart,
  media,
  openPicker,
  changed,
  onDuplicate,
  onRemove,
}: {
  scenarioId: string;
  level: MapLevel;
  /** Départs des niveaux précédents : numérote ceux de ce niveau. */
  firstStart: () => number;
  media: Media[];
  openPicker: OpenMediaPicker;
  changed: () => void;
  onDuplicate: () => void;
  onRemove: () => void;
}) {
  // Références et rendu rejoignent les médias du scénario.
  const host: MapHost = {
    imageUrl: (asset) => mediaUrl(scenarioId, asset),
    pickReference: (label, choose) =>
      openPicker({
        slot: "reference",
        label,
        choose: (item) => choose(item.id),
      }),
    async render({ name, schema, prompt, references }) {
      const form = new FormData();
      if (schema) {
        form.set("image", schema.image, "schema.png");
        form.set("labels", schema.labels, "labels.png");
      } else form.set("kind", "sprite");
      // Dans l’ordre des images que cite le prompt.
      for (const asset of references) form.append("reference", asset);
      form.set("prompt", prompt);
      form.set("name", name);
      const response = await fetch(`/api/scenarios/${scenarioId}/render`, {
        method: "POST",
        body: form,
      });
      const body = (await response.json().catch(() => ({}))) as Media & {
        error?: string;
      };
      if (!response.ok) throw new Error(body.error ?? "rendu impossible");
      media.push(body);
      return body.id;
    },
    changed,
  };

  return (
    <section class="level" aria-label="Niveau choisi">
      <div class="level-head">
        <label class="level-name">
          Nom
          <input
            value={level.name}
            maxLength={60}
            onInput={(event) => {
              level.name = event.currentTarget.value;
              changed();
            }}
          />
        </label>
        <button class="button ghost" type="button" onClick={onDuplicate}>
          <LineIcon name="copy" />
          Dupliquer
        </button>
        <button class="button ghost" type="button" onClick={onRemove}>
          <LineIcon name="trash" />
          Supprimer
        </button>
      </div>
      <MapMaker
        level={level}
        host={host}
        placement={{ firstStart, creatures }}
      />
    </section>
  );
}
