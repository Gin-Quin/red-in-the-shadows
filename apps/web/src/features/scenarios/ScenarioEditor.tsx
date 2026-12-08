import {
  $,
  For,
  If,
  store,
  untrack,
  useCleanup,
  useEventListener,
} from "@gin-quin/voby";
import {
  decodeScenario,
  encodeScenario,
  sceneKinds,
  type Scenario,
  type Scene,
  type SceneKind,
} from "../../../../../packages/game/src/scenario";
import { navigate } from "../../lib/router";
import { CinematicEditor } from "./CinematicEditor";
import { CombatEditor } from "./CombatEditor";
import { reorderable } from "./reorder";
import { newLevel } from "./combat-map";
import { LineIcon } from "../../components/LineIcon";
import { SceneDetails } from "./SceneDetails";
import { SceneAmbience } from "./SceneAmbience";
import { MusicPlaylist } from "./MusicPlaylist";
import { confirmAction } from "../../components/confirm";
import { ScenePreview } from "./ScenePreview";
import { MediaDropTile } from "./MediaDropTile";
import {
  MediaCatalog,
  mediaUrl,
  type Media,
  type MediaPicker,
} from "./MediaCatalog";
import "./scenario-editor.css";

/** `pending` : contenu propre au type, pas encore éditable. */
const KINDS: Record<
  SceneKind,
  { label: string; hint: string; pending?: string }
> = {
  free: {
    label: "Scène libre",
    hint: "Le MJ raconte ; les joueurs agissent et font des tests.",
  },
  combat: {
    label: "Combat",
    hint: "Carte tactique en cases, sur un ou plusieurs niveaux (des étages par exemple).",
  },
  cinematic: {
    label: "Cinématique",
    hint: "Images et vidéos que le MJ montre une à une aux joueurs, sur une musique de fond.",
  },
  map: {
    label: "Carte",
    hint: "Grande image d’un lieu, une ville par exemple, avec des points d’intérêt où les personnages peuvent se rendre.",
    pending:
      "L’image du lieu et ses points d’intérêt s’éditeront ici ; l’import des images (R2) reste à développer.",
  },
};

type Status = "saved" | "saving" | "error";
const STATUS: Record<Status, string> = {
  saved: "Enregistré",
  saving: "Enregistrement…",
  error: "Échec de l’enregistrement",
};

/** Page d’édition d’un scénario : liste ordonnée des scènes et scène choisie. */
export function ScenarioEditor({ id }: { id: string }) {
  const loaded = $<{ scenario: Scenario; media: Media[] } | null>();
  const get = async (path: string) => {
    const response = await fetch(`/api/scenarios/${id}${path}`);
    if (!response.ok) throw new Error(String(response.status));
    return response;
  };
  Promise.all([get(""), get("/assets")])
    .then(async ([content, catalog]) => {
      const bytes = new Uint8Array(await content.arrayBuffer());
      loaded({
        scenario: store(decodeScenario(bytes)),
        media: store((await catalog.json()) as Media[]),
      });
    })
    .catch(() => loaded(null));
  return (
    <main class="scenario-editor">
      {() => {
        const data = loaded();
        if (data === undefined)
          return <p class="loading">Chargement du scénario…</p>;
        if (data === null)
          return (
            <p class="loading">
              Scénario introuvable.{" "}
              <a href="/scenarios">Retour à mes scénarios</a>
            </p>
          );
        return <Editor id={id} {...data} />;
      }}
    </main>
  );
}

