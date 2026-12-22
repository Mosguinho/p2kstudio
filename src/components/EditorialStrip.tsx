import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Locale } from '../types';
import { UI_COPY } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface EditorialStripProps {
  locale: Locale;
}

export const EditorialStrip: React.FC<EditorialStripProps> = ({ locale }) => {
  const copy = UI_COPY[locale];
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const kineticTextRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (kineticTextRef.current) {
        gsap.fromTo(
          kineticTextRef.current,
          { xPercent: 4 },
          {
            xPercent: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const crewAlt =
    locale === 'en'
      ? 'Full P2K Studio production crew on set in Orlando, Florida'
      : locale === 'es'
        ? 'Equipo completo de P2K Studio en producción en Orlando, Florida'
        : 'Equipe completa P2K Studio em produção em Orlando, Flórida';

  return (
    <section
      ref={sectionRef}
      aria-label={copy.editorial.eyebrow}
      className="relative h-[64vh] min-h-[450px] md:h-[78vh] md:min-h-[560px] max-h-[820px] w-full overflow-hidden bg-[#0B0712] flex flex-col justify-between"
    >
      {/* Full-bleed Authentic Behind-the-Scenes Crew Photograph with Vertical Parallax */}
      <img
        ref={bgImgRef}
        src="/images/p2k/crew-team-ontv.webp"
        alt={crewAlt}
        loading="lazy"
        width={1080}
        height={1440}
        className="absolute -inset-y-[12%] inset-x-0 w-full h-[124%] object-cover object-[50%_18%] md:object-[50%_22%]"
      />

      {/* High-Contrast Cinematic Scrim (Ensures AAA Text Contrast Over Photo) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0712]/96 via-[#0B0712]/48 to-[#0B0712]/82"
      />

      {/* Oversized Horizontal Kinetic Display Strip (Positioned cleanly in upper ceiling band above crew) */}
      <div className="relative z-10 pt-5 sm:pt-7 overflow-hidden select-none">
        <div
          ref={kineticTextRef}
          aria-hidden="true"
          className="whitespace-nowrap font-display font-extrabold text-[36px] sm:text-[54px] lg:text-[74px] leading-none tracking-[0.04em] text-white/24 uppercase"
        >
          {copy.editorial.marquee}
          {copy.editorial.marquee}
        </div>
      </div>

      {/* Bottom-Left Editorial Manifesto Block */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#F59342]">
            <span className="w-6 h-[1.5px] bg-[#F59342]" />
            <span>{copy.editorial.eyebrow}</span>
          </p>
          <blockquote className="mt-3 sm:mt-4 font-editorial italic text-[26px] sm:text-[36px] lg:text-[42px] leading-[1.15] text-white drop-shadow">
            “{copy.editorial.statement}”
          </blockquote>
          <p className="mt-4 font-mono text-xs text-[#D7D0E4]">
            {copy.editorial.footnote}
          </p>
        </div>
      </div>
    </section>
  );
};
