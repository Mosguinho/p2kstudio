import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Eye,
  MapPin,
  Pause,
  Play,
  Radio,
} from 'lucide-react';
import type { HeroScene, Locale } from '../types';
import { HERO_SCENES, UI_COPY } from '../data/content';
import { CinemaLensCanvas } from './CinemaLensCanvas';

interface HeroSectionProps {
  locale: Locale;
  onInspectScene: (portfolioId: string) => void;
  onSelectSceneForQuote: (scene: HeroScene) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  locale,
  onInspectScene,
  onSelectSceneForQuote,
}) => {
  const copy = UI_COPY[locale];
  const [activeIndex, setActiveIndex] = useState(0);
  const [ringPaused, setRingPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const scene = HERO_SCENES[activeIndex];
  const total = HERO_SCENES.length;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 42) {
      if (delta > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] pt-22 pb-16 sm:pt-28 sm:pb-20 lg:pt-30 lg:pb-24 flex flex-col justify-center overflow-hidden cinema-grain bg-[#0B0712]"
    >
      {/* Dynamic Per-Scene Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(62% 52% at 68% 45%, ${scene.glowFrom}, transparent 72%), radial-gradient(48% 48% at 24% 62%, ${scene.glowTo}, transparent 74%)`,
        }}
      />

      {/* Lazy-Loaded Three.js 3D Aperture & Bokeh Backdrop */}
      <CinemaLensCanvas accentHex={scene.accentHex} paused={ringPaused} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Editorial Column: Promise, Value & Primary CTA */}
          <div className="lg:col-span-6 order-2 lg:order-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/14 text-[#FAF8FC] text-[10.5px] sm:text-xs font-label uppercase tracking-[0.14em]">
              <span className="w-2 h-2 rounded-full bg-[#F04D82] animate-rec-dot shrink-0" />
              <span>{copy.hero.badge}</span>
            </div>

            <h1 className="mt-4 sm:mt-6 font-display font-extrabold text-[clamp(2.5rem,10vw,4.5rem)] leading-[1.02] tracking-[-0.04em] text-[#FAF8FC]">
              <span className="block">{copy.hero.h1Line1}</span>
              <span className="block font-editorial italic font-normal text-[clamp(2.35rem,9.8vw,4.75rem)] leading-[1.1] tracking-normal p2k-gradient-text px-[0.12em] -mx-[0.12em] pb-[0.15em] -mb-[0.15em]">
                {copy.hero.h1Line2}
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 max-w-xl mx-auto lg:mx-0 text-[15px] sm:text-[17px] leading-relaxed text-[#D7D0E4]">
              {copy.hero.subtitle}
            </p>

            {/* Primary & Secondary Real-Destination CTAs */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => onSelectSceneForQuote(scene)}
                className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-full p2k-gradient-ring text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 shadow-[0_10px_32px_rgba(240,77,130,0.38)] hover:brightness-110 transition-all cursor-pointer"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#vitrine"
                className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-full border border-white/20 bg-white/[0.05] text-[#FAF8FC] text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 hover:bg-white/[0.12] transition-colors"
              >
                <span>{copy.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Verified Trust Row (Strictly Real Data) */}
            <div className="mt-7 pt-5 border-t border-white/10 grid grid-cols-3 gap-2.5 sm:gap-3 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <p className="metric font-bold text-lg sm:text-[26px] text-[#F5A623]">
                  {locale === 'en' ? '124.9k' : '124,9k'}
                </p>
                <p className="text-[11px] sm:text-xs text-[#C4BCD2] leading-snug">
                  {locale === 'en'
                    ? 'Organic views (1 event)'
                    : locale === 'es'
                      ? 'Vistas orgánicas (1 evento)'
                      : 'Views orgânicos (1 evento)'}
                </p>
              </div>
              <div>
                <p className="metric font-bold text-lg sm:text-[26px] text-[#FAF8FC]">
                  PT·EN·ES
                </p>
                <p className="text-[11px] sm:text-xs text-[#C4BCD2] leading-snug">
                  {locale === 'en'
                    ? 'Trilingual Orlando crew'
                    : locale === 'es'
                      ? 'Equipo trilingüe Orlando'
                      : 'Equipe trilíngue Orlando'}
                </p>
              </div>
              <div>
                <p className="metric font-bold text-lg sm:text-[26px] text-[#F04D82]">
                  NASA
                </p>
                <p className="text-[11px] sm:text-xs text-[#C4BCD2] leading-snug">
                  {locale === 'en'
                    ? 'Awarded at Kennedy SC'
                    : locale === 'es'
                      ? 'Premiados en Kennedy SC'
                      : 'Premiados no Kennedy SC'}
                </p>
              </div>
            </div>
          </div>

          {/* Right / Top-Mobile Column: Célia Cakes Circular Medallion + Unobstructed Rotating SVG Arc + Clean Craft Chips */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center">
            {/* Floating Craft Strip (Above Circle on Desktop, Zero Collision with Curved Typography!) */}
            <div className="hidden lg:flex items-center justify-between w-full max-w-[460px] mb-2 px-1">
              <div
                aria-hidden="true"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#140E20]/90 backdrop-blur-md border border-white/14 shadow-lg animate-float-a"
              >
                <Radio className="w-3.5 h-3.5 text-[#F04D82]" />
                <span className="font-label text-[10.5px] uppercase tracking-[0.14em] text-white font-semibold">
                  {scene.floatMetricTop[locale]}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#140E20]/90 backdrop-blur-md border border-white/14 shadow-lg animate-float-b"
              >
                <Award className="w-3.5 h-3.5 text-[#F5A623]" />
                <span className="font-label text-[10.5px] text-[#FAF8FC] font-medium">
                  {scene.floatMetricBottom[locale]}
                </span>
              </div>
            </div>

            <div
              className="relative flex items-center justify-center w-[min(84vw,310px)] h-[min(84vw,310px)] sm:w-[390px] sm:h-[390px] xl:w-[436px] xl:h-[436px] select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Curved Rotating Typography Ring, 100% Unobstructed Around Full Circumference */}
              <svg
                viewBox="0 0 460 460"
                className={`pointer-events-none absolute inset-0 w-full h-full animate-spin-ring ${
                  ringPaused ? 'ring-paused' : ''
                }`}
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="heroArcPath"
                    d="M 230, 230 m -204, 0 a 204,204 0 1,1 408,0 a 204,204 0 1,1 -408,0"
                  />
                </defs>
                <circle
                  cx="230"
                  cy="230"
                  r="186"
                  fill="none"
                  stroke="rgba(255,255,255,0.13)"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
                <text
                  fill={scene.accentHex}
                  fontSize="13"
                  fontWeight="600"
                  letterSpacing="4.5"
                  className="font-label"
                >
                  <textPath href="#heroArcPath" startOffset="0%">
                    {scene.arcText[locale]}
                  </textPath>
                </text>
              </svg>

              {/* Circular Protagonist Photograph Frame (Pure Uncluttered Photography, Zero Clipped Text!) */}
              <button
                type="button"
                onClick={() => onInspectScene(scene.portfolioId)}
                className="group relative w-[75%] h-[75%] rounded-full p-[3px] p2k-gradient-ring shadow-[0_24px_80px_rgba(0,0,0,0.65)] transition-transform duration-500 hover:scale-[1.02] cursor-pointer focus-visible:outline-offset-4"
              >
                <span className="relative block w-full h-full rounded-full overflow-hidden bg-[#140E20]">
                  <img
                    src={scene.image}
                    alt={`${scene.label[locale]}, P2K Studio (${scene.location})`}
                    width={720}
                    height={1280}
                    fetchPriority="high"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: scene.objectPosition }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0712]/70 via-transparent to-[#0B0712]/20"
                  />
                  {/* Centered compact inspect pill cleanly inside safe central chord */}
                  <span className="absolute bottom-6 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B0712]/80 backdrop-blur-sm border border-white/20 text-[11px] font-label text-white whitespace-nowrap shadow-md">
                    <Eye className="w-3.5 h-3.5 text-[#F59342]" aria-hidden="true" />
                    <span>
                      {locale === 'en'
                        ? 'View project'
                        : locale === 'es'
                          ? 'Ver proyecto'
                          : 'Ver trabalho'}
                    </span>
                  </span>
                </span>
              </button>
            </div>

            {/* Scene Title, Poetic Line & Controls Cleanly Below Circle (Zero Clipping Across PT/EN/ES & 320px!) */}
            <div className="mt-3 sm:mt-4 w-full max-w-md flex flex-col items-center gap-2.5 text-center">
              <div>
                <p className="font-editorial italic text-[19px] sm:text-[22px] leading-snug text-[#FAF8FC]">
                  “{scene.captionLine[locale]}”
                </p>
                <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11.5px] font-label text-[#C4BCD2]">
                  <span className="text-white font-medium">{scene.label[locale]}</span>
                  <span className="inline-flex items-center gap-1 whitespace-nowrap">
                    <MapPin className="w-3 h-3 text-[#F59342]" aria-hidden="true" />
                    <span>{scene.location}</span>
                  </span>
                  <span className="metric px-2 py-0.5 rounded-full bg-white/[0.08] text-[#F5A623] font-semibold whitespace-nowrap">
                    0{activeIndex + 1}/0{total}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label={copy.hero.prevScene}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/18 bg-white/[0.06] text-white hover:bg-white/[0.14] hover:border-[#F04D82] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                {/* Pagination Pills */}
                <div className="flex items-center gap-2 px-1.5">
                  {HERO_SCENES.map((s, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`${s.label[locale]} (${idx + 1}/${total})`}
                        aria-current={isCurrent ? 'true' : undefined}
                        className="p-2 -m-1 flex items-center justify-center cursor-pointer"
                      >
                        <span
                          className={`block h-2 rounded-full transition-all duration-300 ${
                            isCurrent ? 'w-8' : 'w-2 bg-white/30 hover:bg-white/60'
                          }`}
                          style={isCurrent ? { backgroundColor: s.accentHex } : undefined}
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label={copy.hero.nextScene}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/18 bg-white/[0.06] text-white hover:bg-white/[0.14] hover:border-[#F04D82] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {/* Motion Pause Control */}
                <button
                  type="button"
                  onClick={() => setRingPaused((p) => !p)}
                  aria-label={ringPaused ? copy.hero.resumeMotion : copy.hero.pauseMotion}
                  aria-pressed={ringPaused}
                  title={ringPaused ? copy.hero.resumeMotion : copy.hero.pauseMotion}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/14 bg-white/[0.04] text-[#C4BCD2] hover:text-white hover:bg-white/[0.12] transition-colors cursor-pointer"
                >
                  {ringPaused ? (
                    <Play className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
