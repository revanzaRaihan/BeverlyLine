"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BAND_GALLERY = [
  { src: "/images/band-1.jpg", alt: "BeverlyLine 01" },
  { src: "/images/band-2.jpg", alt: "BeverlyLine 02" },
  { src: "/images/band-3.jpg", alt: "BeverlyLine 03" },
  { src: "/images/band-4.jpg", alt: "BeverlyLine 04" },
  { src: "/images/band-5.jpg", alt: "BeverlyLine 05" },
  { src: "/images/band-6.jpg", alt: "BeverlyLine 06" },
  { src: "/images/band-7.jpg", alt: "BeverlyLine 07" },
  { src: "/images/band-8.jpg", alt: "BeverlyLine 08" },
  { src: "/images/band-9.jpg", alt: "BeverlyLine 09" },
];

const FLICKER_ORDER = [4, 0, 7, 2, 8, 1, 5, 3, 6];

function JaggedStar({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      fill="none"
      className={className}
    >
      <path
        d="M12 8 L108 118 L152 36 L138 124 L228 96 L150 144 L214 206 L124 156 L42 216 L96 140 Z"
        fill="#3E79EF"
      />
    </svg>
  );
}

function AbstractLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="none"
      className={className}
    >
      <path
        d="M-80 180 C 220 40, 460 390, 820 210 C 1090 75, 1280 260, 1520 120"
        stroke="rgba(242,244,248,0.09)"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M-60 640 C 260 480, 520 790, 910 540 C 1180 370, 1340 580, 1540 430"
        stroke="rgba(242,244,248,0.08)"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M180 -60 C 310 260, 120 560, 490 960"
        stroke="rgba(242,244,248,0.07)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M-40 410 C 340 290, 620 120, 980 340 C 1220 485, 1360 310, 1520 250"
        stroke="rgba(62,121,239,0.24)"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M1140 -50 C 980 240, 1280 520, 860 960"
        stroke="rgba(62,121,239,0.18)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M-100 840 C 320 710, 740 890, 1500 660"
        stroke="rgba(242,244,248,0.06)"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function BandBio() {
  const sectionRef = useRef<HTMLElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const linesRef = useRef<HTMLDivElement>(null);
  const starTopRef = useRef<HTMLDivElement>(null);
  const starSmallRef = useRef<HTMLDivElement>(null);
  const starBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tiles = tileRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!tiles.length) return;

      const litState = new Array(tiles.length).fill(false);

      gsap.set(tiles, { opacity: 0 });

      const flickerOn = (el: HTMLDivElement) => {
        gsap.killTweensOf(el);
        gsap
          .timeline()
          .to(el, { opacity: 0.85, duration: 0.045, ease: "none" })
          .to(el, { opacity: 0.12, duration: 0.04, ease: "none" })
          .to(el, { opacity: 1, duration: 0.055, ease: "none" })
          .to(el, { opacity: 0.25, duration: 0.045, ease: "none" })
          .to(el, { opacity: 1, duration: 0.07, ease: "none" });
      };

      const flickerOff = (el: HTMLDivElement) => {
        gsap.killTweensOf(el);
        gsap
          .timeline()
          .to(el, { opacity: 0.2, duration: 0.04, ease: "none" })
          .to(el, { opacity: 0.65, duration: 0.035, ease: "none" })
          .to(el, { opacity: 0, duration: 0.06, ease: "none" });
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const targetCount = Math.round(self.progress * FLICKER_ORDER.length);

          FLICKER_ORDER.forEach((tileIdx, step) => {
            const el = tiles[tileIdx];
            if (!el) return;

            const shouldBeLit = step < targetCount;
            if (shouldBeLit && !litState[tileIdx]) {
              litState[tileIdx] = true;
              flickerOn(el);
            } else if (!shouldBeLit && litState[tileIdx]) {
              litState[tileIdx] = false;
              flickerOff(el);
            }
          });
        },
      });

      gsap.to(linesRef.current, {
        x: -28,
        y: -16,
        scale: 1.03,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.to(starTopRef.current, {
        rotation: 22,
        y: -18,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to(starSmallRef.current, {
        rotation: -35,
        y: 12,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to(starBottomRef.current, {
        rotation: -18,
        y: -24,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[220vh] w-full bg-[#202020] text-[#F2F4F8]"
    >
      <div className="sticky top-0 h-[100svh] sm:h-screen w-full overflow-hidden flex items-center justify-center px-3.5 sm:px-12 md:px-20 py-6 sm:py-14">
        {/* Abstract Background Lines */}
        <div
          ref={linesRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 z-0 will-change-transform"
        >
          <AbstractLines className="h-full w-full" />
        </div>

        {/* Centered 3x3 Photo Grid (Square-proportioned on mobile so faces aren't squished & text has breathing room above/below) */}
        <div className="relative z-10 w-full max-w-6xl aspect-[4/4.3] max-h-[50svh] sm:aspect-auto sm:max-h-none sm:h-[82vh] grid grid-cols-3 grid-rows-3 rounded-xl sm:rounded-2xl bg-[#161616] overflow-hidden">
          {BAND_GALLERY.map((photo, i) => (
            <div
              key={photo.src}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              className="relative w-full h-full rounded-lg sm:rounded-2xl border border-white/20 bg-[#161616] overflow-hidden will-change-[opacity]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority={i < 3}
                sizes="(max-width: 768px) 33vw, 30vw"
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>

        {/* Top-Left Giant Jagged Star */}
        <div
          ref={starTopRef}
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -left-5 sm:-top-8 sm:left-0 z-20 w-[34vw] sm:w-[38vw] md:w-[34vw] max-w-[490px] will-change-transform"
        >
          <JaggedStar className="w-full h-auto" />
        </div>

        {/* Small Accent Jagged Star */}
        <div
          ref={starSmallRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-[15%] left-4 sm:top-auto sm:bottom-16 sm:left-20 md:left-28 z-20 w-12 sm:w-28 md:w-32 will-change-transform"
        >
          <JaggedStar className="w-full h-auto -rotate-12" />
        </div>

        {/* Bottom-Right Giant Jagged Star */}
        <div
          ref={starBottomRef}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 -right-6 sm:-bottom-20 sm:-right-12 z-20 w-[36vw] sm:w-[32vw] md:w-[28vw] max-w-[420px] will-change-transform"
        >
          <JaggedStar className="w-full h-auto rotate-[140deg]" />
        </div>

        {/* Top-Right: Who Are We (Pulled closer to center on mobile) */}
        <div className="pointer-events-none absolute top-[13svh] sm:top-20 right-5 sm:right-8 md:right-12 z-30 max-w-[80vw] sm:max-w-md md:max-w-lg text-right space-y-1 sm:space-y-2 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
          <span className="block font-editorial text-lg sm:text-2xl md:text-3xl leading-none tracking-[-0.025em] text-[#F2F4F8]">
            who are we
          </span>
          <p className="font-editorial text-xs sm:text-base md:text-lg leading-[1.3] sm:leading-[1.32] text-[#F2F4F8]/90">
            Formed in June 2019 in Semarang by college friends playing campus
            events, BeverlyLine is an indie alternative-pop quintet blending
            guitar-driven melodies with dreamy shoegaze, rising from the local
            scene to Bintang Muda Lokananta Vol. 2 finalists.
          </p>
        </div>

        {/* Mobile Lower-Center / Desktop Mid-Left: What We Chase */}
        <div className="pointer-events-none absolute bottom-[13svh] sm:bottom-auto sm:top-[38%] left-5 sm:left-8 md:left-12 z-30 max-w-[80vw] sm:max-w-md space-y-1 sm:space-y-2 drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)]">
          <span className="block font-editorial text-lg sm:text-2xl md:text-3xl leading-none tracking-[-0.025em] text-[#F2F4F8]">
            what we chase
          </span>
          <p className="font-editorial text-xs sm:text-base md:text-lg leading-[1.3] sm:leading-[1.32] text-[#F2F4F8]/90">
            Combining Beverly and an upward Line to symbolize climbing from
            humble beginnings to the peak, capturing candid stories of youth
            love and nostalgia, unfolding in reverse on As I Walk, Goodbye!
          </p>
        </div>
      </div>
    </section>
  );
}