function Editor({
  id,
  scenario,
  media,
}: {
  id: string;
  scenario: Scenario;
  media: Media[];
}) {
  const selected = $(scenario.scenes[0]?.id);
  const status = $<Status>("saved");

  const library = $<{ picker?: MediaPicker }>();
  let opener: HTMLElement | null = null;
  function openLibrary(picker?: MediaPicker) {
    opener =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    library({ picker });
  }
  function closeLibrary() {
    library(undefined);
    opener?.focus({ preventScroll: true });
  }
  function selectScene(sceneId: string | undefined) {
    if (sceneId !== selected() && library()?.picker) library(undefined);
    selected(sceneId);
  }
  // Sauvegarde automatique du scénario entier, en Codec, peu après la
  // dernière modification. Les envois partent dans l’ordre.
  // ponytail: le dernier envoi gagne ; vérifier `updatedAt` si plusieurs
  // onglets éditent le même scénario.
  let timer: ReturnType<typeof setTimeout> | undefined;
  let edits = 0;
  let saving = Promise.resolve();
  function changed() {
    edits++;
    status("saving");
    clearTimeout(timer);
    timer = setTimeout(save, 600);
  }
  function save() {
    clearTimeout(timer);
    timer = undefined;
    const sent = edits;
    const body = encodeScenario(store.unwrap(scenario));
    let ok = false;
    saving = saving.then(async () => {
      ok = await fetch(`/api/scenarios/${id}`, {
        method: "PUT",
        body,
      }).then(
        (response) => response.ok,
        () => false,
      );
      if (!ok) status("error");
      else if (sent === edits) status("saved");
    });
    return saving.then(() => ok);
  }
  useCleanup(() => timer && save());
  useEventListener(window, "beforeunload", (event: BeforeUnloadEvent) => {
    if (status() !== "saved") event.preventDefault();
  });

  function add(kind: SceneKind) {
    const base = {
      id: crypto.randomUUID(),
      title: KINDS[kind].label,
      notes: "",
      playlist: [],
      musicAutoplay: true,
      musicLoop: true,
    };
    const scene: Scene =
      kind === "cinematic"
        ? { ...base, kind, shots: [], autoplay: false, loop: false }
        : kind === "combat"
          ? { ...base, kind, levels: [newLevel("Niveau 1")] }
          : { ...base, kind };
    scenario.scenes.push(scene);
    selectScene(scene.id);
    changed();
  }
  const indexOf = (scene: Scene) =>
    scenario.scenes.findIndex(({ id }) => id === scene.id);
  const order = reorderable(() => scenario.scenes, changed);
  async function remove(scene: Scene) {
    if (
      !(await confirmAction(
        `Supprimer la scène « ${scene.title || "Sans titre"} » ?`,
        "Supprimer",
      ))
    )
      return;
    const index = indexOf(scene);
    scenario.scenes.splice(index, 1);
    selectScene(
      scenario.scenes[Math.min(index, scenario.scenes.length - 1)]?.id,
    );
    changed();
  }
  async function removeScenario() {
    if (
      !(await confirmAction(
        `Supprimer définitivement le scénario « ${scenario.title} » et toutes ses scènes ?`,
        "Supprimer",
      ))
    )
      return;
    clearTimeout(timer);
    timer = undefined;
    const response = await fetch(`/api/scenarios/${id}`, {
      method: "DELETE",
    }).catch(() => undefined);
    if (response?.ok) navigate("/scenarios");
    else alert("Suppression impossible. Réessaie dans un instant.");
  }

  // Champs non contrôlés : seule cette page modifie le scénario.
  const sceneForm = (scene: Scene) => {
    // Ouvert : plan ou niveau montré au départ, s’il y en a un.
    const preview = $<{ start?: string }>();
    return (
      <>
        <div class="panel scene-main">
          <header class="scene-form-head">
            <div class="scene-heading">
              <span class={`scene-kind kind-${scene.kind}`}>
                {KINDS[scene.kind].label}
              </span>
              <input
                class="scene-name-input"
                aria-label="Titre de la scène"
                value={scene.title}
                maxLength={120}
                onInput={(event) => {
                  scene.title = event.currentTarget.value;
                  changed();
                }}
              />
            </div>
            <button
              class="button"
              type="button"
              title="Lancer la scène en plein écran, vue du MJ ou des joueurs"
              onClick={() => preview({})}
            >
              Prévisualiser
            </button>
            <button
              class="icon-button danger"
              title="Supprimer la scène"
              aria-label="Supprimer la scène"
              type="button"
              onClick={() => remove(scene)}
            >
              <LineIcon name="trash" />
            </button>
          </header>
          <SceneDetails
            openPicker={openLibrary}
            scenarioId={id}
            scene={scene}
            media={media}
            changed={changed}
          />
          <If when={KINDS[scene.kind].pending}>
            <p class="pending">{KINDS[scene.kind].pending}</p>
          </If>
        </div>
        <SceneAmbience
          openPicker={openLibrary}
          scenarioId={id}
          scene={scene}
          media={media}
          changed={changed}
        />
        <MusicPlaylist
          openPicker={openLibrary}
          scenarioId={id}
          scene={scene}
          media={media}
          changed={changed}
        />
        {scene.kind === "cinematic" && (
          <CinematicEditor
            openPicker={openLibrary}
            onPreview={(start) => preview({ start })}
            scenarioId={id}
            scene={scene}
            media={media}
            changed={changed}
          />
        )}
        {scene.kind === "combat" && (
          <CombatEditor
            onPreview={(start) => preview({ start })}
            scenarioId={id}
            scene={scene}
            media={media}
            changed={changed}
          />
        )}
        {() => {
          const open = preview();
          return (
            open &&
            untrack(() => (
              <ScenePreview
                scenarioId={id}
                scene={scene}
                media={media}
                pending={KINDS[scene.kind].pending}
                start={open.start}
                onClose={() => preview(undefined)}
              />
            ))
          );
        }}
      </>
    );
  };

  return (
    <>
      <header class="scenario-head">
        <a class="back" href="/scenarios">
          ‹ Mes scénarios
        </a>
        <input
          class="scenario-title"
          aria-label="Titre du scénario"
          value={scenario.title}
          maxLength={120}
          onInput={(event) => {
            scenario.title = event.currentTarget.value;
            changed();
          }}
        />
        <span class={() => `save-status ${status()}`} role="status">
          {() => STATUS[status()]}
        </span>
        <If when={() => status() === "error"}>
          <button class="link" type="button" onClick={save}>
            Réessayer
          </button>
        </If>
        <MediaDropTile
          openPicker={openLibrary}
          slot="banner"
          scenarioId={id}
          media={media}
          preview={() => scenario.banner && mediaUrl(id, scenario.banner)}
          current={() => scenario.banner}
          onAdd={(item) => {
            scenario.banner = item.id;
            changed();
          }}
          onRemove={() => {
            scenario.banner = undefined;
            changed();
          }}
        />

        <button
          class="button ghost library-toggle"
          type="button"
          aria-controls="scenario-library"
          aria-expanded={() => !!library()}
          onClick={() => (library() ? closeLibrary() : openLibrary())}
        >
          <LineIcon name="layers" /> Médiathèque
        </button>
        <button
          class="icon-button danger"
          type="button"
          aria-label="Supprimer le scénario"
          title="Supprimer le scénario"
          onClick={removeScenario}
        >
          <LineIcon name="trash" />
        </button>
      </header>
      <div class="scenario-body">
        <aside class="panel scene-list">
          <header class="editor-section-head">
            <h2>
              Scènes <small>{() => scenario.scenes.length}</small>
            </h2>
          </header>
          <ol {...order.list}>
            <For values={() => scenario.scenes}>
              {(scene) => (
                <li {...order.row(scene)}>
                  <button
                    class="scene-item"
                    title={() => scene.title || "Sans titre"}
                    type="button"
                    aria-current={() => selected() === scene.id}
                    onClick={() => selectScene(scene.id)}
                  >
                    <If when={() => scene.cover}>
                      {(cover) => (
                        <img
                          class="scene-thumb"
                          src={() => mediaUrl(id, cover())}
                          alt=""
                          loading="lazy"
                        />
                      )}
                    </If>
                    <span class={`scene-kind kind-${scene.kind}`}>
                      {KINDS[scene.kind].label}
                    </span>
                    <span>{() => scene.title || "Sans titre"}</span>
                  </button>
                  {order.handle(scene, "la scène")}
                </li>
              )}
            </For>
          </ol>
          <div class="scene-add" role="group" aria-label="Ajouter une scène">
            {sceneKinds.map((kind) => (
              <button
                class={`scene-add-button kind-${kind}`}
                type="button"
                title={KINDS[kind].hint}
                onClick={() => add(kind)}
              >
                + {KINDS[kind].label}
              </button>
            ))}
          </div>
        </aside>

        <section class="scene-form">
          {() => {
            const sceneId = selected();
            // Le formulaire ne dépend que de la scène choisie : la saisie et
            // le réordonnancement ne le recréent pas.
            return untrack(() => {
              const scene = scenario.scenes.find(({ id }) => id === sceneId);
              if (scene) return sceneForm(scene);
              return (
                <div class="panel scene-empty">
                  <h2>Première scène</h2>
                  <p>
                    Un scénario est une collection de scènes que tu lances à
                    volonté pendant la partie. Choisis le type de la première :
                  </p>
                  <div class="kind-cards">
                    {sceneKinds.map((kind) => (
                      <button
                        class="kind-card"
                        type="button"
                        onClick={() => add(kind)}
                      >
                        <b>{KINDS[kind].label}</b>
                        <span>{KINDS[kind].hint}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            });
          }}
        </section>
      </div>
      {() => {
        const open = library();
        return (
          open &&
          untrack(() => (
            <MediaCatalog
              scenarioId={id}
              scenario={scenario}
              media={media}
              changed={changed}
              flush={save}
              picker={open.picker}
              close={closeLibrary}
            />
          ))
        );
      }}
    </>
  );
}
