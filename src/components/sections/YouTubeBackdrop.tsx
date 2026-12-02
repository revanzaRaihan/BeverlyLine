"use client";

import { useRef } from "react";

export function YouTubeBackdrop() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleLoad = () => {
    // Nudge mobile browsers to start muted inline playback immediately
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: "mute", args: [] }),
      "*"
    );
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: "playVideo", args: [] }),
      "*"
    );
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#202020]"
    >
      {/* Mobile (<640px) overscales 16:9 to 245vh x 138vh to crop out baked widescreen letterbox bars so video fills 100% height; Desktop stays exact */}
      <div className="absolute top-1/2 left-1/2 w-[245vh] h-[138vh] sm:w-[177.78vh] sm:min-w-full sm:h-[56.25vw] sm:min-h-full max-w-none -translate-x-1/2 -translate-y-1/2 sm:scale-[1.06]">
        <iframe
          ref={iframeRef}
          onLoad={handleLoad}
          width="1337"
          height="752"
          src="https://www.youtube.com/embed/EOCWDRiuQRg?autoplay=1&mute=1&loop=1&playlist=EOCWDRiuQRg&controls=0&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&enablejsapi=1"
          title="BeverlyLine - Wasting Time (Official Music Video)"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="w-full h-full max-w-none border-0 pointer-events-none"
        />
      </div>

      {/* Darker atmospheric overlay for crisp centered text contrast */}
      <div className="absolute inset-0 bg-black/62" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#202020] to-transparent" />
    </div>
  );
}
