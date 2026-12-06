import { $, render, useCleanup, useEffect, useMemo } from "@gin-quin/voby";
import {
  bestiaryCatalogCodec,
  type BestiaryCatalog,
} from "../../../../../packages/game/src/catalogs/bestiary";
import type { CardIndex, Chapter } from "../../rulebook";
import { closeRulebook, hash, navigate, rulebookPath } from "../../lib/router";
import { CharacterSheet } from "../characters/CharacterSheet";
import { NpcSheet, type ResolveCard } from "../characters/NpcSheet";
import { attachKeywords, loadKeywordIndex } from "../keywords/popovers";
import { rulebookSource } from "../keywords/terms";

const ok = (response: Response) => {
  if (!response.ok) throw new Error(response.statusText);
  return response;
};

// Chargé une fois par visite : le livre entier tient dans une réponse, les
// fiches du bestiaire dans le fichier Codec de leur catalogue. Le livre ne
// s’affiche qu’avec ses fiches : les ancres ne bougent plus ensuite.
const book = $<Chapter[] | undefined>(undefined);
const failed = $(false);
let cards: CardIndex = {};
let bestiary: BestiaryCatalog | undefined;
let request: Promise<unknown> | undefined;
const load = () =>
  (request ??= Promise.all([
    fetch("/api/rulebook")
      .then(ok)
      .then((response): Promise<{ chapters: Chapter[]; cards: CardIndex }> =>
        response.json(),
      ),
    fetch("/api/catalogs/bestiary")
      .then(ok)
      .then((response) => response.arrayBuffer()),
    // Les renvois sont prêts dès que le chapitre devient cliquable. En cas
    // d’échec, la lecture reste possible et le scope réessaie au montage.
    loadKeywordIndex().catch(() => undefined),
  ])
    .then(([data, bytes]) => {
      cards = data.cards;
      bestiary = bestiaryCatalogCodec.decode(new Uint8Array(bytes));
      book(data.chapters);
    })
    .catch(() => failed(true)));

const resolve: ResolveCard = (id) => {
  const card = cards[id];
  return card && { name: card.name, href: `/regles/${card.slug}#${id}` };
};

const number = (index: number) => String(index + 1).padStart(2, "0");

/** Livre des règles : sommaire à gauche, chapitre à droite, chacun défilant seul. Public. */
export function Rulebook() {
  void load();
  const slug = useMemo(() => rulebookPath()?.split("/")[2] || "introduction");
  const index = useMemo(
    () => book()?.findIndex((chapter) => chapter.slug === slug()) ?? -1,
  );
  const chapter = useMemo(() => book()?.[index()]);
  // Observable : au retour sur /regles, le livre est déjà chargé et l’effet
  // peut s’exécuter avant le ref ; il doit se relancer quand la page arrive.
  const article = $<HTMLElement | undefined>(undefined);
  let rendered: Chapter | undefined;
  let disposers: (() => void)[] = [];
  const dispose = () => {
    disposers.forEach((dispose) => dispose());
    disposers = [];
  };
  useCleanup(dispose);

  useEffect(() => {
    const current = chapter();
    const page = article();
    if (page && current !== rendered) {
      dispose();
      page.innerHTML = current?.html ?? "";
      const sheet = page.querySelector('[data-embed="character-sheet"]');
      if (sheet) disposers.push(render(<CharacterSheet />, sheet));
      for (const slot of page.querySelectorAll<HTMLElement>("article.npc")) {
        const npc = bestiary?.definitions[slot.id];
        if (npc)
          disposers.push(
            render(
              <NpcSheet
                rulebook
                npc={npc}
                resolve={resolve}
                level={Number(slot.dataset.level) || 3}
              />,
              slot,
            ),
          );
      }
      // L'index du bestiaire et les boutons de fiche restent des liens de
      // navigation ; leurs URL doivent aussi fonctionner depuis /regles.
      if (current?.slug === "bestiaire") {
        const indexTable = page.querySelector("#index")?.nextElementSibling;
        if (indexTable?.matches("table"))
          indexTable.setAttribute("data-keyword-ignore", "");
      }
      for (const link of page.querySelectorAll<HTMLAnchorElement>("a[href]")) {
        const source = rulebookSource(
          link.getAttribute("href")!,
          current?.slug ?? "introduction",
        );
        if (source) {
          link.setAttribute("href", source);
          if (!source.includes("#"))
            link.setAttribute("data-keyword-ignore", "");
        }
      }
      if (current)
        disposers.push(
          attachKeywords(page, current.slug, { automatic: false }),
        );
      // Aperçu : un clic n’importe où ouvre la fiche en grand, sans atteindre
      // ses points.
      sheet?.addEventListener(
        "click",
        (event) => {
          if (
            event.target instanceof Element &&
            event.target.closest("[data-keyword]")
          )
            return;
          event.stopPropagation();
          navigate("/fiche");
        },
        true,
      );
      rendered = current;
    }
    const target = hash() && document.getElementById(hash().slice(1));
    if (target) target.scrollIntoView();
    else page?.closest(".chapter-scroll")?.scrollTo(0, 0);
  });

  const neighbour = (offset: number, label: string) => () => {
    const other = book()?.[index() + offset];
    return (
      other && (
        <a
          class={`button ghost ${offset < 0 ? "previous" : "next"}`}
          href={`/regles/${other.slug}`}
        >
          <small>{label}</small>
          {other.title}
        </a>
      )
    );
  };

  return (
    <div class="rulebook">
      <nav class="toc" aria-label="Sommaire">
        <p class="eyebrow">Livre des règles</p>
        {() =>
          book()?.map((item, position) => (
            <div
              class={() =>
                item.slug === slug() ? "toc-chapter current" : "toc-chapter"
              }
            >
              <a href={`/regles/${item.slug}`}>
                <span>{number(position)}</span>
                {item.title}
              </a>
              <ul>
                {item.sections.map((section) => (
                  <li>
                    <a href={`/regles/${item.slug}#${section.id}`}>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))
        }
      </nav>

      <div class="chapter-scroll">
        <main class="chapter">
          {() => {
            const current = chapter();
            if (failed())
              return <p class="error">Le livre des règles est indisponible.</p>;
            if (!book()) return <p class="loading">Ouverture du livre…</p>;
            if (!current) return <p class="error">Ce chapitre n’existe pas.</p>;
            return (
              <header
                class="cover"
                style={{
                  backgroundImage: `url("${current.coverUrl}")`,
                }}
              >
                <p class="eyebrow">Chapitre {number(index())}</p>
                <h1>{current.title}</h1>
              </header>
            );
          }}
          <article class="page" ref={article} />
          <footer class="chapter-nav">
            {neighbour(-1, "Chapitre précédent")}
            {neighbour(1, "Chapitre suivant")}
          </footer>
        </main>
      </div>
    </div>
  );
}

/** Le livre en modale, par-dessus la page affichée (voir lib/router). */
export function RulebookModal() {
  return (
    <dialog
      class="rulebook-modal"
      aria-label="Livre des règles"
      ref={(dialog) => dialog.showModal()}
      onClose={closeRulebook}
      onClick={(event) =>
        event.target === event.currentTarget && closeRulebook()
      }
    >
      <button
        class="button ghost rulebook-close"
        type="button"
        aria-label="Fermer le livre des règles"
        onClick={closeRulebook}
      >
        ✕
      </button>
      <Rulebook />
    </dialog>
  );
}
