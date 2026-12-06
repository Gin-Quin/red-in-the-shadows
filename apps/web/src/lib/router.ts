import { $ } from "@gin-quin/voby";

/**
 * Le livre des règles (`/regles/…`) et la fiche de personnage (`/fiche`)
 * s’ouvrent en modales, par-dessus la page affichée : `path` reste celui de
 * cette page tant qu’elles sont ouvertes. La fiche peut s’ouvrir sur le livre.
 */
const SHEET = "/fiche";
const isRulebook = (pathname: string) => /^\/regles(\/|$)/.test(pathname);
export const sheetOpen = $(location.pathname === SHEET);

/** Chemin de la page affichée sous les modales. */
export const path = $(
  sheetOpen() || isRulebook(location.pathname) ? "/" : location.pathname,
);
/** Chemin et ancre du livre ouvert ; `undefined` quand il est fermé. */
export const rulebookPath = $(
  isRulebook(location.pathname) ? location.pathname : undefined,
);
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
  if (isRulebook(location.pathname)) {
    rulebookPath(location.pathname);
    hash(location.hash);
  } else {
    rulebookPath(undefined);
    path(location.pathname);
  }
}
addEventListener("popstate", sync);

export function navigate(to: string) {
  history.pushState(null, "", to);
  sync();
}

/** Ferme la fiche : retour au livre ou à la page restés dessous. */
export const closeSheet = () => {
  const rulebook = rulebookPath();
  navigate(rulebook ? rulebook + hash() : path());
};

/** Ferme le livre : retour à la page restée dessous. */
export const closeRulebook = () => navigate(path());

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
