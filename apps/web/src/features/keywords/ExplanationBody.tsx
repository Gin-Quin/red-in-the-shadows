import { ExpressBody } from "./ExpressBody";
import { Dice, type DieKind } from "../../components/Dice";
import { gameText } from "../../components/game-text";
import type { Explanation } from "./glossary";

type Field = NonNullable<Explanation["facts"]>[number];

const diceLabels = new Map<string, DieKind>([
  ["Dés de base", "base"],
  ["Dés d’effets", "effects"],
  ["Dés de pouvoir", "power"],
]);

function badge({ label, value }: Field) {
  const kind = diceLabels.get(label);
  if (kind && /^\d+$/.test(value))
    return (
      <span class="keyword-badge">
        <Dice kind={kind} count={Number(value)} />
      </span>
    );

  if (label === "Tier" && /^[123]$/.test(value)) {
    return (
      <span
        class="keyword-badge keyword-rank"
        data-rank={value}
        data-keyword={label}
        aria-label={`Tier ${value}`}
      >
        <svg viewBox="0 0 16 18" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <path
              d={`M1 ${16 - i * 5}l7 -4 7 4`}
              opacity={i < Number(value) ? 1 : 0.18}
            />
          ))}
        </svg>
        {value}
      </span>
    );
  }

  if (["Armure", "PV", "Métal", "Fatigue"].includes(label)) {
    return (
      <span
        class="keyword-badge"
        data-keyword={label}
        aria-label={`${label} : ${value}`}
      >
        <i class="keyword-stat" data-stat={label} aria-hidden="true" />
        {value}
      </span>
    );
  }
  if ((label === "Coût" || label === "Prix") && value.includes("¥"))
    return (
      <span
        class="keyword-badge keyword-price"
        data-keyword="Argent"
        aria-label={`${label} : ${value}`}
      >
        {value}
      </span>
    );
}

export function ExplanationBody({ definition }: { definition: Explanation }) {
  if (definition.express) return <ExpressBody card={definition.express} />;
  const badges = [];
  const details = [];
  for (const field of definition.facts ?? []) {
    const icon = badge(field);
    if (icon) badges.push(icon);
    else
      details.push(
        <div>
          <dt>{field.label}</dt>
          <dd>{gameText(field.value)}</dd>
        </div>,
      );
  }
  return (
    <>
      {badges.length > 0 && <div class="keyword-badges">{badges}</div>}
      {details.length > 0 && <dl class="keyword-fields">{details}</dl>}
      {definition.textLabel && (
        <div class="keyword-caption">{definition.textLabel}</div>
      )}
      {definition.paragraphs.map((line) => (
        <p>{gameText(line)}</p>
      ))}
    </>
  );
}
