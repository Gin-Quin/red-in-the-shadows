import {
  autoUpdate,
  computePosition,
  flip,
  offset,
  shift,
  size,
} from "@floating-ui/dom";
import { render } from "@gin-quin/voby";
import { atlasCell } from "../../components/atlas";
import { LineIcon } from "../../components/LineIcon";
import { ExplanationBody } from "./ExplanationBody";
import type { Explanation } from "./glossary";
import { indexKeywords, rulebookSource } from "./terms";
import "./popovers.css";

type Index = ReturnType<typeof indexKeywords>;
export type KeywordOptions = { automatic?: boolean };
let request: Promise<Index> | undefined;
export const loadKeywordIndex = () =>
  (request ??= fetch("/api/glossary")
    .then(async (response) => {
      if (!response.ok) throw new Error(response.statusText);
      return indexKeywords(await response.json());
    })
    .catch((error) => {
      request = undefined;
      throw error;
    }));

// Une occurrence résolue conserve sa définition exacte (section, carte ou
// terme homonyme). Les libellés réactifs de la fiche sont résolus au survol.
type Explained = Explanation & { summary?: HTMLElement };
const definitions = new WeakMap<HTMLElement, Explained>();
function mark(trigger: HTMLElement, entry: Explanation, fixed = false) {
  trigger.dataset.keyword = entry.name;
  if (fixed) definitions.set(trigger, entry);
  if (!trigger.matches("a[href],button")) {
    trigger.tabIndex = 0;
    trigger.setAttribute("role", "button");
  }
}

/**
 * Explication propre à un élément (action du HUD de combat…), à la place
 * d’une entrée du glossaire. `source` : chapitre dont viennent ses termes.
 * `summary` : élément de l’appelant placé en tête du panneau (coûts en
 * icônes…) ; seuls ses `data-keyword` sont reliés au glossaire.
 */
export function explain(
  trigger: HTMLElement,
  explanation: Pick<
    Explained,
    "name" | "paragraphs" | "source" | "summary" | "express"
  >,
) {
  mark(trigger, { aliases: [], ...explanation }, true);
}

function annotate(
  container: HTMLElement,
  index: Index,
  excluded: Set<Explanation>,
  chapter?: string,
  { automatic = true }: KeywordOptions = {},
) {
  if (chapter) {
    const tableSelector =
      chapter === "vehicules"
        ? "#armes-montees ~ table tbody td:first-child"
        : chapter === "combat"
          ? ":is(#actions + p + table, #actions-defensives + table) tbody td:first-child"
          : undefined;
    if (tableSelector) {
      for (const cell of container.querySelectorAll<HTMLElement>(
        tableSelector,
      )) {
        const name = cell.textContent.trim();
        const entry =
          chapter === "combat"
            ? index.findInChapter(name, chapter)
            : index.find(name, chapter);
        if (entry?.express) mark(cell, entry, true);
      }
    }
    for (const heading of container.querySelectorAll<HTMLElement>(
      "article.card[id] > .card-name",
    )) {
      const entry = index.bySource.get(
        "/regles/" + chapter + "#" + heading.parentElement!.id,
      );
      if (entry?.express) mark(heading, entry, true);
    }
  }
  for (const trigger of container.querySelectorAll<HTMLElement>(
    "[data-keyword],[data-keyword-source],a[href]",
  )) {
    if (
      trigger.closest("[data-keyword-ignore]") ||
      (trigger.closest("[data-keyword-scope]") !== container &&
        container.hasAttribute("data-keyword-scope"))
    )
      continue;
    if (definitions.has(trigger)) continue;
    const explicitSource = trigger.dataset.keywordSource;
    let entry: Explanation | undefined;
    if (explicitSource) entry = index.bySource.get(explicitSource);
    else if (trigger instanceof HTMLAnchorElement) {
      const source = rulebookSource(
        trigger.getAttribute("href") ?? "",
        chapter,
      );
      if (!source) continue;
      const named = index.find(trigger.textContent.trim());
      entry = named?.source === source ? named : index.bySource.get(source);
      if (entry) trigger.removeAttribute("href");
    } else
      entry = index.find(trigger.dataset.keyword ?? trigger.textContent.trim());
    if (entry && !excluded.has(entry))
      mark(
        trigger,
        entry,
        Boolean(explicitSource) || trigger instanceof HTMLAnchorElement,
      );
  }
  if (!automatic) return;
  // Ne modifier que le texte de présentation. Les contrôles et les sorties
  // réactives de la fiche gardent leurs propres nœuds et événements.
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (
      !node.parentElement?.closest(
        "button, a, output, input, textarea, select, svg, code, [data-keyword], [data-keyword-ignore]",
      ) &&
      (!container.hasAttribute("data-keyword-scope") ||
        node.parentElement?.closest("[data-keyword-scope]") === container)
    )
      nodes.push(node);
  }
  for (const node of nodes) {
    const fragment = document.createDocumentFragment();
    let pos = 0;
    for (const { index: start, label, entry } of index.matches(
      node.data,
      chapter,
    )) {
      if (excluded.has(entry)) continue;
      const trigger = document.createElement("span");
      trigger.textContent = label;
      mark(trigger, entry, true);
      fragment.append(node.data.slice(pos, start), trigger);
      pos = start + label.length;
    }
    if (pos) {
      fragment.append(node.data.slice(pos));
      node.replaceWith(fragment);
    }
  }
}

