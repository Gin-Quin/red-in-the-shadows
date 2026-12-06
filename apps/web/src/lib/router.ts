import { $ } from "@gin-quin/voby";

/**
 * La fiche de personnage s’ouvre en modale, par-dessus la page affichée :
 * `path` et `hash` restent ceux de cette page tant que la fiche est ouverte.
 */
const SHEET = "/fiche";
export const sheetOpen = $(location.pathname === SHEET);

/** Chemin et ancre de la page affichée. */
export const path = $(sheetOpen() ? "/" : location.pathname);
export const hash = $(location.hash);

function sync() {
  const open = location.pathname === SHEET;
  // Ouverture et fermeture passent par une transition de vue : la fiche de
  // la page grandit jusqu’à la modale (voir character-sheet.css). Voby monte
  // la modale et l’ouvre dans des microtâches : la transition attend une tâche.
  // Une transition sautée (onglet en arrière-plan) change l’état sans animer.
  if (open !== sheetOpen() && document.startViewTransition)
    document
      .startViewTransition(() => {
        sheetOpen(open);
        return new Promise<void>((done) => setTimeout(done));
      })
      .ready.catch(() => {});
  else sheetOpen(open);
  if (open) return;
  path(location.pathname);
  hash(location.hash);
}
addEventListener("popstate", sync);

export function navigate(to: string) {
  history.pushState(null, "", to);
  sync();
}

/** Ferme la fiche : retour à la page restée dessous. */
export const closeSheet = () => navigate(path() + hash());

// Les liens internes changent de page sans recharger l’application.
document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
  if (!link || link.target || link.origin !== location.origin) return;
  if (link.pathname.startsWith("/api/")) return;
  event.preventDefault();
  navigate(link.pathname + link.search + link.hash);
});
