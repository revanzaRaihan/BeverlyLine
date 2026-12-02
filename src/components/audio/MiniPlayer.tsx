"use client";

import { AnimatePresence, m } from "framer-motion";
import { useAudio } from "./AudioProvider";

export function MiniPlayer() {
  const { currentTrack, isPlaying, progress, toggleTrack, stop } = useAudio();

  return (
    <AnimatePresence>
      {currentTrack && (
        <m.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-4 bg-[#1C1C1C]/95 backdrop-blur-md text-[#F2F4F8] px-4 py-2.5 rounded-full shadow-2xl border border-white/15"
        >
          <button
            type="button"
            onClick={() => toggleTrack(currentTrack)}
            aria-label={isPlaying ? "Pause preview" : "Play preview"}
            className="w-7 h-7 flex items-center justify-center rounded-full bg-[#3E79EF] text-white text-xs cursor-pointer transition-transform duration-200 hover:scale-105"
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>

          <div className="min-w-[120px]">
            <div className="font-editorial text-sm leading-none tracking-wide">
              {currentTrack.title}
            </div>
            <div className="mt-1.5 h-[2px] w-full bg-white/15 overflow-hidden rounded-full">
              <div
                className="h-full w-full bg-[#3E79EF] origin-left will-change-transform"
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>

          <a
            href={currentTrack.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-editorial text-xs text-[#3E79EF] hover:opacity-80 transition-opacity underline underline-offset-4"
          >
            {currentTrack.platform}
          </a>

          <button
            type="button"
            onClick={stop}
            aria-label="Close player"
            className="w-6 h-6 flex items-center justify-center text-xs opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
          >
            ✕
          </button>
        </m.div>
      )}
    </AnimatePresence>
  );
}
