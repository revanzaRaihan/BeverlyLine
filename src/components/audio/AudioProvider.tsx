"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Howl } from "howler";
import { TRACKS, type Track } from "@/lib/tracks";

interface AudioContextValue {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number;
  toggleTrack: (track: Track) => void;
  preloadTrack: (track: Track) => void;
  stop: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const howlsRef = useRef<Record<string, Howl>>({});
  const activeHowlRef = useRef<Howl | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopProgressLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startProgressLoop = useCallback(() => {
    stopProgressLoop();
    const tick = () => {
      const howl = activeHowlRef.current;
      if (howl && howl.playing()) {
        const seek = (howl.seek() as number) || 0;
        const duration = howl.duration() || 15;
        setProgress(Math.min(1, Math.max(0, seek / duration)));
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [stopProgressLoop]);

  const getOrCreateHowl = useCallback(
    (track: Track) => {
      if (!howlsRef.current[track.id]) {
        howlsRef.current[track.id] = new Howl({
          src: [track.src],
          preload: false,
          volume: 0.8,
          onplay: () => {
            setIsPlaying(true);
            startProgressLoop();
          },
          onpause: () => {
            setIsPlaying(false);
            stopProgressLoop();
          },
          onstop: () => {
            setIsPlaying(false);
            setProgress(0);
            stopProgressLoop();
          },
          onend: () => {
            setIsPlaying(false);
            setProgress(0);
            stopProgressLoop();
          },
        });
      }
      return howlsRef.current[track.id];
    },
    [startProgressLoop, stopProgressLoop]
  );

  const preloadTrack = useCallback(
    (track: Track) => {
      const howl = getOrCreateHowl(track);
      if (howl.state() === "unloaded") {
        howl.load();
      }
    },
    [getOrCreateHowl]
  );

  const toggleTrack = useCallback(
    (track: Track) => {
      const target = getOrCreateHowl(track);

      if (currentTrack?.id === track.id) {
        if (target.playing()) {
          target.pause();
        } else {
          if (target.state() === "unloaded") target.load();
          target.play();
        }
        return;
      }

      if (activeHowlRef.current && activeHowlRef.current !== target) {
        activeHowlRef.current.stop();
      }

      activeHowlRef.current = target;
      setCurrentTrack(track);
      setProgress(0);

      if (target.state() === "unloaded") {
        target.load();
      }
      target.volume(0);
      target.play();
      target.fade(0, 0.8, 350);
    },
    [currentTrack, getOrCreateHowl]
  );

  const stop = useCallback(() => {
    if (activeHowlRef.current) {
      activeHowlRef.current.stop();
      activeHowlRef.current = null;
    }
    setCurrentTrack(null);
    setIsPlaying(false);
    setProgress(0);
    stopProgressLoop();
  }, [stopProgressLoop]);

  useEffect(() => {
    const howls = howlsRef.current;
    return () => {
      stopProgressLoop();
      Object.values(howls).forEach((h) => h.unload());
    };
  }, [stopProgressLoop]);

  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        isPlaying,
        progress,
        toggleTrack,
        preloadTrack,
        stop,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return ctx;
}

export { TRACKS };
