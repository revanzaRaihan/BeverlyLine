"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PHRASE = "indie band reaching for the stars";
// 4 pairs (8 items) per half guarantees full coverage on ultrawide screens & seamless Blue/White alternation across the -50% loop seam
const PAIRS = [0, 1, 2, 3];

function PhraseSequence() {
  return (
    <div className="flex shrink-0 items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
      {PAIRS.map((pairIdx) => (
        <div
          key={pairIdx}
          className="flex shrink-0 items-center gap-8 sm:gap-12"
        >
          <span className="text-[#3E79EF]">{PHRASE}</span>
          <span className="text-[#F2F4F8]">{PHRASE}</span>
        </div>
      ))}
    </div>
  );
}

export function MarqueeSeparator() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Seamless -50% loop using modifiers wrap so positive & negative timeScale both wrap cleanly
      const loopTween = gsap.to(track, {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
        modifiers: {
          xPercent: gsap.utils.wrap(-50, 0),
        },
      });

      let settleCall: gsap.core.Tween | null = null;

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const dir = self.direction === -1 ? -1 : 1;
          const velocityBoost = Math.min(
            Math.abs(self.getVelocity()) / 700,
            3.2
          );

          gsap.to(loopTween, {
            timeScale: dir * (1 + velocityBoost),
            duration: 0.25,
            ease: "power2.out",
            overwrite: true,
          });

          settleCall?.kill();
          settleCall = gsap.delayedCall(0.18, () => {
            gsap.to(loopTween, {
              timeScale: dir,
              duration: 0.6,
              ease: "power2.out",
              overwrite: true,
            });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      role="region"
      aria-label={PHRASE}
      className="relative z-30 w-full bg-[#1C1C1C] border-y border-white/10 py-3.5 sm:py-4 overflow-hidden select-none"
    >
      <div
        ref={trackRef}
        aria-hidden="true"
        className="flex w-max font-editorial text-base sm:text-xl md:text-2xl leading-none tracking-[-0.02em] whitespace-nowrap will-change-transform"
      >
        <PhraseSequence />
        <PhraseSequence />
      </div>
    </div>
  );
}
