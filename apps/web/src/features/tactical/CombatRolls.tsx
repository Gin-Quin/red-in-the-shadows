import {
  $,
  untrack,
  useCleanup,
  useEffect,
  useMemo,
  type Observable,
} from "@gin-quin/voby";
import type { LogEntry } from "../../../../../packages/game/src/combat";
import type { createTray } from "@red/dice-3d/tray";
import { markings, maxDice, names } from "@red/dice-3d/rules";
import { gameText } from "../../components/game-text";

const preference = "red-in-the-shadows.dice-3d";
function initialPreference() {
  try {
    return localStorage.getItem(preference) !== "off";
  } catch {
    return true;
  }
}
export const diceEnabled = $(initialPreference());
export function toggleDice() {
  diceEnabled(!diceEnabled());
  try {
    localStorage.setItem(preference, diceEnabled() ? "on" : "off");
  } catch {
    /* Préférence en mémoire si le stockage est indisponible. */
  }
}

export function CombatRolls({ rolls }: { rolls: Observable<LogEntry[]> }) {
  useEffect(() => {
    if (!diceEnabled()) rolls([]);
  });
  const current = useMemo(() => (diceEnabled() ? rolls()[0] : undefined));
  return () => {
    const entry = current();
    if (!entry) return null;
    return untrack(() => (
      <RollOverlay
        entry={entry}
        onDone={() => {
          rolls((queue) => (queue[0] === entry ? queue.slice(1) : queue));
        }}
      />
    ));
  };
}

function RollOverlay({
  entry,
  onDone,
}: {
  entry: LogEntry;
  onDone: () => void;
}) {
  const roll = entry.roll!;
  const pools = entry.dice!;
  const dice = pools.flatMap(({ kind, faces }) =>
    faces.map((face) => ({ kind, face })),
  );
  const threshold = pools.find((pool) => pool.kind === "base")?.threshold ?? 4;
  const settled = $(false),
    symbolsOnly = $(false);
  const offset = $(0);
  const group = () => dice.slice(offset(), offset() + maxDice);
  let tray: ReturnType<typeof createTray> | undefined,
    disposed = false;
  let timeout: ReturnType<typeof setTimeout>;
  function reveal() {
    settled(true);
    timeout = setTimeout(
      onDone,
      Math.min(6500, 2800 + roll.details.length * 350),
    );
  }
  useCleanup(() => {
    disposed = true;
    clearTimeout(timeout);
    tray?.dispose();
  });
  async function mount(host: HTMLElement) {
    try {
      const { createTray } = await import("@red/dice-3d/tray");
      if (disposed || settled()) return;
      tray = createTray(host);
      function animate() {
        if (disposed || settled()) return;
        tray!.show(group(), threshold, true, () => {
          if (offset() + maxDice >= dice.length) {
            reveal();
            return;
          }
          offset(offset() + maxDice);
          queueMicrotask(animate);
        });
      }
      animate();
    } catch {
      if (disposed) return;
      symbolsOnly(true);
      reveal();
    }
  }
  return (
    <section class="combat-roll" aria-label="Lancer de combat">
      <header class="combat-roll-action">
        <h2>{roll.action}</h2>
        {dice.length > maxDice && (
          <small>
            {() =>
              `Dés ${offset() + 1}–${Math.min(dice.length, offset() + maxDice)} sur ${dice.length}`
            }
          </small>
        )}
      </header>
      <div class="combat-roll-tray" ref={mount} aria-hidden="true" />
      {() =>
        symbolsOnly() && (
          <div class="combat-roll-faces">
            {dice.map(({ kind, face }) => {
              const { mark, count } = markings(kind, face, threshold);
              return (
                <span class={"die die-" + kind} title={names[kind]}>
                  {mark === "blank" ? (
                    "–"
                  ) : mark === "fatigue" ? (
                    <span data-resource="fatigue">−1 fatigue</span>
                  ) : (
                    gameText((mark === "success" ? "◆" : "⚡").repeat(count))
                  )}
                </span>
              );
            })}
          </div>
        )
      }
      <div
        class="combat-roll-outcome"
        role="status"
        aria-label={roll.action}
        aria-atomic="true"
      >
        {() =>
          settled() ? (
            <>
              <strong data-hit={entry.strike?.hit?.toString()}>
                {gameText(roll.result)}
              </strong>
              <ul>
                {roll.details.map((line) => (
                  <li>{gameText(line)}</li>
                ))}
              </ul>
            </>
          ) : (
            <span>Les dés roulent…</span>
          )
        }
      </div>
    </section>
  );
}