type OpenPanel = {
  definition: Explanation;
  owner: HTMLElement;
  trigger: HTMLElement;
  panel: HTMLElement;
  parent?: OpenPanel;
  pinned: boolean;
  hint: HTMLButtonElement;
  cleanup(): void;
};
function ancestors(entry?: OpenPanel) {
  const result = new Set<OpenPanel>();
  while (entry) {
    result.add(entry);
    entry = entry.parent;
  }
  return result;
}

const stack: OpenPanel[] = [];
let listening: AbortController | undefined;
let panelId = 0;

// Une infobulle enfant épinglée garde son point d’ancrage, même si le
// lecteur désépingle ensuite le parent.
function pinnedBranch() {
  const keep = new Set<OpenPanel>();
  for (const entry of stack) {
    if (entry.pinned)
      for (const ancestor of ancestors(entry)) keep.add(ancestor);
  }
  return keep;
}

function setPinned(entry: OpenPanel, pinned: boolean) {
  entry.pinned = pinned;
  entry.panel.toggleAttribute("data-pinned", pinned);
  entry.hint.disabled = !pinned;
  if (entry.definition.express) {
    const label = pinned ? "Désépingler" : "Clic droit pour épingler";
    entry.hint.setAttribute("aria-label", label);
    entry.hint.title = label;
  }
}

function unpin(entry: OpenPanel) {
  setPinned(entry, false);
  const branch = ancestors(entry);
  const keep = pinnedBranch();
  closeWhere(
    (candidate) =>
      branch.has(candidate) &&
      !keep.has(candidate) &&
      !candidate.trigger.matches(":hover, :focus"),
  );
}

function closeWhere(predicate: (entry: OpenPanel) => boolean) {
  for (let i = stack.length - 1; i >= 0; i--) {
    const entry = stack[i]!;
    if (!predicate(entry)) continue;
    stack.splice(i, 1);
    entry.cleanup();
    entry.trigger.removeAttribute("aria-details");
    entry.panel.remove();
  }
  if (!stack.length) {
    listening?.abort();
    listening = undefined;
  }
}
function listen() {
  if (listening) return;
  listening = new AbortController();
  const options = { capture: true, signal: listening.signal };
  document.addEventListener(
    "beforetoggle",
    (event) => {
      if (event.target instanceof HTMLDialogElement) closeWhere(() => true);
    },
    options,
  );
  document.addEventListener(
    "pointerdown",
    (event) => {
      const target = event.target as Node;
      // Le clic droit sur le terme ou le clic sur l’indication désépingle.
      if (
        stack.some(
          (e) =>
            e.pinned &&
            ((event.button === 2 && e.trigger.contains(target)) ||
              (event.button === 0 && e.hint.contains(target))),
        )
      )
        return;
      const inside = stack.findLast(
        (e) =>
          e.panel.contains(target) ||
          ((event.button === 0 || event.button === 2) &&
            e.trigger.contains(target)),
      );
      const keep = ancestors(inside);
      closeWhere((e) => !keep.has(e));
    },
    options,
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const focused = stack.find((e) =>
        e.panel.contains(document.activeElement),
      );
      const origin = focused && [...ancestors(focused)].at(-1)?.trigger;
      origin?.focus({ preventScroll: true });
      closeWhere(() => true);
    },
    options,
  );
}
/** Attache un glossaire à un fragment de texte rendu. Le disposer accompagne
 * le démontage du fragment, y compris dans une modale native. */
