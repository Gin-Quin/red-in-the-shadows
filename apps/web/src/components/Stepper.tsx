import "./stepper.css";

/**
 * Champ de nombre : petits « + » et « − » à la place des flèches natives.
 * Enveloppe un `<input type="number">` ; ses `min`, `max` et `step` bornent
 * les boutons, qui émettent `input` et `change` comme une saisie. `by` : pas
 * des boutons d’un champ décimal (`step="any"`), arrondi au millième.
 */
export function Stepper({
  children,
  by,
}: {
  children: JSX.Child;
  by?: number;
}) {
  const step = (sign: 1 | -1) => (event: MouseEvent) => {
    const input = (event.currentTarget as HTMLElement)
      .closest(".stepper")!
      .querySelector("input")!;
    if (input.disabled) return;
    if (by) {
      const bound = (value: string, none: number) =>
        value === "" ? none : Number(value);
      const next = (input.valueAsNumber || 0) + sign * by;
      input.value = String(
        Math.min(
          bound(input.max, Infinity),
          Math.max(bound(input.min, -Infinity), Math.round(next * 1000) / 1000),
        ),
      );
    } else if (sign > 0) input.stepUp();
    else input.stepDown();
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  };
  // Pour la souris seule : au clavier et aux lecteurs d’écran, le champ
  // natif suffit (flèches), et son nom reste celui de son libellé.
  return (
    <span class="stepper">
      {children}
      <span class="stepper-buttons" aria-hidden="true">
        <button type="button" tabIndex={-1} onClick={step(1)}>
          +
        </button>
        <button type="button" tabIndex={-1} onClick={step(-1)}>
          −
        </button>
      </span>
    </span>
  );
}
