import { $, For, render, useCleanup, useEffect } from "@gin-quin/voby";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/chakra-petch/400.css";
import "./style.css";
import sheets from "../../../../../content/rulebook/spell-icons.json";
import {
  gameIds,
  games,
  library,
  sourceGame,
  type Game,
  type Track,
} from "./library";
import { renderTrack } from "./render-track";

function artwork(id: string) {
  const sheet = sheets.find((sheet) => sheet.ids.includes(id));
  if (!sheet) return {};
  const index = sheet.ids.indexOf(id);
  return {
    backgroundImage: `url("/regles/images/${sheet.file}")`,
    backgroundSize: `${sheet.columns * 100}% ${sheet.rows * 100}%`,
    backgroundPosition: `${((index % sheet.columns) * 100) / (sheet.columns - 1)}% ${(Math.floor(index / sheet.columns) * 100) / (sheet.rows - 1)}%`,
  };
}

function drawWave(canvas: HTMLCanvasElement, buffer?: AudioBuffer) {
  const ratio = window.devicePixelRatio || 1;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  canvas.width = Math.round(w * ratio);
  canvas.height = Math.round(h * ratio);
  const c = canvas.getContext("2d");
  if (!c || !buffer || !w || !h) return;
  c.scale(ratio, ratio);
  c.fillStyle = getComputedStyle(canvas).color;
  const left = buffer.getChannelData(0),
    right = buffer.getChannelData(1);
  const bars = Math.max(1, Math.floor(w / 4));
  for (let i = 0; i < bars; i++) {
    let peak = 0;
    for (
      let j = Math.floor((i * left.length) / bars);
      j < Math.floor(((i + 1) * left.length) / bars);
      j++
    )
      peak = Math.max(peak, Math.abs(left[j]!), Math.abs(right[j]!));
    const height = Math.min(h - 2, Math.max(1, peak * h * 5));
    c.fillRect(
      (i * w) / bars,
      (h - height) / 2,
      Math.max(1, w / bars - 1),
      height,
    );
  }
}
function sourceName(track: Track) {
  return [...new Set(track.parts.map((p) => games[sourceGame(p.sound)]))].join(
    " + ",
  );
}
const time = (duration: number) =>
  duration.toLocaleString("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + " s";

function Page({ game }: { game: Game }) {
  const lists = library(game);
  const mode = $<keyof typeof lists>("complete");
  const selected = $(lists.complete[0]!);
  const audio = $<AudioBuffer>();
  const playing = $(false),
    loop = $(false),
    volume = $(100),
    progress = $(0),
    error = $("");
  let context: AudioContext | undefined,
    level: GainNode | undefined,
    voice: AudioBufferSourceNode | undefined;
  let revision = 0,
    frame = 0,
    canvas: HTMLCanvasElement;
  const cache = new Map<Track, Promise<AudioBuffer>>();
  function stop() {
    ++revision;
    cancelAnimationFrame(frame);
    if (voice) {
      voice.onended = null;
      voice.stop();
      voice.disconnect();
      voice = undefined;
    }
    playing(false);
    progress(0);
  }
  async function choose(track: Track, listen: boolean) {
    stop();
    const current = revision;
    const different = selected() !== track;
    selected(track);
    if (different) audio(undefined);
    error("");
    try {
      let resumed: Promise<void> | undefined;
      if (listen) {
        context ??= new AudioContext();
        if (!level) {
          level = context.createGain();
          level.connect(context.destination);
        }
        level.gain.value = volume() / 100;
        resumed = context.resume();
      }
      let pending = cache.get(track);
      if (!pending) {
        pending = renderTrack(track).catch((cause) => {
          cache.delete(track);
          throw cause;
        });
        cache.set(track, pending);
      }
      const [buffer] = await Promise.all([pending, resumed]);
      if (current !== revision) return;
      audio(buffer);
      if (!listen || !context || !level) return;
      const ctx = context;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = loop();
      source.connect(level);
      voice = source;
      const start = ctx.currentTime;
      source.onended = () => {
        if (voice !== source) return;
        voice = undefined;
        source.disconnect();
        cancelAnimationFrame(frame);
        playing(false);
        progress(1);
      };
      source.start();
      playing(true);
      function tick() {
        if (voice !== source) return;
        const elapsed = (ctx.currentTime - start) / buffer.duration;
        progress(source.loop ? elapsed % 1 : Math.min(1, elapsed));
        frame = requestAnimationFrame(tick);
      }
      tick();
    } catch {
      if (current === revision)
        error("Lecture impossible. Réessaie avec le bouton de lecture.");
    }
  }
  function toggle(track: Track) {
    if (selected() === track && playing()) stop();
    else void choose(track, true);
  }
  function switchMode(next: keyof typeof lists) {
    if (mode() === next) return;
    mode(next);
    void choose(lists[next][0]!, false);
  }
  useEffect(() => {
    const buffer = audio();
    if (!canvas) return;
    const update = () => drawWave(canvas, buffer);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(canvas);
    return () => observer.disconnect();
  });
  const clean = () => {
    stop();
    if (context) void context.close();
    context = undefined;
    level = undefined;
  };
  window.addEventListener("pagehide", clean);
  useCleanup(() => {
    window.removeEventListener("pagehide", clean);
    clean();
  });
  void choose(selected(), false);
  const title = games[game];
  document.title = title + " · Écoute des sorts";
  return (
    <div class="shell" data-game={game}>
      <header class="mast">
        <span class="brand">Red in the Shadows</span>
        <nav aria-label="Banques audio">
          {gameIds.map((g) => (
            <a
              href={"/ecoute/" + g}
              aria-current={game === g ? "page" : undefined}
            >
              {g === "wesnoth" ? "Wesnoth" : games[g]}
            </a>
          ))}
        </nav>
      </header>
      <section class="intro">
        <p>Écoute des sorts</p>
        <h1>{title}</h1>
        <span>
          {
            {
              flare: "Empyrean Campaign · Version 1.14",
              freedroid: "Version 1.0 · Effets électroniques",
              wesnoth: "Version 1.18.6 · Magie de combat",
            }[game]
          }
        </span>
      </section>
      <section class="player" aria-label="Lecteur">
        <div
          class="cover"
          aria-hidden="true"
          style={() => artwork(selected().art)}
        ></div>
        <div class="deck">
          <div class="trackhead">
            <div>
              <p>{() => sourceName(selected())}</p>
              <h2>{() => selected().name}</h2>
            </div>
            <span class="duration">
              {() => (audio() ? time(audio()!.duration) : "…")}
            </span>
          </div>
          <div class="wave" aria-hidden="true">
            <canvas
              ref={(el) => {
                canvas = el;
                drawWave(el, audio());
              }}
            ></canvas>
            <i style={() => ({ left: progress() * 100 + "%" })}></i>
          </div>
          <div class="controls">
            <button
              type="button"
              class="listen"
              onClick={() => toggle(selected())}
            >
              <b aria-hidden="true">{() => (playing() ? "■" : "▶")}</b>{" "}
              {() => (playing() ? "Arrêter" : "Écouter")}
            </button>
            <label>
              <input
                type="checkbox"
                checked={loop}
                onChange={(e) => {
                  loop(e.currentTarget.checked);
                  if (voice) voice.loop = loop();
                }}
              />{" "}
              En boucle
            </label>
            <label class="volume">
              Volume{" "}
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={volume}
                onInput={(e) => {
                  volume(e.currentTarget.valueAsNumber);
                  if (level) level.gain.value = volume() / 100;
                }}
              />
              <output>{() => volume() + " %"}</output>
            </label>
          </div>
          <span class="error" role="status">
            {error}
          </span>
        </div>
      </section>
      <section class="collection" aria-label="Pistes à écouter">
        <div class="filters" role="group" aria-label="Type d’écoute">
          {(
            [
              ["complete", "Sorts complets"],
              ["isolated", "Sons isolés"],
            ] as const
          ).map(([key, label]) => (
            <button
              type="button"
              aria-pressed={() => mode() === key}
              onClick={() => switchMode(key)}
            >
              {label} <small>{lists[key].length}</small>
            </button>
          ))}
        </div>
        <div class="tracks">
          <For values={() => lists[mode()]}>
            {(t) => (
              <button
                type="button"
                class="track"
                data-current={() => (selected() === t ? "true" : undefined)}
                aria-label={() =>
                  (playing() && selected() === t ? "Arrêter " : "Écouter ") +
                  t.name
                }
                onClick={() => toggle(t)}
              >
                <span
                  class="thumb"
                  aria-hidden="true"
                  style={artwork(t.art)}
                ></span>
                <span class="tracktext">
                  <strong>{t.name}</strong>
                  <small>{sourceName(t)}</small>
                </span>
                <span class="play-icon" aria-hidden="true">
                  {() => (playing() && selected() === t ? "■" : "▶")}
                </span>
              </button>
            )}
          </For>
        </div>
      </section>
      <footer>
        <span>100 % correspond au volume de la table.</span>
        <a href="/credits/sons-des-sorts.txt">Crédits et licences ↗</a>
      </footer>
    </div>
  );
}
render(
  <Page
    game={
      gameIds.find((id) => location.pathname === "/ecoute/" + id) ?? "flare"
    }
  />,
  document.getElementById("app")!,
);
