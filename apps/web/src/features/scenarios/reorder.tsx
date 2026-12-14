import { $ } from "@gin-quin/voby";
import { LineIcon } from "../../components/LineIcon";

/**
 * Réordonne une liste par glisser-déposer. La ligne n’est déplaçable que
 * saisie par sa poignée : ses champs et ses clics restent utilisables. Au
 * clavier, la poignée déplace d’un rang avec ↑ ↓. Éléments : objets à `id`
 * ou IDs uniques. Des listes qui partagent `drag` s’échangent leurs éléments ;
 * une liste vide ou la fin d’une liste reçoivent aussi un élément déposé.
 */
export function reorderable<T extends string | { id: string }>(
  items: () => T[],
  changed: () => void,
  drag: SharedDrag<T> = {},
  moveWithinList?: (from: number, to: number) => void,
) {
  const key = (item: T) => (typeof item === "string" ? item : item.id);
  const indexOf = (item: T) =>
    items().findIndex((other) => key(other) === key(item));
  function move(item: T, to: number) {
    const list = items();
    const from = indexOf(item);
    if (from < 0 || to < 0 || to >= list.length || to === from) return;
    if (moveWithinList) return moveWithinList(from, to);
    list.splice(to, 0, ...list.splice(from, 1));
    changed();
  }
  /** Emplacement survolé : avant ou après quelle ligne, ou fin de liste. */
  const dropAt = $<{ item: T; after: boolean }>();
  const dropEnd = $(false);
  function drop(to: number) {
    const { item, from } = drag;
    // La ligne d’origine peut avoir disparu avant `dragend`.
    drag.item = drag.from = undefined;
    dropAt(undefined);
    dropEnd(false);
    if (!item || !from) return;
    if (from === items) return move(item, to > indexOf(item) ? to - 1 : to);
    const source = from();
    source.splice(
      source.findIndex((other) => key(other) === key(item)),
      1,
    );
    items().splice(to, 0, item);
    changed();
  }
  const target = (event: Event) => event.currentTarget as HTMLElement;
  const rowOf = (event: Event) => target(event).closest("li")!;

  return {
    /** Attributs de la liste `<ol>`. */
    list: {
      "data-drop-end": () => dropEnd() || undefined,
      onDragLeave: (event: DragEvent) => {
        if (target(event).contains(event.relatedTarget as Node)) return;
        dropAt(undefined);
        dropEnd(false);
      },
      // Hors des lignes, déjà traitées : fin de liste.
      onDragOver: (event: DragEvent) => {
        if (!drag.item || event.defaultPrevented) return;
        event.preventDefault();
        event.dataTransfer!.dropEffect = "move";
        dropAt(undefined);
        dropEnd(true);
      },
      onDrop: (event: DragEvent) => {
        if (!drag.item || event.defaultPrevented) return;
        event.preventDefault();
        drop(items().length);
      },
    },
    /** Attributs d’une ligne `<li>`. */
    row: (item: T) => ({
      "data-reorder": () => {
        const at = dropAt();
        return at?.item === item ? (at.after ? "after" : "before") : undefined;
      },
      onDragStart: (event: DragEvent) => {
        // Une liste imbriquée glisse ses propres lignes.
        if (event.target !== event.currentTarget) return;
        drag.item = item;
        drag.from = items;
        event.dataTransfer!.effectAllowed = "move";
        // Firefox ne lance le glisser qu’avec une donnée.
        event.dataTransfer!.setData("text/x-reorder", key(item));
      },
      onDragOver: (event: DragEvent) => {
        if (!drag.item) return;
        event.preventDefault();
        event.dataTransfer!.dropEffect = "move";
        dropEnd(false);
        const box = target(event).getBoundingClientRect();
        const after = event.clientY > box.top + box.height / 2;
        const at = dropAt();
        if (at?.item !== item || at.after !== after) dropAt({ item, after });
      },
      onDrop: (event: DragEvent) => {
        const at = dropAt();
        if (!drag.item || !at) return;
        event.preventDefault();
        drop(indexOf(at.item) + (at.after ? 1 : 0));
      },
      onDragEnd: (event: DragEvent) => {
        if (event.target !== event.currentTarget) return;
        target(event).draggable = false;
        drag.item = drag.from = undefined;
        dropAt(undefined);
        dropEnd(false);
      },
    }),
    /** Poignée d’une ligne ; `label` : « le plan », « la scène »… */
    handle: (item: T, label: string) => (
      <button
        class="icon-button drag-handle"
        type="button"
        title={`Glisser pour déplacer ${label} (au clavier : ↑ ↓)`}
        aria-label={`Déplacer ${label}`}
        onPointerDown={(event) => (rowOf(event).draggable = true)}
        onPointerUp={(event) => (rowOf(event).draggable = false)}
        onKeyDown={(event) => {
          const offset = { ArrowUp: -1, ArrowDown: 1 }[event.key];
          if (!offset) return;
          event.preventDefault();
          const handle = event.currentTarget;
          move(item, indexOf(item) + offset);
          handle.focus();
        }}
      >
        <LineIcon name="grip" />
      </button>
    ),
  };
}

/** Élément en cours de glisser et liste d’où il part. */
export interface SharedDrag<T> {
  item?: T;
  from?: () => T[];
}
