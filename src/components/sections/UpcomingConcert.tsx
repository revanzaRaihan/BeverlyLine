"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { m } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HEADLINE = "UPCOMING CONCERT";

const CONCERT_DATA = {
  event: "Soirée Dansante 2027",
  date: "3 & 4 April 2027",
  location: "PRPP Semarang",
  ticketsUrl: "https://soireedansante.com",
  posters: [
    { src: "/images/band-concert.jpg", alt: "Soirée Dansante 2027 — 01" },
    { src: "/images/band-concert2.jpg", alt: "Soirée Dansante 2027 — 02" },
    { src: "/images/band-concert3.jpg", alt: "Soirée Dansante 2027 — 03" },
  ],
};

const DESKTOP_PANEL_ORDER = [1, 0, 2];
const MOBILE_PANEL_ORDER = [0, 1, 2];

// Deterministic shuffled order for the 16 indices of "UPCOMING CONCERT"
const CHAR_FLICKER_ORDER = [
  7, 2, 12, 0, 14, 4, 9, 1, 15, 6, 11, 3, 13, 5, 10, 8,
];

function StageLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="none"
      className={className}
    >
      <path
        d="M-60 220 C 280 80, 620 420, 1020 190 C 1220 75, 1380 210, 1520 140"
        stroke="rgba(242,244,248,0.08)"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M-80 610 C 310 470, 740 760, 1140 520 C 1300 425, 1410 510, 1520 460"
        stroke="rgba(62,121,239,0.22)"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function UpcomingConcert() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgScaleRef = useRef<HTMLDivElement>(null);
  const posterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const linesRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const eventRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const section = sectionRef.current;
    const spot = spotlightRef.current;
    if (!section || !spot) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - 280;
    const y = e.clientY - rect.top - 280;
    spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(max-width: 639px)",
        isDesktop: "(min-width: 640px)",
      },
      (context) => {
        const isMobile = Boolean(context.conditions?.isMobile);
        const panels = posterRefs.current.filter(Boolean) as HTMLDivElement[];
        const chars = Array.from(
          section.querySelectorAll<HTMLSpanElement>(".concert-char")
        );
        const eventEl = eventRef.current;
        const metaEl = metaRef.current;

        if (!panels.length) return;

        const panelOrder = isMobile ? MOBILE_PANEL_ORDER : DESKTOP_PANEL_ORDER;

        const sequence: HTMLElement[] = [];
        panelOrder.forEach((idx) => {
          if (panels[idx]) sequence.push(panels[idx]);
        });
        if (eventEl) sequence.push(eventEl);
        CHAR_FLICKER_ORDER.forEach((idx) => {
          const ch = chars[idx];
          if (ch) sequence.push(ch);
        });
        if (metaEl) sequence.push(metaEl);

        const litState = new Array(sequence.length).fill(false);
        gsap.set(sequence, { opacity: 0 });

        const flickerOn = (el: HTMLElement) => {
          gsap.killTweensOf(el);
          gsap
            .timeline()
            .to(el, { opacity: 0.85, duration: 0.045, ease: "none" })
            .to(el, { opacity: 0.12, duration: 0.04, ease: "none" })
            .to(el, { opacity: 1, duration: 0.055, ease: "none" })
            .to(el, { opacity: 0.25, duration: 0.045, ease: "none" })
            .to(el, { opacity: 1, duration: 0.07, ease: "none" });
        };

        const flickerOff = (el: HTMLElement) => {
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
            const p = self.progress;
            const panelProgress = gsap.utils.clamp(0, 1, p / 0.52);
            const textProgress = gsap.utils.clamp(0, 1, (p - 0.38) / 0.54);

            const panelCount = panelOrder.length;
            const textItemsCount = sequence.length - panelCount;

            const litPanels = Math.round(panelProgress * panelCount);
            const litTexts = Math.round(textProgress * textItemsCount);

            sequence.forEach((el, step) => {
              const shouldBeLit =
                step < panelCount
                  ? step < litPanels
                  : step - panelCount < litTexts;

              if (shouldBeLit && !litState[step]) {
                litState[step] = true;
                flickerOn(el);
              } else if (!shouldBeLit && litState[step]) {
                litState[step] = false;
                flickerOff(el);
              }
            });
          },
        });

        if (bgScaleRef.current) {
          if (isMobile) {
            // Smooth horizontal panorama pan across the 3 portrait posters on mobile so none get squished
            gsap.fromTo(
              bgScaleRef.current,
              { x: "0vw", scale: 1.02 },
              {
                x: "-164vw",
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top top",
                  end: "bottom bottom",
                  scrub: 0.6,
                },
              }
            );
          } else {
            gsap.set(bgScaleRef.current, { x: 0 });
            gsap.fromTo(
              bgScaleRef.current,
              { scale: 1.05 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              }
            );
          }
        }

        if (linesRef.current) {
          gsap.to(linesRef.current, {
            y: -26,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          });
        }
      },
      section
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[220vh] w-full bg-[#141414] text-[#F2F4F8] select-none"
    >
      <div
        onMouseMove={handleMouseMove}
        className="sticky top-0 h-[100svh] sm:h-screen w-full overflow-hidden flex flex-col justify-end px-4 sm:px-8 md:px-10 pb-8 sm:pb-14"
      >
        {/* Full-Bleed 3-Panel Concert Background (Pans across full-width portrait posters on mobile; 3-col mural on desktop) */}
        <div
          ref={bgScaleRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[264vw] sm:inset-0 sm:w-full z-0 grid grid-cols-3 gap-0 will-change-transform"
        >
          {CONCERT_DATA.posters.map((poster, i) => (
            <div
              key={poster.src}
              ref={(el) => {
                posterRefs.current[i] = el;
              }}
              className="relative h-full w-full overflow-hidden bg-[#141414] will-change-[opacity]"
            >
              <Image
                src={poster.src}
                alt={poster.alt}
                fill
                sizes="(max-width: 639px) 88vw, 34vw"
                className="object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Dark Editorial Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, rgba(20,20,20,0.34) 0%, rgba(20,20,20,0.12) 38%, rgba(14,14,16,0.78) 72%, rgba(14,14,16,0.97) 100%)",
          }}
        />

        {/* Abstract Background Lines */}
        <div
          ref={linesRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 z-10 will-change-transform"
        >
          <StageLines className="h-full w-full" />
        </div>

        {/* GPU Pointer Stage Light */}
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-10 w-[560px] h-[560px] rounded-full bg-[#3E79EF]/16 blur-3xl will-change-transform transition-transform duration-500 ease-out"
          style={{ transform: "translate3d(28vw, 10vh, 0)" }}
        />

        {/* Bottom Centered Lockup */}
        <div className="relative z-20 mx-auto w-full max-w-[1440px] flex flex-col items-center text-center">
          <p
            ref={eventRef}
            className="mb-1.5 sm:mb-3 font-editorial text-xs sm:text-lg md:text-xl uppercase tracking-[0.14em] text-[#F2F4F8]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] will-change-[opacity]"
          >
            {CONCERT_DATA.event}
          </p>

          <h2
            aria-label={HEADLINE}
            className="font-display uppercase text-[9.6vw] sm:text-[7.9vw] lg:text-[7.2vw] leading-[0.92] tracking-[-0.03em] text-[#F2F4F8] whitespace-nowrap drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]"
          >
            {HEADLINE.split("").map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                aria-hidden="true"
                className="concert-char inline-block will-change-[opacity]"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h2>

          <div
            ref={metaRef}
            className="mt-2.5 sm:mt-4 flex flex-col sm:flex-row items-center justify-center gap-y-0.5 sm:gap-x-12 md:gap-x-16 font-editorial text-base sm:text-xl md:text-2xl leading-snug sm:leading-none tracking-[-0.02em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] will-change-[opacity]"
          >
            <div className="flex items-center gap-x-4 sm:gap-x-12 md:gap-x-16">
              <span className="text-[#F2F4F8]">{CONCERT_DATA.date}</span>
              <span aria-hidden="true" className="sm:hidden text-[#F2F4F8]/45">
                •
              </span>
              <span className="text-[#F2F4F8]">{CONCERT_DATA.location}</span>
            </div>
            <m.a
              href={CONCERT_DATA.ticketsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-[40px] sm:min-h-[44px] inline-flex items-center gap-1.5 text-[#3E79EF] editorial-link will-change-transform"
            >
              <span>tickets</span>
              <span aria-hidden="true" className="text-sm sm:text-base">
                ↗
              </span>
            </m.a>
          </div>
        </div>
      </div>
    </section>
  );
}
