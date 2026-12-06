import { $, useCleanup } from "@gin-quin/voby";

/** Lit les pistes à la suite, en boucle. */
export function MusicPlayer({
  tracks,
  onPlayer,
}: {
  tracks: string[];
  onPlayer?: (player: HTMLAudioElement | undefined) => void;
}) {
  let audio: HTMLAudioElement;
  let track = 0;
  const playing = $(false);
  const volume = $(1);
  const progress = $(0);
  const error = $("");
  const playLabel = () =>
    playing() ? "Mettre la musique en pause" : "Lire la musique";
  const muteLabel = () => (volume() > 0 ? "Couper le son" : "Rétablir le son");

  function updateProgress() {
    progress(
      Number.isFinite(audio.duration) && audio.duration > 0
        ? audio.currentTime / audio.duration
        : 0,
    );
  }

  async function togglePlayback() {
    if (!audio.paused) return audio.pause();
    error("");
    try {
      await audio.play();
    } catch (cause) {
      if (!(cause instanceof DOMException && cause.name === "AbortError"))
        error("Lecture impossible.");
    }
  }

  useCleanup(() => {
    audio?.pause();
    onPlayer?.(undefined);
  });

  return (
    <div class="music-player">
      <audio
        class="music"
        loop={tracks.length === 1}
        preload="metadata"
        src={tracks[0]}
        ref={(element) => {
          audio = element;
          onPlayer?.(element);
        }}
        onPlay={() => {
          playing(true);
          // Une seule musique à la fois dans la page.
          for (const other of document.querySelectorAll("audio"))
            if (other !== audio) other.pause();
        }}
        onPause={() => playing(false)}
        onEnded={() => {
          track = (track + 1) % tracks.length;
          audio.src = tracks[track]!;
          audio.play().catch(() => playing(false));
        }}
        onDurationChange={updateProgress}
        onTimeUpdate={updateProgress}
        onVolumeChange={() => volume(audio.muted ? 0 : audio.volume)}
      />
      <div class="music-controls">
        <button
          class="music-play"
          type="button"
          aria-label={playLabel}
          title={playLabel}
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
            const audible = !audio.muted && audio.volume > 0;
            if (!audio.volume) audio.volume = 1;
            audio.muted = audible;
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
          aria-label="Volume de la musique"
          onInput={(event) => {
            audio.volume = event.currentTarget.valueAsNumber;
            audio.muted = false;
          }}
        />
      </div>
      <progress
        aria-label="Progression de la musique"
        max={1}
        value={progress}
      />
      <span class="music-error" role="status">
        {error}
      </span>
    </div>
  );
}
