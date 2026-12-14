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
  scenesOf,
  type Chapter,
  type Scenario,
  type Scene,
  type SceneKind,
} from "../../../../../packages/game/src/scenario";
import { navigate } from "../../lib/router";
import { CinematicEditor } from "./CinematicEditor";
import { CinematicSubtitles } from "./CinematicSubtitles";
import { CombatEditor } from "./CombatEditor";
import { reorderable, type SharedDrag } from "./reorder";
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

/** Sélection du formulaire du scénario ; les scènes ont des UUID. */
const SCENARIO = "scenario";
const LIBRARY = "library";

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
  const selected = $(scenesOf(scenario)[0]?.id);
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

  function addChapter() {
    const chapter: Chapter = { id: crypto.randomUUID(), title: "", scenes: [] };
    scenario.chapters.push(chapter);
    changed();
    return chapter;
  }
  async function removeChapter(chapter: Chapter, number: number) {
    const count = chapter.scenes.length;
    const name = chapter.title ? `« ${chapter.title} »` : number;
    if (
      count &&
      !(await confirmAction(
        `Supprimer le chapitre ${name} et ${count > 1 ? `ses ${count} scènes` : "sa scène"} ?`,
        "Supprimer",
      ))
    )
      return;
    const index = scenario.chapters.findIndex(({ id }) => id === chapter.id);
    scenario.chapters.splice(index, 1);
    if (chapter.scenes.some(({ id }) => id === selected()))
      selectScene(scenesOf(scenario)[0]?.id);
    changed();
  }
  /** Sans chapitre précisé : le dernier, créé au besoin. */
  function add(kind: SceneKind, chapter?: Chapter) {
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
        ? {
            ...base,
            kind,
            shots: [],
            subtitles: [],
            autoplay: false,
            loop: false,
            relativeTiming: false,
          }
        : kind === "combat"
          ? { ...base, kind, levels: [newLevel("Niveau 1")] }
          : { ...base, kind };
    (chapter ?? scenario.chapters.at(-1) ?? addChapter()).scenes.push(scene);
    selectScene(scene.id);
    changed();
  }
  const chapterOrder = reorderable(() => scenario.chapters, changed);
  // Une scène glisse d’un chapitre à l’autre.
  const sceneDrag: SharedDrag<Scene> = {};
  async function remove(scene: Scene) {
    if (
      !(await confirmAction(
        `Supprimer la scène « ${scene.title || "Sans titre"} » ?`,
        "Supprimer",
      ))
    )
      return;
    const scenes = scenario.chapters.find((chapter) =>
      chapter.scenes.includes(scene),
    )!.scenes;
    const index = scenes.indexOf(scene);
    scenes.splice(index, 1);
    selectScene(
      (scenes[Math.min(index, scenes.length - 1)] ?? scenesOf(scenario)[0])?.id,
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
    // Ouvert : plan montré au départ, s’il y en a un.
    const preview = $<{ at?: number }>();
    return (
      <>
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
            class="button scene-preview"
            type="button"
            title="Lancer la scène en plein écran, vue du MJ ou des joueurs"
            onClick={() => preview({})}
          >
            <LineIcon name="play" />
            Lancer la scène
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
        <div class="scene-content">
          <div class="scene-main">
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
          <hr />
          <SceneAmbience
            openPicker={openLibrary}
            scenarioId={id}
            scene={scene}
            media={media}
            changed={changed}
          />
          <hr />
          <MusicPlaylist
            openPicker={openLibrary}
            scenarioId={id}
            scene={scene}
            media={media}
            changed={changed}
          />
          {scene.kind === "cinematic" && <hr />}
          {scene.kind === "cinematic" && (
            <CinematicEditor
              openPicker={openLibrary}
              onPreview={(at) => preview({ at })}
              scenarioId={id}
              scene={scene}
              media={media}
              changed={changed}
            />
          )}
          {scene.kind === "cinematic" && <hr />}
          {scene.kind === "cinematic" && (
            <CinematicSubtitles
              scene={scene}
              changed={changed}
              onPreview={(at) => preview({ at })}
            />
          )}
          {scene.kind === "combat" && <hr />}
          {scene.kind === "combat" && (
            <CombatEditor
              scenarioId={id}
              scene={scene}
              media={media}
              openPicker={openLibrary}
              changed={changed}
            />
          )}
        </div>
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
                at={open.at}
                onClose={() => preview(undefined)}
              />
            ))
          );
        }}
      </>
    );
  };

  const scenarioForm = () => (
    <>
      <header class="scene-form-head">
        <div class="scene-heading">
          <span class="scene-kind">Scénario</span>
          <input
            class="scene-name-input"
            aria-label="Titre du scénario"
            value={scenario.title}
            maxLength={120}
            onInput={(event) => {
              scenario.title = event.currentTarget.value;
              changed();
            }}
          />
        </div>
        <button
          class="icon-button danger"
          title="Supprimer le scénario"
          aria-label="Supprimer le scénario"
          type="button"
          onClick={removeScenario}
        >
          <LineIcon name="trash" />
        </button>
      </header>
      <div class="scene-content">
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
        <label class="scene-notes-field">
          Résumé
          <textarea
            rows={6}
            value={scenario.summary ?? ""}
            placeholder="Contexte, intrigue, enjeux et grandes étapes du scénario…"
            onInput={(event) => {
              scenario.summary = event.currentTarget.value || undefined;
              changed();
            }}
          />
        </label>
      </div>
    </>
  );

  return (
    <>
      <div class="scenario-body">
        <aside class="panel scene-list">
          <header class="editor-section-head">
            <h2>Scénario</h2>
            <span class={() => `save-status ${status()}`} role="status">
              {() => STATUS[status()]}
            </span>
            <If when={() => status() === "error"}>
              <button class="link" type="button" onClick={save}>
                Réessayer
              </button>
            </If>
          </header>
          <button
            class="scene-item scenario-item"
            type="button"
            aria-current={() => selected() === SCENARIO}
            onClick={() => selectScene(SCENARIO)}
          >
            <If when={() => scenario.banner}>
              {(banner) => (
                <img
                  class="scene-thumb"
                  src={() => mediaUrl(id, banner())}
                  alt=""
                  loading="lazy"
                />
              )}
            </If>
            <span class="scene-kind">Bannière et résumé</span>
            <span>{() => scenario.title || "Sans titre"}</span>
          </button>
          <button
            class="scene-item scenario-item"
            type="button"
            aria-current={() => selected() === LIBRARY}
            onClick={() => selectScene(LIBRARY)}
          >
            <LineIcon name="layers" />
            <span class="scene-kind">Médiathèque</span>
            <span>
              {() => `${media.length} média${media.length > 1 ? "s" : ""}`}
            </span>
          </button>
          <ol class="chapter-list" {...chapterOrder.list}>
            <For values={() => scenario.chapters}>
              {(chapter) => {
                const order = reorderable(
                  () => chapter.scenes,
                  changed,
                  sceneDrag,
                );
                const number = () => scenario.chapters.indexOf(chapter) + 1;
                // Replié le temps de se concentrer sur un autre chapitre.
                const open = $(true);
                return (
                  <li class="scenario-chapter" {...chapterOrder.row(chapter)}>
                    <header class="chapter-head">
                      <button
                        class="chapter-fold"
                        type="button"
                        aria-expanded={open}
                        aria-label={() =>
                          `${open() ? "Replier" : "Déplier"} le chapitre ${number()}`
                        }
                        title={() => (open() ? "Replier" : "Déplier")}
                        onClick={() => open(!open())}
                      >
                        <LineIcon name="chevron" />
                      </button>
                      <h2>Chapitre {number}</h2>
                      <input
                        class="chapter-title"
                        aria-label={() => `Titre du chapitre ${number()}`}
                        placeholder="Titre du chapitre…"
                        value={chapter.title}
                        maxLength={120}
                        onInput={(event) => {
                          chapter.title = event.currentTarget.value;
                          changed();
                        }}
                      />
                      <button
                        class="icon-button danger"
                        type="button"
                        title="Supprimer le chapitre"
                        aria-label={() => `Supprimer le chapitre ${number()}`}
                        onClick={() => removeChapter(chapter, number())}
                      >
                        <LineIcon name="trash" />
                      </button>
                      {chapterOrder.handle(chapter, "le chapitre")}
                    </header>
                    <If when={open}>
                      <ol class="chapter-scenes" {...order.list}>
                        <For values={() => chapter.scenes}>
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
                      <div
                        class="scene-add"
                        role="group"
                        aria-label={() =>
                          `Ajouter une scène au chapitre ${number()}`
                        }
                      >
                        {sceneKinds.map((kind) => (
                          <button
                            class={`scene-add-button kind-${kind}`}
                            type="button"
                            title={KINDS[kind].hint}
                            onClick={() => add(kind, chapter)}
                          >
                            + {KINDS[kind].label}
                          </button>
                        ))}
                      </div>
                    </If>
                  </li>
                );
              }}
            </For>
          </ol>
          <div class="chapter-add">
            <button class="button ghost" type="button" onClick={addChapter}>
              + Chapitre
            </button>
          </div>
        </aside>

        <section
          class="scene-form"
          aria-label={() =>
            selected() === LIBRARY ? "Médiathèque" : undefined
          }
        >
          {() => {
            const sceneId = selected();
            // Le formulaire ne dépend que de la scène choisie : la saisie et
            // le réordonnancement ne le recréent pas.
            return untrack(() => {
              if (sceneId === SCENARIO) return scenarioForm();
              if (sceneId === LIBRARY)
                return (
                  <MediaCatalog
                    scenarioId={id}
                    scenario={scenario}
                    media={media}
                    changed={changed}
                    flush={save}
                  />
                );
              const scene = scenesOf(scenario).find(({ id }) => id === sceneId);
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
