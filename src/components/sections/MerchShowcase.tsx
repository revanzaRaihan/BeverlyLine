"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MERCH_DROP, MERCH_ITEMS } from "@/lib/tracks";

gsap.registerPlugin(ScrollTrigger);

const BG_WORD = "MERCHANDISE";
const HEADLINE = MERCH_DROP.headline;

// Deterministic shuffled order for the 11 background chars of "MERCHANDISE"
const BG_CHAR_FLICKER_ORDER = [5, 0, 9, 2, 7, 10, 3, 8, 1, 6, 4];

// Deterministic shuffled order for the 14 foreground chars of "GRAB YOUR OWN!"
const CHAR_FLICKER_ORDER = [5, 0, 11, 2, 8, 13, 4, 9, 1, 12, 6, 3, 10, 7];

function StarTopLeft({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      className={className}
    >
      <path
        d="M36 10 L82 88 L134 22 L106 94 L192 104 L108 122 L124 188 L82 126 L18 148 L68 104 Z"
        fill="#3E79EF"
        stroke="#111113"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function StarBottomLeft({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 420"
      fill="none"
      className={className}
    >
      <path
        d="M4 12 L176 228 L256 150 L214 258 L412 406 L176 306 L8 414 L132 268 Z"
        fill="#3E79EF"
        stroke="#111113"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function StarBottomRight({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 460 440"
      fill="none"
      className={className}
    >
      <path
        d="M196 18 L258 196 L396 14 L306 218 L456 286 L278 278 L254 438 L222 276 L8 238 L216 226 Z"
        fill="#3E79EF"
        stroke="#111113"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

function MerchLines({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="none"
      className={className}
    >
      <path
        d="M-80 190 C 310 60, 640 360, 1060 150 C 1260 55, 1390 190, 1520 120"
        stroke="rgba(242,244,248,0.07)"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M-60 700 C 320 560, 740 820, 1180 580 C 1340 490, 1430 560, 1520 510"
        stroke="rgba(62,121,239,0.2)"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function MerchShowcase() {
  const [slotOrder, setSlotOrder] = useState<[number, number, number]>([
    0, 1, 2,
  ]);

  const sectionRef = useRef<HTMLElement>(null);
  const bgFitBoxRef = useRef<HTMLDivElement>(null);
  const bgTightWrapRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLSpanElement>(null);

  const topLeftCardRef = useRef<HTMLButtonElement>(null);
  const bottomRightCardRef = useRef<HTMLButtonElement>(null);
  const centerCardRef = useRef<HTMLDivElement>(null);
  const starTopLeftRef = useRef<HTMLDivElement>(null);
  const starBottomLeftRef = useRef<HTMLDivElement>(null);
  const starBottomRightRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLDivElement>(null);
  const subCopyRef = useRef<HTMLParagraphElement>(null);

  const swapWithCenter = (sideSlot: 1 | 2) => {
    const centerEl = centerCardRef.current;
    if (centerEl) {
      gsap
        .timeline()
        .to(centerEl, { opacity: 0.25, duration: 0.04, ease: "none" })
        .to(centerEl, { opacity: 0.9, duration: 0.035, ease: "none" })
        .to(centerEl, { opacity: 0.35, duration: 0.035, ease: "none" })
        .to(centerEl, { opacity: 1, duration: 0.065, ease: "none" });
    }
    setSlotOrder((prev) => {
      const next: [number, number, number] = [...prev] as [
        number,
        number,
        number,
      ];
      const temp = next[0];
      next[0] = next[sideSlot];
      next[sideSlot] = temp;
      return next;
    });
  };

  // Stretch (scaleY) & Squash (scaleX) background MERCHANDISE to fill 100% width & height
  useEffect(() => {
    const box = bgFitBoxRef.current;
    const tightWrap = bgTightWrapRef.current;
    const text = bgTextRef.current;
    if (!box || !tightWrap || !text) return;

    const syncBgFit = () => {
      const targetW = box.clientWidth;
      const targetH = box.clientHeight;
      const fontSize = parseFloat(getComputedStyle(text).fontSize) || 0;
      const inkW = tightWrap.offsetWidth - fontSize * 0.0188;
      const inkH = tightWrap.offsetHeight;

      if (targetW > 0 && targetH > 0 && inkW > 0 && inkH > 0) {
        const scaleX = targetW / inkW;
        const scaleY = targetH / inkH;
        tightWrap.style.transform = `scale(${scaleX.toFixed(
          4
        )}, ${scaleY.toFixed(4)})`;
      }
    };

    syncBgFit();
    document.fonts?.ready.then(syncBgFit);

    const ro = new ResizeObserver(syncBgFit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const bgChars = Array.from(
        section.querySelectorAll<HTMLSpanElement>(".merch-bg-char")
      );
      const chars = Array.from(
        section.querySelectorAll<HTMLSpanElement>(".merch-char")
      );

      const bgSequence: HTMLElement[] = [];
      BG_CHAR_FLICKER_ORDER.forEach((idx) => {
        if (bgChars[idx]) bgSequence.push(bgChars[idx]);
      });

      const stageItems = [
        topLeftCardRef.current,
        bottomRightCardRef.current,
        starBottomLeftRef.current,
        centerCardRef.current,
        starTopLeftRef.current,
        starBottomRightRef.current,
      ].filter(Boolean) as HTMLElement[];

      const textSequence: HTMLElement[] = [];
      CHAR_FLICKER_ORDER.forEach((idx) => {
        if (chars[idx]) textSequence.push(chars[idx]);
      });
      if (subCopyRef.current) textSequence.push(subCopyRef.current);

      const sequence = [...bgSequence, ...stageItems, ...textSequence];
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
          const bgProgress = gsap.utils.clamp(0, 1, p / 0.36);
          const stageProgress = gsap.utils.clamp(0, 1, (p - 0.16) / 0.46);
          const textProgress = gsap.utils.clamp(0, 1, (p - 0.46) / 0.46);

          const bgCount = bgSequence.length;
          const stageCount = stageItems.length;
          const textCount = textSequence.length;

          const litBg = Math.round(bgProgress * bgCount);
          const litStage = Math.round(stageProgress * stageCount);
          const litText = Math.round(textProgress * textCount);

          sequence.forEach((el, step) => {
            let shouldBeLit = false;
            if (step < bgCount) {
              shouldBeLit = step < litBg;
            } else if (step < bgCount + stageCount) {
              shouldBeLit = step - bgCount < litStage;
            } else {
              shouldBeLit = step - bgCount - stageCount < litText;
            }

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

      gsap.to(linesRef.current, {
        x: 24,
        y: -18,
        scale: 1.03,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });

      gsap.to(starTopLeftRef.current, {
        rotation: 16,
        y: -12,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to(starBottomLeftRef.current, {
        rotation: -10,
        y: -18,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.to(starBottomRightRef.current, {
        rotation: 12,
        y: -22,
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

  const centerItem = MERCH_ITEMS[slotOrder[0]];
  const topLeftItem = MERCH_ITEMS[slotOrder[1]];
  const bottomRightItem = MERCH_ITEMS[slotOrder[2]];

  return (
    <section
      ref={sectionRef}
      className="relative z-20 h-[220vh] w-full bg-[#202020] text-[#F2F4F8] border-b border-white/10 select-none"
    >
      <div className="sticky top-0 h-[100svh] sm:h-screen w-full overflow-x-clip flex flex-col justify-center gap-4 sm:gap-0 sm:justify-between px-4 sm:px-8 md:px-12 pt-5 sm:pt-8 pb-8 sm:pb-20 md:pb-24">
        {/* Giant Stretch-and-Squash Masthead-Style Background Text */}
        <div
          ref={bgFitBoxRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden leading-[0]"
        >
          <div
            ref={bgTightWrapRef}
            style={{ transform: "scale(0.66, 5.2)" }}
            className="inline-block align-top origin-top-left overflow-hidden leading-[0] will-change-transform"
          >
            <span
              ref={bgTextRef}
              style={{ lineHeight: 1.8735 }}
              className="inline-block align-top font-display uppercase text-[#3E79EF]/22 text-[22vw] -mt-[0.452em] -mb-[0.700em] tracking-[-0.03em] whitespace-nowrap"
            >
              {BG_WORD.split("").map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  className="merch-bg-char inline will-change-[opacity]"
                >
                  {char}
                </span>
              ))}
            </span>
          </div>
        </div>

        {/* Subtle Background Lines (clipped cleanly inside Merch section) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
        >
          <div
            ref={linesRef}
            className="absolute -inset-8 will-change-transform"
          >
            <MerchLines className="h-full w-full" />
          </div>
        </div>

        {/* Collage Stage — Tightly Cluster-Anchored on Mobile, Full-Stage on Desktop */}
        <div className="relative z-10 h-[52svh] sm:h-auto sm:flex-1 w-full max-w-[1380px] mx-auto flex items-center justify-center">
          {/* 1. Top-Left Tilted Polaroid (Behind Center Frame) */}
          <button
            ref={topLeftCardRef}
            type="button"
            onClick={() => swapWithCenter(1)}
            aria-label={`View ${topLeftItem.name}`}
            className="group absolute -top-2 -left-4 sm:-top-5 sm:-left-4 md:left-0 z-10 w-[44vw] sm:w-[28vw] md:w-[24vw] max-w-[330px] aspect-[4/3] rotate-[24deg] bg-[#2D2D30] border border-white/15 p-1.5 sm:p-2 pb-4 sm:pb-7 shadow-[0_18px_45px_rgba(0,0,0,0.65)] cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.03] will-change-[transform,opacity]"
          >
            <div className="relative w-full h-full overflow-hidden bg-[#161616]">
              <Image
                src={topLeftItem.image}
                alt={topLeftItem.name}
                fill
                sizes="(max-width: 768px) 44vw, 25vw"
                style={{ objectPosition: topLeftItem.objectPosition }}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </button>

          {/* 2. Bottom-Right Tilted Polaroid */}
          <button
            ref={bottomRightCardRef}
            type="button"
            onClick={() => swapWithCenter(2)}
            aria-label={`View ${bottomRightItem.name}`}
            className="group absolute -bottom-1 -right-4 sm:bottom-4 sm:-right-4 md:right-0 z-10 w-[45vw] sm:w-[29vw] md:w-[25vw] max-w-[340px] aspect-[4/3] -rotate-[22deg] bg-[#2D2D30] border border-white/15 p-1.5 sm:p-2 pb-4 sm:pb-7 shadow-[0_18px_45px_rgba(0,0,0,0.65)] cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.03] will-change-[transform,opacity]"
          >
            <div className="relative w-full h-full overflow-hidden bg-[#161616]">
              <Image
                src={bottomRightItem.image}
                alt={bottomRightItem.name}
                fill
                sizes="(max-width: 768px) 45vw, 26vw"
                style={{ objectPosition: bottomRightItem.objectPosition }}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </button>

          {/* 3. Large Bottom-Left Blue Jagged Star (Tucked BEHIND Center Frame) */}
          <div
            ref={starBottomLeftRef}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 -left-8 sm:-bottom-12 sm:-left-10 md:-left-6 z-[15] w-[48vw] sm:w-[40vw] md:w-[34vw] max-w-[460px] will-change-[transform,opacity]"
          >
            <StarBottomLeft className="w-full h-auto" />
          </div>

          {/* 4. Main Center Polaroid Frame */}
          <div
            ref={centerCardRef}
            className="relative z-20 w-[86vw] sm:w-[68vw] md:w-[62vw] max-w-[850px] h-[42svh] sm:h-[57vh] md:h-[61vh] max-h-[560px] rotate-[1.8deg] bg-[#2D2D30] border border-white/20 p-2 sm:p-3 pb-7 sm:pb-11 md:pb-13 shadow-[0_28px_75px_rgba(0,0,0,0.78)] will-change-[transform,opacity]"
          >
            <div className="relative w-full h-full overflow-hidden bg-[#161616]">
              <Image
                src={centerItem.image}
                alt={centerItem.name}
                fill
                sizes="(max-width: 768px) 86vw, 62vw"
                style={{ objectPosition: centerItem.objectPosition }}
                className="object-cover"
              />
            </div>

            {/* Small Top-Left Blue Star Overlapping Upper-Left Corner of Center Frame */}
            <div
              ref={starTopLeftRef}
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 -left-7 sm:-top-14 sm:-left-12 z-30 w-20 sm:w-32 md:w-36 will-change-[transform,opacity]"
            >
              <StarTopLeft className="w-full h-auto" />
            </div>
          </div>

          {/* 5. Large Bottom-Right Blue Jagged Star (IN FRONT of Center Frame & Right Polaroid) */}
          <div
            ref={starBottomRightRef}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -right-6 sm:-bottom-20 sm:-right-6 md:right-2 z-30 w-[50vw] sm:w-[42vw] md:w-[36vw] max-w-[490px] will-change-[transform,opacity]"
          >
            <StarBottomRight className="w-full h-auto" />
          </div>
        </div>

        {/* Bottom Centered Merch Lockup — Pulled Higher Toward Center */}
        <div className="relative z-30 -mt-2 sm:-mt-4 flex flex-col items-center text-center">
          <h2
            aria-label={HEADLINE}
            className="font-display uppercase text-[9.5vw] sm:text-5xl md:text-6xl leading-[1.35] px-[0.06em] -mt-[0.04em] -mb-[0.38em] tracking-[-0.025em] text-[#F2F4F8] whitespace-nowrap drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
          >
            {HEADLINE.split("").map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                aria-hidden="true"
                className="merch-char inline-block will-change-[opacity]"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h2>

          <p
            ref={subCopyRef}
            className="mt-1 sm:mt-1.5 font-editorial text-xs sm:text-lg md:text-xl leading-[1.3] sm:leading-snug tracking-[-0.02em] text-[#F2F4F8]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] will-change-[opacity]"
          >
            <span className="block sm:inline">{MERCH_DROP.title}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              {" "}
              —{" "}
            </span>
            <span className="block sm:inline text-[#F2F4F8]/80 sm:text-[#F2F4F8]/90">
              {MERCH_DROP.availability}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
