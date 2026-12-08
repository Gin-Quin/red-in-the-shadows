import "./dice.css";

export type DieKind = "base" | "effects" | "power";
const DICE: Record<DieKind, [one: string, many: string]> = {
  base: ["dé de base", "dés de base"],
  effects: ["dé d’effets", "dés d’effets"],
  power: ["dé de pouvoir", "dés de pouvoir"],
};

/** Petit cube en perspective, suivi du nombre de dés. */
export function Dice({
  kind,
  count,
}: {
  kind: DieKind;
  count: number | "Base";
}) {
  const label =
    count === "Base"
      ? "Dés de base selon le personnage"
      : `${count} ${DICE[kind][count > 1 ? 1 : 0]}`;
  return (
    <span
      class={`dice dice--${kind}`}
      data-keyword={DICE[kind][1]}
      aria-label={label}
    >
      <svg viewBox="0 0 16 18" aria-hidden="true">
        <path class="die-top" d="M8 1 15 5 8 9 1 5Z" />
        <path class="die-left" d="M1 5 8 9V17L1 13Z" />
        <path class="die-right" d="M15 5 8 9V17L15 13Z" />
        <ellipse class="die-pip" cx="8" cy="5" rx="1.7" ry="0.95" />
      </svg>
      {count}
    </span>
  );
}
