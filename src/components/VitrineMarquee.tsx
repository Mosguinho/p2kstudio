import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  Pause,
  Play,
  Plus,
} from 'lucide-react';
import type { Locale, PortfolioItem } from '../types';
import { PORTFOLIO_ITEMS, UI_COPY } from '../data/content';
import { BrandArcUnderline } from './P2kLogo';

interface VitrineMarqueeProps {
  locale: Locale;
  selectedReferenceUrl: string;
  onSelectReference: (item: PortfolioItem) => void;
  onInspectItem: (item: PortfolioItem) => void;
}

export const VitrineMarquee: React.FC<VitrineMarqueeProps> = ({
  locale,
  selectedReferenceUrl,
  onSelectReference,
  onInspectItem,
}) => {
  const copy = UI_COPY[locale];
  const [trackPaused, setTrackPaused] = useState(false);
  const mobileRailRef = useRef<HTMLDivElement | null>(null);

  const featuredItems = PORTFOLIO_ITEMS.filter((item) => item.featuredIn === 'marquee');

  const scrollMobileRail = (dir: 'prev' | 'next') => {
    const rail = mobileRailRef.current;
    if (!rail) return;
    const card = rail.querySelector('article');
    if (!card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(rail).columnGap);
    rail.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' });
  };

  const renderCapsuleCard = (
    item: PortfolioItem,
    keyPrefix: string,
    isMobile = false,
    isDuplicate = false
  ) => {
    const isSelected = selectedReferenceUrl === item.instagramUrl;

    return (
      <article
        key={`${keyPrefix}-${item.id}`}
        aria-hidden={isDuplicate ? 'true' : undefined}
        className={`group relative shrink-0 flex flex-col justify-between bg-[#EFECE8] hover:bg-[#ECE5F4] transition-colors duration-500 rounded-[148px] p-4 sm:p-5 border border-[#120B1E]/8 ${
          isMobile
            ? 'w-[78vw] max-w-[300px] snap-center'
            : 'w-[285px] lg:w-[305px]'
        }`}
      >
        {/* Subtle inset hairline on hover (Célia Cakes capsule signature detail) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8px] rounded-[140px] border border-white/0 group-hover:border-white/90 transition-colors duration-500"
        />

        {/* Top Category Pill */}
        <div className="relative z-10 pt-2 flex justify-center">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/85 text-[#4E465E] text-[11px] font-label uppercase tracking-[0.12em] shadow-xs">
            {item.categoryLabel[locale]}
          </span>
        </div>

        {/* Central Vertical 9:16 Arch Image Frame */}
        <div className="relative z-10 my-3.5 mx-auto w-full aspect-[3/4] rounded-[118px] overflow-hidden bg-[#140E20] shadow-md">
          <img
            src={item.image}
            alt={isDuplicate ? '' : `${item.title[locale]}, ${item.client[locale]}`}
            loading="lazy"
            width={600}
            height={800}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ objectPosition: item.objectPosition }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B0712]/72 via-transparent to-transparent opacity-75 group-hover:opacity-90 transition-opacity"
          />

          {/* Touch-first visibility: visible permanently on mobile AND touch tablets; hover-reveal ONLY on hover-capable desktops */}
          <div
            className={`absolute inset-x-3 bottom-4 flex flex-col items-center gap-2 transition-all duration-300 ${
              isMobile
                ? 'opacity-100 translate-y-0'
                : 'opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-focus-within:translate-y-0'
            }`}
          >
            <button
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              onClick={() => onSelectReference(item)}
              className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 shadow-lg transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#B42254] text-white'
                  : 'bg-white text-[#120B1E] hover:bg-[#FAF8FC]'
              }`}
            >
              {isSelected ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isSelected ? copy.vitrine.selectedRef : copy.vitrine.selectRef}</span>
            </button>

            <button
              type="button"
              tabIndex={isDuplicate ? -1 : 0}
              onClick={() => onInspectItem(item)}
              className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-[#0B0712]/82 backdrop-blur-sm border border-white/20 text-white text-[11px] font-medium inline-flex items-center gap-1.5 hover:bg-[#0B0712] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#F59342]" aria-hidden="true" />
              <span>{copy.vitrine.openDetails}</span>
            </button>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="relative z-10 pb-4 px-3 text-center">
          <h3 className="font-display font-bold text-[17px] leading-snug text-[#120B1E]">
            {item.title[locale]}
          </h3>
          <p className="mt-1 text-xs font-medium text-[#B42254] truncate">
            {item.client[locale]}
          </p>
          <p className="mt-0.5 text-[11px] font-label text-[#4E465E] truncate">
            {item.location}
          </p>
        </div>
      </article>
    );
  };

  return (
    <section
      id="vitrine"
      className="relative bg-[#F8F6F4] text-[#120B1E] pt-16 sm:pt-24 pb-16 sm:pb-24 rounded-[32px] sm:rounded-[48px] -mt-6 z-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="font-editorial italic text-[20px] sm:text-[24px] text-[#B42254]">
          {copy.vitrine.eyebrow}
        </p>
        <h2 className="mt-1 font-display font-extrabold text-[clamp(1.65rem,6.4vw,3.35rem)] leading-[1.06] tracking-[-0.02em] text-[#120B1E] break-words">
          {copy.vitrine.titleLead}{' '}
          <span className="relative inline-block">
            <span>{copy.vitrine.titleAccent}</span>
            <BrandArcUnderline className="w-full h-3 mt-0.5" variant="gradient" />
          </span>
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-[#4E465E] leading-relaxed">
          {copy.vitrine.subtitle}
        </p>
      </div>

      {/* Manual carousel for mobile and reduced motion */}
      <div className="mt-10 md:motion-safe:hidden">
        <div
          ref={mobileRailRef}
          className="flex gap-4 overflow-x-auto md:max-w-7xl md:mx-auto md:px-6 snap-x snap-mandatory px-[9vw] pb-4 no-scrollbar"
          aria-label="P2K Studio Showcase"
        >
          {featuredItems.map((item) => renderCapsuleCard(item, 'mob', true, false))}
        </div>

        <div className="mt-4 px-4 flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollMobileRail('prev')}
            aria-label={copy.hero.prevScene}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#120B1E]/18 bg-white text-[#120B1E] shadow-xs cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <a
            href="#portfolio"
            className="min-h-[44px] px-4 py-2.5 rounded-full border border-[#B42254]/30 bg-white text-[#120B1E] text-[11px] font-semibold uppercase tracking-[0.1em] inline-flex items-center gap-1.5 text-center"
          >
            <span>{copy.vitrine.viewAllPortfolio}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#B42254] shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => scrollMobileRail('next')}
            aria-label={copy.hero.nextScene}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#120B1E]/18 bg-white text-[#120B1E] shadow-xs cursor-pointer shrink-0"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* DESKTOP & TABLET: Infinite Seamless Capsule Marquee (Duplicate Track Hidden from A11y Tree) */}
      <div className="hidden md:motion-safe:block mt-12 mx-auto max-w-[82rem] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-32 bg-gradient-to-r from-[#F8F6F4] to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-32 bg-gradient-to-l from-[#F8F6F4] to-transparent z-20"
        />

        <div
          className={`marquee-track gap-6 py-2 ${trackPaused ? 'marquee-paused' : ''}`}
        >
          {/* Real Accessible Set */}
          {featuredItems.map((item, index) =>
            renderCapsuleCard(item, `desk-a-${index}`, false, false)
          )}
          {/* Visual Seamless Loop Copy (Strictly aria-hidden & non-focusable) */}
          {featuredItems.map((item, index) =>
            renderCapsuleCard(item, `desk-b-${index}`, false, true)
          )}
        </div>

        {/* Track Controls Bar */}
        <div className="mt-10 mx-auto max-w-7xl px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setTrackPaused((p) => !p)}
            aria-pressed={trackPaused}
            className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#120B1E]/18 bg-white text-[#120B1E] text-xs font-label uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:border-[#B42254] transition-colors cursor-pointer"
          >
            {trackPaused ? (
              <Play className="w-3.5 h-3.5 text-[#B42254]" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5 text-[#B42254]" aria-hidden="true" />
            )}
            <span>
              {trackPaused ? copy.vitrine.resumeTrack : copy.vitrine.pauseTrack}
            </span>
          </button>

          <a
            href="#portfolio"
            className="min-h-[44px] px-6 py-2.5 rounded-full border border-[#B42254]/35 bg-white text-[#120B1E] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:bg-[#120B1E] hover:text-white hover:border-[#120B1E] transition-colors"
          >
            <span>{copy.vitrine.viewAllPortfolio}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
