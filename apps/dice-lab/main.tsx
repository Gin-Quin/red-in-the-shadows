import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/chakra-petch/400.css";
import "@fontsource/chakra-petch/600.css";
import { $, render, useCleanup } from "@gin-quin/voby";
import { engrave, symbols } from "@red/dice-3d/art";
import {
  draw,
  kinds,
  markings,
  maxDice,
  names,
  totals,
  type Dice,
  type Kind,
  type Mark,
  type Pool,
} from "@red/dice-3d/rules";
import { createTray } from "@red/dice-3d/tray";
import "./style.css";

const lines = {
  cube: "m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10",
  sliders: "M3 6h6m4 0h8M3 12h12m4 0h2M3 18h3m4 0h11M9 3v6m6 0v6m-9 0v6",
  book: "M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3Zm9 2v15",
  journal: "M4 3h16v18H4Zm4 5h8m-8 4h8m-8 4h5",
  roll: "m7 6 5-3 7 4v8l-7 4-7-4V9m0-2 7 4 7-4m-7 4v8M2 12h2m-3 4h3m-1 4h4",
  cross: "M5 5l14 14m0-14L5 19",
  stack: "m3 8 9-5 9 5-9 5Zm0 5 9 5 9-5m-18 5 9 5 9-5",
};
function Icon({ name }: { name: keyof typeof lines }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d={lines[name]} />
    </svg>
  );
}
function Glyph({ mark }: { mark: Mark }) {
  return (
    <svg
      class="glyph"
      data-resource={mark === "fatigue" ? "fatigue" : undefined}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path fill="currentColor" fill-rule="evenodd" d={symbols[mark]} />
    </svg>
  );
}
const measures = ["success", "bolt", "fatigue"] as const;
const labels = {
  success: "Succès",
  bolt: "Éclairs",
  fatigue: "Fatigue perdue",
};
const descriptions = {
  base: "Succès",
  effects: "Éclairs",
  power: "Éclairs et fatigue",
};
type Entry = {
  id: number;
  pool: Pool;
  threshold: number;
  result: ReturnType<typeof totals>;
};
function App() {
  const pool = $<Pool>({ base: 3, effects: 2, power: 1 });
  const threshold = $(4),
    busy = $(false),
    entries = $<Entry[]>([]),
    active = $<Entry | null>(null);
  const number = () => kinds.reduce((s, k) => s + pool()[k], 0);
  const fallback = $<Dice>([]),
    noWebGL = $(false);
  let tray: ReturnType<typeof createTray> | undefined,
    guide: HTMLDialogElement | undefined;
  let board: HTMLElement | undefined;
  let id = 0;
  function preview() {
    active(null);
    const sample = [4, 6, 2, 5, 6, 1];
    let i = 0;
    const dice = draw(pool(), () => sample[i++ % sample.length]!);
    tray?.show(dice, threshold(), false);
    fallback(dice);
  }
  function change(k: Kind, delta: number) {
    if (busy() || pool()[k] + delta < 0 || (delta > 0 && number() >= maxDice))
      return;
    pool({ ...pool(), [k]: pool()[k] + delta });
    preview();
  }
  function launch() {
    if (busy() || !number()) return;
    if (board && board.getBoundingClientRect().top < 0)
      board.scrollIntoView({ block: "start", behavior: "instant" });
    busy(true);
    active(null);
    const dice = draw(pool()),
      entry = {
        id: ++id,
        pool: { ...pool() },
        threshold: threshold(),
        result: totals(dice, threshold()),
      };
    function rest() {
      busy(false);
      active(entry);
      entries([entry, ...entries()].slice(0, 12));
      fallback(dice);
    }
    if (tray) tray.show(dice, entry.threshold, true, rest);
    else rest();
  }
  useCleanup(() => tray?.dispose());
  return (
    <>
      <header class="mast">
        <div class="mast-inner">
          <div class="brand">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path
                fill="currentColor"
                d="M5 5h28l-5 6H14l-3 5h14l-5 6h-5l11 12h-9L5 21l4-7H1Zm24 11h7l-6 10-4-4Z"
              />
            </svg>
            <span>RED IN THE SHADOWS</span>
          </div>
          <span class="mast-slash">/</span>
          <span class="suite">Outils de table</span>
          <button class="guide" onClick={() => guide?.showModal()}>
            <Icon name="book" />
            Guide des faces
          </button>
        </div>
      </header>
      <main>
        <div class="intro">
          <div class="kicker">
            <i /> LABORATOIRE DE SIMULATION
          </div>
          <h1>
            Console de dés<span>.</span>
          </h1>
        </div>
        <div class="workspace">
          <section
            class="panel board"
            ref={(el: HTMLElement) => {
              board = el;
            }}
          >
            <div class="panel-head">
              <h2>
                <Icon name="stack" />
                Plateau 3D
              </h2>
              <span class="status">
                <i />
                {() =>
                  busy()
                    ? "En mouvement"
                    : active()
                      ? "Jet résolu"
                      : number()
                        ? "Prêt au lancer"
                        : "Réserve vide"
                }
              </span>
            </div>
            <div
              class={() =>
                active()?.result.success ? "surface revealed" : "surface"
              }
            >
              <canvas class="contours" aria-hidden="true" ref={engrave} />
              <div class="sight" aria-hidden="true"></div>
              <div class="ticks" aria-hidden="true"></div>
              <div
                class="scene"
                aria-hidden="true"
                ref={(el: HTMLElement) => {
                  try {
                    tray = createTray(el);
                  } catch {
                    noWebGL(true);
                  }
                  preview();
                }}
              />

              {() =>
                noWebGL() && (
                  <div class="fallback">
                    <span>Vue symbolique · 3D indisponible</span>
                    <div>
                      {fallback().map(({ kind, face }) => {
                        const { mark, count } = markings(
                          kind,
                          face,
                          threshold(),
                        );
                        return (
                          <b class={kind}>
                            {Array.from({ length: Math.max(1, count) }, () => (
                              <Glyph mark={mark} />
                            ))}
                          </b>
                        );
                      })}
                    </div>
                  </div>
                )
              }
              {() =>
                !number() && (
                  <span class="empty-tray">Ajoutez un dé à la réserve.</span>
                )
              }
              <span class="tray-label">
                <i /> {() => number()} {() => (number() > 1 ? "DÉS" : "DÉ")} SUR
                LE PLATEAU
              </span>
            </div>
            <div class="metrics" aria-live="polite" aria-atomic="true">
              {measures.map((mark) => (
                <div class={"metric " + mark}>
                  <div class="metric-icon">
                    <Glyph mark={mark} />
                  </div>
                  <div>
                    <strong>{() => active()?.result[mark] ?? "—"}</strong>
                    <span>{labels[mark]}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section class="panel config">
            <div class="panel-head">
              <h2>
                <Icon name="sliders" />
                Réserve de dés
              </h2>
            </div>
            <div class="settings">
              <div class="pools">
                {kinds.map((k) => (
                  <div class="pool">
                    <div class={"token " + k}>
                      <Icon name="cube" />
                    </div>
                    <div class="pool-name">
                      <b>{names[k]}</b>
                      <span>{descriptions[k]}</span>
                    </div>
                    <div class="step">
                      <button
                        aria-label={"Retirer un dé · " + names[k]}
                        disabled={() => busy() || pool()[k] === 0}
                        onClick={() => change(k, -1)}
                      >
                        −
                      </button>
                      <output>{() => pool()[k]}</output>
                      <button
                        aria-label={"Ajouter un dé · " + names[k]}
                        disabled={() => busy() || number() >= maxDice}
                        onClick={() => change(k, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <fieldset>
                <legend>Seuil de réussite</legend>
                <div class="thresholds">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <button
                      aria-pressed={() => threshold() === n}
                      disabled={busy}
                      onClick={() => {
                        threshold(n);
                        preview();
                      }}
                    >
                      {n}+
                    </button>
                  ))}
                </div>
                <p>S’applique aux dés de base.</p>
              </fieldset>
              <button
                class="launch"
                onClick={launch}
                disabled={() => busy() || !number()}
              >
                <Icon name="roll" />
                {() => (busy() ? "Lancer en cours…" : "Lancer les dés")}
                <span aria-hidden="true">↗</span>
              </button>
            </div>
          </section>
        </div>
        <section class="panel history">
          <div class="panel-head">
            <h2>
              <Icon name="journal" />
              Journal des lancers
            </h2>
            <span class="hist-count">{() => entries().length} / 12</span>
          </div>
          {() =>
            entries().length ? (
              <ol>
                {entries().map((entry) => (
                  <li>
                    <b>Jet {String(entry.id).padStart(2, "0")}</b>
                    <span class="entry-pool">
                      {kinds
                        .filter((k) => entry.pool[k])
                        .map((k) => (
                          <span class={k}>
                            {entry.pool[k]}{" "}
                            {k === "base"
                              ? "base"
                              : k === "effects"
                                ? "effets"
                                : "pouvoir"}
                          </span>
                        ))}
                    </span>
                    <span class="entry-threshold">
                      Seuil {entry.threshold}+
                    </span>
                    <span class="entry-count">
                      {measures.map((m) => (
                        <span
                          class={m}
                          aria-label={labels[m] + " " + entry.result[m]}
                        >
                          <Glyph mark={m} />
                          {entry.result[m]}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p class="history-empty">Aucun lancer pour le moment.</p>
            )
          }
        </section>
      </main>
      <dialog
        aria-labelledby="guide-title"
        ref={(el: HTMLDialogElement) => {
          guide = el;
        }}
      >
        <div class="panel-head">
          <h2 id="guide-title">
            <Icon name="book" />
            Guide des faces
          </h2>
          <button
            class="close"
            aria-label="Fermer"
            onClick={() => guide?.close()}
          >
            <Icon name="cross" />
          </button>
        </div>
        <div class="guide-body">
          <p>
            Chaque symbole compte une fois. Lisez la face du dessus à l’arrêt du
            dé.
          </p>
          {kinds.map((k) => (
            <section>
              <h3 class={k}>{names[k]}</h3>
              <div class="face-strip">
                {[1, 2, 3, 4, 5, 6].map((f) => (
                  <div class={"tile " + k}>
                    {() => {
                      const { mark, count } = markings(k, f, threshold());
                      return Array.from({ length: Math.max(1, count) }, () => (
                        <Glyph mark={mark} />
                      ));
                    }}
                  </div>
                ))}
              </div>
              <p>
                {() =>
                  k === "base"
                    ? "Au seuil de " +
                      threshold() +
                      "+, chaque face qui atteint le seuil donne un succès. Le six en donne deux."
                    : k === "effects"
                      ? "Quatre et cinq donnent un éclair, six en donne deux."
                      : "Mêmes éclairs que les dés d’effets. La face au symbole de batterie coûte un point de fatigue."
                }
              </p>
            </section>
          ))}
          <p class="guide-note">
            Le tiret indique une face sans résultat. Le plateau compte les
            éclairs obtenus. En combat, une attaque sans succès perd ses
            éclairs.
          </p>
        </div>
      </dialog>
    </>
  );
}
render(<App />, document.getElementById("app")!);
