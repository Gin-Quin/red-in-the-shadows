import { $ } from "@gin-quin/voby";
import { LineIcon } from "../../components/LineIcon";

/**
 * Réordonne une liste par glisser-déposer. La ligne n’est déplaçable que
 * saisie par sa poignée : ses champs et ses clics restent utilisables. Au
 * clavier, la poignée déplace d’un rang avec ↑ ↓. Éléments : objets à `id`
 * ou IDs uniques.
 */
export function reorderable<T extends string | { id: string }>(
  items: () => T[],
  changed: () => void,
) {
  const key = (item: T) => (typeof item === "string" ? item : item.id);
  const indexOf = (item: T) =>
    items().findIndex((other) => key(other) === key(item));
  function move(item: T, to: number) {
    const list = items();
    const from = indexOf(item);
    if (to < 0 || to >= list.length || to === from) return;
    list.splice(to, 0, ...list.splice(from, 1));
    changed();
  }
  let dragged: T | undefined;
  /** Emplacement survolé : avant ou après quelle ligne. */
  const dropAt = $<{ item: T; after: boolean }>();
  const target = (event: Event) => event.currentTarget as HTMLElement;
  const rowOf = (event: Event) => target(event).closest("li")!;

  return {
    /** Attributs de la liste `<ol>`. */
    list: {
      onDragLeave: (event: DragEvent) => {
        if (!target(event).contains(event.relatedTarget as Node))
          dropAt(undefined);
      },
    },
    /** Attributs d’une ligne `<li>`. */
    row: (item: T) => ({
      "data-reorder": () => {
        const at = dropAt();
        return at?.item === item ? (at.after ? "after" : "before") : undefined;
      },
      onDragStart: (event: DragEvent) => {
        dragged = item;
        event.dataTransfer!.effectAllowed = "move";
        // Firefox ne lance le glisser qu’avec une donnée.
        event.dataTransfer!.setData("text/x-reorder", key(item));
      },
      onDragOver: (event: DragEvent) => {
        if (!dragged) return;
        event.preventDefault();
        event.dataTransfer!.dropEffect = "move";
        const box = target(event).getBoundingClientRect();
        const after = event.clientY > box.top + box.height / 2;
        const at = dropAt();
        if (at?.item !== item || at.after !== after) dropAt({ item, after });
      },
      onDrop: (event: DragEvent) => {
        const at = dropAt();
        if (!dragged || !at) return;
        event.preventDefault();
        const to = indexOf(at.item) + (at.after ? 1 : 0);
        move(dragged, to > indexOf(dragged) ? to - 1 : to);
      },
      onDragEnd: (event: DragEvent) => {
        target(event).draggable = false;
        dragged = undefined;
        dropAt(undefined);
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
