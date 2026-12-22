import React, { useState } from 'react';
import { ArrowUpRight, Check, Eye, Instagram, MapPin, Plus } from 'lucide-react';
import type { Locale, PortfolioFilter, PortfolioItem } from '../types';
import { PORTFOLIO_ITEMS, UI_COPY } from '../data/content';
import { BrandArcUnderline } from './P2kLogo';

interface InteractivePortfolioProps {
  locale: Locale;
  selectedReferenceUrl: string;
  onSelectReference: (item: PortfolioItem) => void;
  onInspectItem: (item: PortfolioItem) => void;
}

const CATEGORY_ORDER: PortfolioFilter[] = [
  'featured',
  'all',
  'events',
  'brands',
  'realestate',
  'culture',
];

export const InteractivePortfolio: React.FC<InteractivePortfolioProps> = ({
  locale,
  selectedReferenceUrl,
  onSelectReference,
  onInspectItem,
}) => {
  const copy = UI_COPY[locale];
  const [activeCategory, setActiveCategory] = useState<PortfolioFilter>('featured');

  const filteredItems = PORTFOLIO_ITEMS.filter((item) => {
    if (activeCategory === 'featured') return item.featuredIn === 'portfolio';
    return activeCategory === 'all' || item.category === activeCategory;
  });

  return (
    <section
      id="portfolio"
      className="relative bg-[#F8F6F4] text-[#120B1E] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-editorial italic text-[20px] sm:text-[24px] text-[#B42254]">
              {copy.portfolio.eyebrow}
            </p>
            <h2 className="mt-1 font-display font-extrabold text-[clamp(1.6rem,6.2vw,3.25rem)] leading-[1.06] tracking-[-0.02em] text-[#120B1E] break-words">
              {copy.portfolio.titleLead}{' '}
              <span className="relative inline-block">
                <span>{copy.portfolio.titleAccent}</span>
                <BrandArcUnderline className="w-full h-3 mt-0.5 ml-0" variant="gradient" />
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4E465E] leading-relaxed">
              {copy.portfolio.subtitle}
            </p>
          </div>

          {/* Accessible Filter Pills */}
          <div
            role="tablist"
            aria-label={
              locale === 'en'
                ? 'Filter portfolio by category'
                : locale === 'es'
                  ? 'Filtrar portafolio por categoría'
                  : 'Filtrar portfólio por categoria'
            }
            className="flex flex-wrap gap-2 lg:justify-end"
          >
            {CATEGORY_ORDER.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#120B1E] text-white shadow-md'
                      : 'bg-white border border-[#120B1E]/14 text-[#4E465E] hover:border-[#B42254] hover:text-[#120B1E]'
                  }`}
                >
                  {copy.portfolio.categories[cat]}
                  {cat === 'all' && <span className="metric ml-1.5">({PORTFOLIO_ITEMS.length})</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Editorial Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isSelected = selectedReferenceUrl === item.instagramUrl;
            return (
              <article
                key={item.id}
                className={`group flex flex-col rounded-[28px] overflow-hidden bg-white border transition-all duration-300 ${
                  isSelected
                    ? 'border-[#B42254] ring-2 ring-[#B42254]/20 shadow-[0_18px_42px_rgba(180,34,84,0.12)]'
                    : 'border-[#120B1E]/10 shadow-[0_10px_28px_rgba(18,11,30,0.05)] hover:shadow-[0_20px_44px_rgba(18,11,30,0.1)]'
                }`}
              >
                {/* Media Container (Single Accessible Trigger Button, No Duplicate Eye Button) */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#140E20]">
                  <button
                    type="button"
                    onClick={() => onInspectItem(item)}
                    aria-label={`${copy.vitrine.openDetails}: ${item.title[locale]}`}
                    className="block w-full h-full text-left cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={`${item.title[locale]}, ${item.client[locale]} (${item.location})`}
                      loading="lazy"
                      width={600}
                      height={750}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: item.objectPosition }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0712]/80 via-[#0B0712]/10 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/92 text-[#120B1E] shadow-md group-hover:bg-white group-hover:scale-105 transition-all"
                    >
                      <Eye className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Top Category Badge */}
                  <div className="pointer-events-none absolute top-3.5 left-3.5">
                    <span className="px-3 py-1 rounded-full bg-[#0B0712]/78 backdrop-blur-sm border border-white/15 text-white text-[10.5px] font-label uppercase tracking-[0.12em]">
                      {item.categoryLabel[locale]}
                    </span>
                  </div>

                  {/* Bottom Location Tag over Photo */}
                  <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center gap-1.5 text-white/95 text-xs font-label">
                    <MapPin className="w-3.5 h-3.5 text-[#F59342] shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>

                {/* Card Copy & Actions */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-label text-[#B42254] font-medium truncate">
                      {item.client[locale]}
                    </p>
                    <h3 className="mt-1 font-display font-bold text-[19px] leading-snug text-[#120B1E]">
                      {item.title[locale]}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13.5px] text-[#4E465E] leading-relaxed line-clamp-3">
                      {item.description[locale]}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#120B1E]/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectReference(item)}
                      className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#B42254] text-white'
                          : 'bg-[#120B1E] text-white hover:bg-[#26183D]'
                      }`}
                    >
                      {isSelected ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isSelected
                          ? copy.portfolio.selectedAsReference
                          : copy.portfolio.useAsReference}
                      </span>
                    </button>

                    <a
                      href={item.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${copy.portfolio.viewOnInstagram}: ${item.title[locale]}`}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#120B1E]/16 text-[#120B1E] hover:border-[#B42254] hover:text-[#B42254] transition-colors shrink-0"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Footer Link to Full @p2kstudio Feed */}
        <div className="mt-10 text-center">
          <a
            href="https://www.instagram.com/p2kstudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-6 py-3 rounded-full border border-[#120B1E]/20 bg-white text-[#120B1E] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:border-[#B42254] hover:text-[#B42254] transition-colors"
          >
            <Instagram className="w-4 h-4" />
            <span>@p2kstudio · 282+ posts</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
