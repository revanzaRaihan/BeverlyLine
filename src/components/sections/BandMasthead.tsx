"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { RELEASE_INFO } from "@/lib/tracks";

const BAND_NAME = "BEVERLYLINE";

function FourPointStar() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="currentColor"
      className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 shrink-0 text-[#F2F4F8]"
    >
      <path d="M8 0C8 5.2 10.8 8 16 8C10.8 8 8 10.8 8 16C8 10.8 5.2 8 0 8C5.2 8 8 5.2 8 0Z" />
    </svg>
  );
}

export function BandMasthead() {
  const sectionRef = useRef<HTMLElement>(null);
  const fitBoxRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const box = fitBoxRef.current;
    const text = titleRef.current;
    if (!section || !box || !text) return;

    const syncLayout = () => {
      const targetWidth = box.clientWidth;
      const fontSize = parseFloat(getComputedStyle(text).fontSize) || 0;
      const inkWidth = text.offsetWidth - fontSize * 0.0188;
      if (targetWidth > 0 && inkWidth > 0) {
        const scaleX = targetWidth / inkWidth;
        text.style.transform = `scaleX(${scaleX.toFixed(4)})`;
      }
    };

    syncLayout();
    document.fonts?.ready.then(syncLayout);

    const ro = new ResizeObserver(syncLayout);
    ro.observe(section);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let io: IntersectionObserver | null = null;

    const ctx = gsap.context(() => {
      const chars = Array.from(
        section.querySelectorAll<HTMLSpanElement>(".masthead-char")
      );
      if (!chars.length) return;

      gsap.set(chars, { opacity: 0 });
      gsap.set(subRef.current, { opacity: 0, y: 8 });

      const tl = gsap.timeline({ paused: true });

      gsap.utils.shuffle([...chars]).forEach((char, i) => {
        const t = i * 0.045;
        tl.to(char, { opacity: 0.9, duration: 0.05, ease: "none" }, t)
          .to(char, { opacity: 0.12, duration: 0.04, ease: "none" }, t + 0.05)
          .to(char, { opacity: 1, duration: 0.06, ease: "none" }, t + 0.09)
          .to(char, { opacity: 0.25, duration: 0.05, ease: "none" }, t + 0.15)
          .to(char, { opacity: 1, duration: 0.08, ease: "none" }, t + 0.2);
      });

      tl.to(
        subRef.current,
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
        "-=0.2"
      );

      io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            tl.play(0);
            io?.disconnect();
          }
        },
        { threshold: 0.15 }
      );

      io.observe(section);
    }, sectionRef);

    return () => {
      io?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#1C1C1C] px-3 sm:px-6 md:px-8 pt-4 sm:pt-9 pb-3.5 sm:pb-6 overflow-hidden select-none"
    >
      <div
        ref={fitBoxRef}
        className="relative z-10 w-full overflow-hidden leading-[0]"
      >
        <div className="leading-[0]">
          <span
            ref={titleRef}
            aria-label={BAND_NAME}
            style={{
              lineHeight: 1.8735,
              transform: "scaleX(0.73)",
            }}
            className="inline-block align-top origin-left font-display uppercase text-[#3E79EF] text-[23vw] -mt-[0.465em] -mb-[0.704em] tracking-[-0.03em] whitespace-nowrap will-change-transform"
          >
            {BAND_NAME.split("").map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                aria-hidden="true"
                className="masthead-char inline will-change-[opacity]"
              >
                {char}
              </span>
            ))}
          </span>
        </div>
      </div>

      <div
        ref={subRef}
        className="relative z-20 mt-2.5 sm:mt-5 flex w-full items-center justify-between font-editorial text-xs sm:text-lg md:text-xl leading-none tracking-[-0.02em] text-[#F2F4F8] will-change-transform"
      >
        <span>semarang</span>
        <FourPointStar />
        <span>{RELEASE_INFO.founded}</span>
        <FourPointStar />
        <span>semarang</span>
      </div>
    </section>
  );
}