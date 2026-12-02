"use client";

import { m } from "framer-motion";
import { RELEASE_INFO } from "@/lib/tracks";
import { YouTubeBackdrop } from "./YouTubeBackdrop";

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroRelease() {
  return (
    <section className="relative min-h-[100svh] w-full bg-[#202020] text-[#F2F4F8] px-5 sm:px-12 py-7 sm:py-10 flex flex-col items-center justify-between overflow-hidden">
      {/* Direct YouTube Embed Background */}
      <YouTubeBackdrop />

      {/* Top Center Brand Name */}
      <div className="relative z-10 overflow-hidden py-1 px-2">
        <m.p
          initial={{ y: "115%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
          className="font-editorial text-base sm:text-xl tracking-wide text-[#F2F4F8]"
        >
          {RELEASE_INFO.brand}
        </m.p>
      </div>

      {/* Centered Release Heading (Exact Fixed Layout, No Circles) */}
      <div className="relative z-10 my-auto text-center flex flex-col items-center">
        <a
          href={RELEASE_INFO.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex flex-col items-center"
        >
          <h1>
            <span className="block overflow-hidden">
              <m.span
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.12,
                  ease: EASE_EDITORIAL,
                }}
                className="block font-display uppercase text-[13.5vw] sm:text-7xl md:text-8xl leading-[1.38] px-[0.08em] -mt-[0.04em] -mb-[0.42em] tracking-[-0.03em] whitespace-nowrap text-[#F2F4F8] group-hover:text-[#3E79EF] transition-colors duration-300 will-change-transform"
              >
                {RELEASE_INFO.songTitle}
              </m.span>
            </span>

            <span className="block overflow-hidden py-0.5 px-3">
              <m.span
                initial={{ y: "115%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.22,
                  ease: EASE_EDITORIAL,
                }}
                className="block font-editorial text-[8vw] sm:text-5xl md:text-6xl leading-[1.05] tracking-[-0.02em] text-[#F2F4F8]/90 will-change-transform"
              >
                is out
              </m.span>
            </span>
          </h1>
        </a>
      </div>

      {/* Bottom Spacer so Heading Sits True Visual Center */}
      <div aria-hidden="true" className="h-7" />
    </section>
  );
}
