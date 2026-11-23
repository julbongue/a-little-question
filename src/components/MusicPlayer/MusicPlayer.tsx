import type { AudioController } from "../../hooks/useAudio";
import "./MusicPlayer.css";

interface MusicPlayerProps {
  audio: AudioController;
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8.5 5.6v12.8L18 12 8.5 5.6Z" fill="currentColor" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 5.5h3v13H8v-13Zm5 0h3v13h-3v-13Z"
        fill="currentColor"
      />
    </svg>
  );
}

function VolumeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 9.5h3l4-3.3v11.6l-4-3.3H5v-5Zm10.2-1.4a5.6 5.6 0 0 1 0 7.8m2.4-10.4a9 9 0 0 1 0 13"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function MusicPlayer({ audio }: MusicPlayerProps) {
  const { isPlaying, hasError, volume, toggle, setVolume } = audio;
  const status = hasError
    ? "Música indisponível"
    : isPlaying
      ? "A tocar"
      : "Em pausa";

  return (
    <div className="music-player" role="group" aria-label="Controlos de música">
      <button
        type="button"
        className="music-player__toggle"
        onClick={toggle}
        disabled={hasError}
        aria-label={isPlaying ? "Pausar música" : "Tocar música"}
        title={isPlaying ? "Pausar música" : "Tocar música"}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      <div className="music-player__meta">
        <span className="music-player__label">A nossa música</span>
        <span className="music-player__status" aria-live="polite">
          {status}
        </span>
      </div>

      <label className="music-player__volume">
        <span className="sr-only">Volume da música</span>
        <VolumeIcon />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
          disabled={hasError}
          aria-label="Volume da música"
        />
      </label>
    </div>
  );
}
