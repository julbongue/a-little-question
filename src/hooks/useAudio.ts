import { useCallback, useEffect, useRef, useState } from "react";

const INITIAL_VOLUME = 0.45;

export interface AudioController {
  isPlaying: boolean;
  hasError: boolean;
  volume: number;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  setVolume: (value: number) => void;
}

/**
 * Cria um único elemento de áudio, limpa os recursos ao desmontar e
 * nunca tenta tocar antes de uma interação do utilizador.
 */
export function useAudio(source: string): AudioController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(() => source.length === 0);
  const [volume, setVolumeState] = useState(INITIAL_VOLUME);

  useEffect(() => {
    if (!source) {
      return;
    }

    const audio = new Audio(source);
    audio.loop = true;
    audio.preload = "metadata";
    audio.volume = INITIAL_VOLUME;
    audioRef.current = audio;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handlePause);
    audio.addEventListener("error", handleError);

    return () => {
      audio.pause();
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handlePause);
      audio.removeEventListener("error", handleError);
      audio.removeAttribute("src");
      audio.load();
      audioRef.current = null;
    };
  }, [source]);

  const play = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    const promise = audio.play();

    if (promise) {
      promise.catch(() => {
        // O browser pode bloquear a reprodução; os controlos continuam
        // disponíveis para o visitante tentar novamente.
        setIsPlaying(false);
      });
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      play();
    } else {
      pause();
    }
  }, [pause, play]);

  const setVolume = useCallback((value: number) => {
    const clamped = Math.min(1, Math.max(0, value));
    setVolumeState(clamped);

    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  return {
    isPlaying,
    hasError,
    volume,
    play,
    pause,
    toggle,
    setVolume,
  };
}
