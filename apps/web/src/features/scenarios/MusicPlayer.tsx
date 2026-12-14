import { $, useCleanup, useEffect } from "@gin-quin/voby";
import { ambienceLoop } from "./ambience-loop";
import { mediaSeconds, playlistAt } from "./playlist";

let stopAudition: (() => void) | undefined;

export function stopSceneAudition() {
  stopAudition?.();
  stopAudition = undefined;
}

/**
 * Lit les pistes à la suite ; `repeat` : reprend à la première après la
 * dernière, sinon s’arrête. `autoplay` : démarre seul, par défaut dans l’aperçu.
 * `clock` : instant de la scène, en secondes ; la playlist s’y place à chaque
 * démarrage, comme si elle jouait depuis l’instant 0, et le suit avec `follow`.
 */
export function MusicPlayer({
  tracks,
  blocked,
  ambience = false,
  autoplay = !!blocked,
  repeat = true,
  clock,
  follow = false,
}: {
  tracks: string[];
  blocked?: () => boolean;
  ambience?: boolean;
  autoplay?: boolean;
  repeat?: boolean;
  clock?: () => number;
  follow?: boolean;
}) {
  const loop = ambience ? ambienceLoop(tracks[0]!) : undefined;
  const audio = ambience ? undefined : new Audio();
  const wanted = $(autoplay);
  const stop = () => wanted(false);
  let track = 0;
  const playing = $(false);
  const volume = $(ambience ? 0.45 : 1);
  let previousVolume = 1;
  const progress = $(0);
  const error = $("");
  const playLabel = () =>
    playing()
      ? ambience
        ? "Mettre l’ambiance en pause"
        : "Mettre la musique en pause"
      : ambience
        ? "Écouter l’ambiance"
        : "Lire la musique";
  const muteLabel = () => (volume() > 0 ? "Couper le son" : "Rétablir le son");

  if (audio) {
    audio.loop = repeat && tracks.length === 1;
    // Suivant une horloge, la piste se charge entière : se recaler est instantané.
    audio.preload = clock ? "auto" : "metadata";
    audio.src = tracks[0]!;
    audio.ontimeupdate = audio.ondurationchange = () => {
      progress(
        Number.isFinite(audio.duration) && audio.duration > 0
          ? audio.currentTime / audio.duration
          : 0,
      );
    };
  }
  const follows = !!clock && follow;
  const lengths =
    clock && audio
      ? Promise.all(
          tracks.map(async (track) => (await mediaSeconds(track)) ?? 0),
        )
      : undefined;
  /** Avance d’un recalage, apprise : le temps que la piste met à repartir. */
  let lead = 0;
  /** Place la playlist à l’horloge ; faux avant son début ou après sa fin. */
  async function place() {
    const known = await lengths!;
    // Un recalage en cours ne se relance pas : il ne rattraperait jamais l’horloge.
    if (audio!.seeking) return true;
    const spot = playlistAt(known, clock!(), repeat);
    if (!spot) return false;
    const start = (index: number) =>
      known.slice(0, index).reduce((sum, length) => sum + length, 0);
    const total = start(known.length);
    // Retard de la musique ; en boucle, la fin de la dernière piste touche le
    // début de la première.
    let late =
      start(spot.track) + spot.offset - start(track) - audio!.currentTime;
    if (repeat) late -= Math.round(late / total) * total;
    // Tolérance : recaler sans cesse ferait bégayer la musique.
    if (Math.abs(late) < 0.08) return true;
    // Petit écart en jouant : la latence du dernier recalage, rattrapée au
    // suivant ; un grand écart vient d’un saut de l’horloge.
    if (!audio!.paused && Math.abs(late) < 0.5)
      lead = Math.min(1, Math.max(0, lead + late));
    const target = playlistAt(known, clock!() + lead, repeat) ?? spot;
    if (target.track !== track) audio!.src = tracks[(track = target.track)]!;
    audio!.currentTime = target.offset;
    return true;
  }
  function togglePlayback() {
    error("");
    wanted(!wanted());
  }
  useEffect(() => {
    const value = volume();
    if (audio) audio.volume = value;
    loop?.setVolume(value);
  });
  useEffect(() => {
    if (!wanted() || blocked?.()) return;
    if (!blocked) {
      stopSceneAudition();
      stopAudition = stop;
    }
    const attempt = new AbortController();
    let timer: ReturnType<typeof setInterval> | undefined;
    /** `align` : se place d’abord à l’horloge. */
    async function play(align = !!clock) {
      try {
        if (loop) await loop.play(attempt.signal);
        else if (align && !(await place())) {
          audio!.pause();
          playing(false);
          return;
        } else if (attempt.signal.aborted) return;
        else await audio!.play();
        if (attempt.signal.aborted) return;
        playing(true);
        if (loop) timer = setInterval(() => progress(loop.progress()), 100);
      } catch {
        if (attempt.signal.aborted) return;
        wanted(false);
        error("Lecture impossible.");
      }
    }
    if (audio)
      audio.onended = () => {
        track = (track + 1) % tracks.length;
        audio.src = tracks[track]!;
        // Suivie, la playlist reprend si l’horloge revient en arrière.
        if (track === 0 && !repeat && !follows) wanted(false);
        else void play(follows);
      };
    void play();
    const follower = follows ? setInterval(() => void play(), 250) : undefined;
    return () => {
      attempt.abort();
      if (stopAudition === stop) stopAudition = undefined;
      clearInterval(timer);
      clearInterval(follower);
      loop?.pause();
      if (audio) {
        audio.onended = null;
        audio.pause();
      }
      playing(false);
    };
  });
  useCleanup(() => {
    loop?.dispose();
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
  });

  return (
    <div class="music-player">
      <div class="music-controls">
        <button
          class="music-play"
          type="button"
          aria-label={playLabel}
          title={playLabel}
          disabled={blocked}
          onClick={togglePlayback}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            {() =>
              playing() ? (
                <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
              ) : (
                <path d="M7 3.8 21 12 7 20.2z" />
              )
            }
          </svg>
        </button>
        <button
          type="button"
          class="music-volume"
          aria-label={muteLabel}
          title={muteLabel}
          onClick={() => {
            if (volume() > 0) {
              previousVolume = volume();
              volume(0);
            } else volume(previousVolume);
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 9h4l5-4v14l-5-4H3z" />
            {() =>
              volume() > 0 ? (
                <path d="M15.5 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />
              ) : (
                <path d="m16 9 5 6m0-6-5 6" />
              )
            }
          </svg>
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          aria-label={
            ambience ? "Volume de l’ambiance" : "Volume de la musique"
          }
          onInput={(event) => {
            volume(event.currentTarget.valueAsNumber);
          }}
        />
      </div>
      {audio ? (
        <input
          class="music-seek"
          type="range"
          min="0"
          max="1"
          step="any"
          value={progress}
          style={{ "--progress": () => `${progress() * 100}%` }}
          aria-label="Position dans la musique"
          disabled={follows}
          onInput={(event) => {
            if (Number.isFinite(audio.duration))
              audio.currentTime =
                event.currentTarget.valueAsNumber * audio.duration;
          }}
        />
      ) : (
        // ponytail: l’ambiance boucle sans couture, sa position n’a pas à se régler.
        <progress
          aria-label="Progression de l’ambiance"
          max={1}
          value={progress}
        />
      )}
      <span class="music-error" role="status">
        {error}
      </span>
    </div>
  );
}
