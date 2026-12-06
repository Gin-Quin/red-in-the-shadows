/**
 * Accueil d’un compte connecté.
 *
 * Les campagnes et les scénarios n’ont pas encore de tables D1 ni d’API :
 * les deux listes affichent donc leur état vide, sans donnée simulée. La
 * création de scénario sera branchée sur le bouton « Nouveau scénario ».
 */
export function Home() {
  return (
    <main class="home">
      <section class="panel">
        <header class="section-title">
          <h2>Campagnes en cours</h2>
        </header>
        <p class="empty">
          Aucune campagne en cours. Les campagnes que tu mènes comme maître du
          jeu ou que tu rejoins comme joueur apparaîtront ici.
        </p>
      </section>

      <section class="panel">
        <header class="section-title">
          <h2>Mes scénarios</h2>
          <button
            class="button"
            type="button"
            disabled
            title="La création de scénario arrive bientôt."
          >
            Nouveau scénario
          </button>
        </header>
        <p class="empty">
          Aucun scénario pour le moment. Un scénario prépare les scènes, les
          personnages et les cartes d’une partie ; chaque campagne en est une
          copie jouée.
        </p>
      </section>
    </main>
  );
}
