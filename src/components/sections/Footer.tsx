"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RELEASE_INFO } from "@/lib/tracks";

gsap.registerPlugin(ScrollTrigger);

function FooterStar({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      fill="none"
      className={className}
    >
      <path
        d="M28 8 L54 54 L84 18 L66 60 L114 64 L68 74 L78 112 L52 76 L14 90 L44 64 Z"
        fill="#3E79EF"
      />
    </svg>
  );
}

const FOOTER_LINKS = [
  { label: "spotify", href: RELEASE_INFO.spotifyUrl },
  { label: "youtube", href: RELEASE_INFO.youtubeUrl },
  { label: "instagram", href: RELEASE_INFO.instagramUrl },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLParagraphElement>(null);
  const starRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      const items = [
        brandRef.current,
        starRef.current,
        ...linkRefs.current,
      ].filter(Boolean) as HTMLElement[];

      if (!items.length) return;

      gsap.set(items, { opacity: 0 });

      const flickerOn = (el: HTMLElement, delay = 0) => {
        gsap
          .timeline({ delay })
          .to(el, { opacity: 0.85, duration: 0.045, ease: "none" })
          .to(el, { opacity: 0.12, duration: 0.04, ease: "none" })
          .to(el, { opacity: 1, duration: 0.055, ease: "none" })
          .to(el, { opacity: 0.25, duration: 0.045, ease: "none" })
          .to(el, { opacity: 1, duration: 0.07, ease: "none" });
      };

      ScrollTrigger.create({
        trigger: footer,
        start: "top 82%",
        once: true,
        onEnter: () => {
          items.forEach((el, idx) => flickerOn(el, idx * 0.055));
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative z-10 min-h-[260px] sm:min-h-[430px] md:min-h-[500px] w-full bg-[#1C1C1C] text-[#F2F4F8] px-5 sm:px-12 md:px-20 py-12 sm:py-24 flex items-center select-none"
    >
      <div className="w-full max-w-[1440px] mx-auto grid grid-cols-[1fr_auto_1fr] gap-3 items-center">
        {/* Left: BeverlyLine (ZT Bros Oskon 90s) */}
        <p
          ref={brandRef}
          className="justify-self-start font-editorial text-2xl sm:text-4xl md:text-5xl leading-none tracking-[-0.025em] text-[#F2F4F8] will-change-[opacity]"
        >
          {RELEASE_INFO.brand}
        </p>

        {/* Center: Small #3E79EF Jagged Star */}
        <div
          ref={starRef}
          className="justify-self-center w-7 h-7 sm:w-12 sm:h-12 md:w-14 md:h-14 will-change-[opacity,transform] transition-transform duration-500 ease-out hover:rotate-45"
        >
          <FooterStar className="w-full h-full" />
        </div>

        {/* Right: Vertically Stacked Social Links (ZT Bros Oskon 90s) */}
        <nav
          aria-label="Footer social links"
          className="justify-self-end flex flex-col items-end text-right gap-2 sm:gap-6 md:gap-8 font-editorial text-2xl sm:text-4xl md:text-5xl leading-none tracking-[-0.025em]"
        >
          {FOOTER_LINKS.map((link, i) => (
            <a
              key={link.label}
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center text-[#F2F4F8] hover:text-[#3E79EF] transition-colors duration-200 editorial-link will-change-[opacity]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