export function attachKeywords(
  root: HTMLElement,
  chapter?: string,
  options?: KeywordOptions,
) {
  root.dataset.keywordScope = "";
  const lifetime = new AbortController();
  const { signal } = lifetime;
  let index: Index | undefined;

  function show(trigger: HTMLElement, pin = false) {
    const definition: Explained | undefined =
      definitions.get(trigger) ??
      index?.find(trigger.dataset.keyword!, chapter);
    if (!index || !definition) return;
    let entry = stack.find((e) => e.trigger === trigger);
    if (!entry) {
      const parent = stack.findLast((e) => e.panel.contains(trigger));
      const chain = ancestors(parent);
      const keep = pinnedBranch();
      closeWhere((e) => !keep.has(e) && !chain.has(e));
      const panel = document.createElement("section");
      panel.className = "keyword-panel";
      panel.toggleAttribute("data-express", !!definition.express);
      panel.tabIndex = -1;
      panel.popover = "manual";
      panel.id = "keyword-" + ++panelId;
      panel.setAttribute("aria-label", definition.name);
      const heading = document.createElement("strong");
      heading.className = "keyword-heading";
      heading.textContent = trigger.dataset.keywordLabel ?? definition.name;
      const body = document.createElement("div");
      const disposeBody = render(() => ExplanationBody({ definition }), body);
      const excluded = new Set<Explanation>(
        [...chain].map((e) => e.definition),
      );
      excluded.add(definition);
      for (const icon of body.querySelectorAll<HTMLElement>("[data-keyword]")) {
        const target = index.find(icon.dataset.keyword!);
        if (target && excluded.has(target))
          icon.removeAttribute("data-keyword");
      }
      const source = definition.source.split("/")[2]!.split("#")[0];
      annotate(body, index, excluded, source);
      // Le résumé reste à l’appelant : son texte n’est pas réécrit.
      if (definition.summary) {
        annotate(definition.summary, index, excluded, source, {
          automatic: false,
        });
        body.prepend(definition.summary);
      }
      const hint = document.createElement("button");
      hint.type = "button";
      hint.className = "keyword-hint";
      if (!definition.express) hint.textContent = "Clic droit\npour épingler";
      const disposePin = definition.express
        ? render(() => LineIcon({ name: "pin" }), hint)
        : undefined;
      const header = document.createElement("header");
      header.className = "keyword-header";
      if (definition.express) {
        const icon = document.createElement("i");
        icon.className = "express-art";
        icon.setAttribute("aria-hidden", "true");
        const art =
          definition.express.art ??
          index.bySource.get(definition.express.related?.source ?? "")?.express
            ?.art;
        if (art?.type === "atlas")
          Object.assign(icon.style, atlasCell(art, art.index));
        else icon.classList.add("express-art-fallback");
        header.append(icon);
      }
      header.append(heading, hint);
      panel.append(header, body);
      bind(panel);
      (trigger.closest("dialog") ?? document.body).append(panel);
      panel.showPopover?.();
      trigger.setAttribute("aria-details", panel.id);
      let revision = 0;
      const stop = autoUpdate(trigger, panel, () => {
        // Déclencheur retiré de la page (HUD remplacé…) : plus rien à expliquer.
        if (!trigger.isConnected)
          return closeWhere((e) => e.trigger === trigger);
        const current = ++revision;
        void computePosition(trigger, panel, {
          strategy: "fixed",
          placement: parent ? "right-start" : "top",
          middleware: [
            offset(8),
            flip({ padding: 8, fallbackAxisSideDirection: "end" }),
            shift({ padding: 8, crossAxis: true }),
            size({
              padding: 8,
              apply({ availableHeight }) {
                if (current === revision)
                  panel.style.setProperty(
                    "--available-height",
                    Math.max(0, availableHeight) + "px",
                  );
              },
            }),
          ],
        }).then(({ x, y }) => {
          if (current !== revision) return;
          Object.assign(panel.style, {
            left: x + "px",
            top: y + "px",
            visibility: "visible",
          });
        });
      });
      entry = {
        definition,
        owner: root,
        trigger,
        panel,
        parent,
        pinned: false,
        hint,
        cleanup() {
          revision++;
          stop();
          disposeBody();
          disposePin?.();
        },
      };
      const opened = entry;
      setPinned(opened, false);
      hint.addEventListener("click", (event) => {
        if (event.detail === 0) trigger.focus({ preventScroll: true });
        unpin(opened);
      });
      stack.push(entry);
      listen();
    }
    if (pin) for (const ancestor of ancestors(entry)) setPinned(ancestor, true);
    return entry;
  }
  function bind(container: HTMLElement) {
    const triggerAt = (event: Event) => {
      if (!(event.target instanceof Element)) return null;
      const trigger = event.target.closest<HTMLElement>("[data-keyword]");
      if (
        container === root &&
        trigger?.closest("[data-keyword-scope]") !== root
      )
        return null;
      return trigger;
    };
    const enter = (event: FocusEvent | PointerEvent) => {
      const trigger = triggerAt(event);
      if (trigger && !trigger.contains(event.relatedTarget as Node | null))
        show(trigger);
    };
    const leave = (event: FocusEvent | PointerEvent) => {
      const trigger = triggerAt(event);
      if (trigger && !trigger.contains(event.relatedTarget as Node | null)) {
        const keep = pinnedBranch();
        closeWhere((e) => e.trigger === trigger && !keep.has(e));
      }
    };
    // Les panneaux sont retirés en bloc à la fermeture.
    const options = container === root ? { signal } : undefined;
    container.addEventListener("pointerover", enter, options);
    container.addEventListener("pointerout", leave, options);
    container.addEventListener("focusin", enter, options);
    container.addEventListener("focusout", leave, options);
    // Le clic droit épingle ou désépingle ; le clic gauche reste au contrôle.
    const togglePin = (event: Event) => {
      const trigger = triggerAt(event);
      if (!trigger) return false;
      const pinned = stack.find((e) => e.trigger === trigger && e.pinned);
      if (pinned) unpin(pinned);
      else if (!show(trigger, true)) return false;
      event.preventDefault();
      return true;
    };
    container.addEventListener("contextmenu", togglePin, options);
    // Sans souris, pas de clic droit : l’appui épingle, sauf sur un bouton.
    container.addEventListener(
      "click",
      (event) => {
        if (
          matchMedia("(hover: none)").matches &&
          !triggerAt(event)?.matches("button") &&
          togglePin(event)
        )
          event.stopPropagation();
      },
      options,
    );
    container.addEventListener(
      "keydown",
      (event) => {
        const trigger = triggerAt(event);
        if (
          trigger &&
          !trigger.matches("a[href], button") &&
          ["Enter", " "].includes(event.key)
        ) {
          event.preventDefault();
          const panel = show(trigger, true)?.panel;
          if (panel)
            (panel.querySelector<HTMLElement>("[data-keyword]") ?? panel).focus(
              {
                preventScroll: true,
              },
            );
        }
      },
      options,
    );
  }
  function prepare() {
    if (index) return;
    void loadKeywordIndex()
      .then((result) => {
        if (signal.aborted || index) return;
        index = result;
        annotate(root, index, new Set(), chapter, options);
        bind(root);
        const active = root.querySelector<HTMLElement>(
          "[data-keyword]:hover,[data-keyword]:focus",
        );
        if (active) show(active);
      })
      .catch(() => {
        /* Un nouveau survol réessaie si le livre est indisponible. */
      });
  }
  prepare();
  root.addEventListener("pointerenter", prepare, { signal });
  root.addEventListener("focusin", prepare, { signal });
  return () => {
    lifetime.abort();
    closeWhere((entry) => entry.owner === root);
    delete root.dataset.keywordScope;
  };
}
