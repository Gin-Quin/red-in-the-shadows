import { Dice } from "../../components/Dice";
import { LineIcon } from "../../components/LineIcon";
import { ActionPoint, ReactionPoint } from "../../components/Points";
import { gameText } from "../../components/game-text";
import type { ExpressCard } from "./express";

function Metric(p: { keyword: string; label: string; children: JSX.Child }) {
  return (
    <span class="express-metric" data-keyword={p.keyword} aria-label={p.label}>
      {p.children}
    </span>
  );
}

export function ExpressBody({ card }: { card: ExpressCard }) {
  const hasExtra = card.extra && card.extra.count > 0;
  return (
    <>
      <div class="express-stats">
        {!!card.actions && (
          <Metric keyword="Action" label={card.actions + " point(s) d’action"}>
            <ActionPoint />
            {card.actions}
          </Metric>
        )}
        {!!card.reactions && (
          <Metric
            keyword="Réaction"
            label={card.reactions + " point(s) de réaction"}
          >
            <ReactionPoint />
            {card.reactions}
          </Metric>
        )}
        {!!card.fatigue && (
          <Metric keyword="Fatigue" label={card.fatigue + " fatigue"}>
            <i class="keyword-stat" data-stat="Fatigue" />
            {card.fatigue}
          </Metric>
        )}
        {card.usage && (
          <span
            class="express-usage"
            data-keyword-source={
              card.usage === "Sort puissant"
                ? "/regles/magie#sorts-puissants"
                : undefined
            }
          >
            {card.usage}
          </span>
        )}
        {card.range && (
          <Metric keyword="Portée" label={"Portée : " + card.range}>
            <LineIcon name="range" />
            {card.range}
          </Metric>
        )}
        {card.area && (
          <Metric keyword="Attaques de zone" label={"Zone : " + card.area}>
            <LineIcon name="zone" />
            {card.area}
          </Metric>
        )}
        {card.duration && (
          <Metric keyword="Tour" label={"Durée : " + card.duration}>
            <LineIcon name="turns" />
            {card.duration}
          </Metric>
        )}
        {(card.base !== undefined || hasExtra) && (
          <span class="express-roll">
            {card.base !== undefined && <Dice kind="base" count={card.base} />}
            {card.base !== undefined && hasExtra && (
              <span class="express-plus">+</span>
            )}
            {hasExtra && card.extra && (
              <Dice kind={card.extra.type} count={card.extra.count} />
            )}
          </span>
        )}
      </div>
      <div class="express-effects">
        {card.condition && (
          <p class="express-condition">{gameText(card.condition)}</p>
        )}
        {card.lines.map((line) => {
          const proc = /^(⚡+)\s*(.+)$/u.exec(line);
          if (!proc) return <p>{gameText(line)}</p>;
          const count = proc[1]!.length;
          return (
            <p class="express-proc">
              <span
                class="express-bolts"
                data-keyword="Éclairs"
                aria-label={count + (count === 1 ? " éclair" : " éclairs")}
              >
                {Array.from({ length: count }, () => (
                  <i class="bolt" aria-hidden="true" />
                ))}
              </span>
              <span>{gameText(proc[2]!)}</span>
            </p>
          );
        })}
        {card.outcomes?.length && (
          <dl class="express-outcomes">
            {card.outcomes.map(({ required, effect }) => (
              <div>
                <dt data-keyword="Réussite">
                  {required} {required > 1 ? "réussites" : "réussite"}
                </dt>
                <dd>{gameText(effect)}</dd>
              </div>
            ))}
          </dl>
        )}
        {card.notes?.map(({ label, text }) => (
          <div class="express-detail">
            <span class="express-label">{label}</span>
            <span>{gameText(text)}</span>
          </div>
        ))}
        {card.related && (
          <p>
            <span
              class="express-related"
              data-keyword-source={card.related.source}
            >
              {card.related.name}
            </span>
          </p>
        )}
      </div>
    </>
  );
}
