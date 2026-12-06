import { $, For, If } from "@gin-quin/voby";
import { navigate } from "../../lib/router";
import { mediaUrl } from "../scenarios/MediaCatalog";

interface ScenarioSummary {
  id: string;
  title: string;
  banner: string | null;
  updatedAt: number;
}

const updated = (time: number) =>
  `Modifié le ${new Date(time).toLocaleDateString("fr-FR", { dateStyle: "long" })}`;

/**
 * Onglet « Mes campagnes », accueil d’un compte connecté. Les campagnes n’ont
 * pas encore de tables D1 ni d’API : la liste affiche son état vide, sans
 * donnée simulée.
 */
export function Campaigns() {
  return (
    <main class="home">
      <section class="panel">
        <header class="section-title">
          <h2>Mes campagnes</h2>
        </header>
        <p class="empty">
          Aucune campagne en cours. Les campagnes que tu mènes comme maître du
          jeu ou que tu rejoins comme joueur apparaîtront ici.
        </p>
      </section>
    </main>
  );
}

/** Onglet « Mes scénarios ». */
export function Scenarios() {
  const scenarios = $<ScenarioSummary[] | null>();
  const busy = $(false);
  const error = $("");
  fetch("/api/scenarios")
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json() as Promise<ScenarioSummary[]>;
    })
    .then(scenarios, () => scenarios(null));

  async function create() {
    busy(true);
    error("");
    const response = await fetch("/api/scenarios", { method: "POST" }).catch(
      () => undefined,
    );
    busy(false);
    if (!response?.ok) return error("Création impossible pour le moment.");
    const { id } = (await response.json()) as { id: string };
    navigate(`/scenarios/${id}`);
  }

  return (
    <main class="home">
      <section class="panel">
        <header class="section-title">
          <h2>Mes scénarios</h2>
          <button class="button" type="button" disabled={busy} onClick={create}>
            Nouveau scénario
          </button>
        </header>
        <If when={error}>
          <p class="error" role="alert">
            {error}
          </p>
        </If>
        {() => {
          const list = scenarios();
          if (list === undefined) return <p class="empty">Chargement…</p>;
          if (list === null)
            return <p class="error">Impossible de charger tes scénarios.</p>;
          if (!list.length)
            return (
              <p class="empty">
                Aucun scénario pour le moment. Un scénario prépare les scènes
                d’une partie ; chaque campagne en est une copie jouée.
              </p>
            );
          return (
            <ul class="scenarios">
              <For values={list}>
                {({ id, title, banner, updatedAt }) => (
                  <li>
                    <a href={`/scenarios/${id}`}>
                      <If when={banner}>
                        <img src={mediaUrl(id, banner!)} alt="" />
                      </If>
                      <span>
                        {title || "Sans titre"}
                        <small>{updated(updatedAt)}</small>
                      </span>
                    </a>
                  </li>
                )}
              </For>
            </ul>
          );
        }}
      </section>
    </main>
  );
}
