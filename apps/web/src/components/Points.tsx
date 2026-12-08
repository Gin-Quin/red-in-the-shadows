/**
 * Points d’action et de réaction : mêmes pictogrammes et mêmes couleurs
 * partout (HUD, coûts des tuiles, infobulles). `spent` : point dépensé, en
 * filaire.
 */
type Spent = boolean | (() => boolean);
const spentAttribute = (spent?: Spent) =>
  typeof spent === "function"
    ? () => (spent() ? "" : undefined)
    : spent
      ? ""
      : undefined;

/** Cristal à quatre facettes. */
export function ActionPoint({ spent }: { spent?: Spent }) {
  return (
    <svg
      class="action-point"
      viewBox="0 0 12 16"
      data-spent={spentAttribute(spent)}
      aria-hidden="true"
    >
      <path d="M6 .5 1 6.2 6 8.4Z" />
      <path d="M6 .5 11 6.2 6 8.4Z" opacity=".72" />
      <path d="M1 6.2 6 15.5V8.4Z" opacity=".5" />
      <path d="M11 6.2 6 15.5V8.4Z" opacity=".86" />
    </svg>
  );
}

/** Anneau qui revient sur lui-même autour d’un éclat : la riposte. */
export function ReactionPoint({ spent }: { spent?: Spent }) {
  return (
    <svg
      class="reaction-point"
      viewBox="0 0 16 16"
      data-spent={spentAttribute(spent)}
      aria-hidden="true"
    >
      <path d="M14.77 5.54A7.2 7.2 0 1 1 5.54 1.23L6.43 3.68A4.6 4.6 0 1 0 12.32 6.43L10.82 6.97 10.95 2.89 15.89 5.13Z" />
      <path d="M8 5.7 10.3 8 8 10.3 5.7 8Z" opacity=".8" />
    </svg>
  );
}
