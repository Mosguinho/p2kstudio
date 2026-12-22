import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, ChevronUp, Plus, Sparkles } from 'lucide-react';
import type { Locale, ServiceOption } from '../types';
import { SERVICES, UI_COPY } from '../data/content';
import { BrandArcUnderline } from './P2kLogo';

interface ServicesSectionProps {
  locale: Locale;
  selectedServices: string[];
  onToggleService: (serviceId: string) => void;
  onProceedToQuote: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  locale,
  selectedServices,
  onToggleService,
  onProceedToQuote,
}) => {
  const copy = UI_COPY[locale];
  const [expandedId, setExpandedId] = useState<string | null>('video-maker-reels');

  const toggleExpand = (id: string) => {
    setExpandedId((curr) => (curr === id ? null : id));
  };

  return (
    <section
      id="servicos"
      className="relative bg-[#EFECE8] text-[#120B1E] pt-16 sm:pt-24 pb-24 sm:pb-32 chamfer-bottom"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header with Curved Arc Accent */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-editorial italic text-[20px] sm:text-[24px] text-[#B42254]">
            {copy.services.eyebrow}
          </p>
          <h2 className="mt-1 font-display font-extrabold text-[clamp(1.6rem,6.2vw,3.35rem)] leading-[1.06] tracking-[-0.02em] text-[#120B1E] break-words">
            {copy.services.titleLead}{' '}
            <span className="relative inline-block">
              <span>{copy.services.titleAccent}</span>
              <BrandArcUnderline className="w-full h-3 mt-0.5" variant="gradient" />
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#4E465E] leading-relaxed">
            {copy.services.subtitle}
          </p>
        </div>

        {/* 3-Column Staggered Pedestal Grid (items-start prevents blank void inside collapsed sibling cards!) */}
        <div className="mt-12 lg:mt-20 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-start">
          {SERVICES.map((svc: ServiceOption) => {
            const isSelected = selectedServices.includes(svc.id);
            const isExpanded = expandedId === svc.id;
            const isCenterFeatured = Boolean(svc.featured);

            return (
              <article
                key={svc.id}
                className={`group relative flex flex-col rounded-[32px] bg-[#FAF8FC] border transition-all duration-300 overflow-hidden ${
                  isSelected
                    ? 'border-[#B42254] ring-2 ring-[#B42254]/25 shadow-[0_20px_50px_rgba(180,34,84,0.14)]'
                    : isCenterFeatured
                      ? 'border-[#120B1E]/14 shadow-[0_24px_56px_rgba(18,11,30,0.12)]'
                      : 'border-[#120B1E]/10 shadow-[0_12px_32px_rgba(18,11,30,0.06)] hover:shadow-[0_20px_44px_rgba(18,11,30,0.1)]'
                } ${isCenterFeatured ? 'lg:-translate-y-6' : ''}`}
              >
                {/* Top Visual Frame */}
                <div className="relative h-56 sm:h-64 overflow-hidden bg-[#140E20]">
                  <img
                    src={svc.image}
                    alt={svc.title[locale]}
                    loading="lazy"
                    width={640}
                    height={480}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: svc.objectPosition }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#120B1E]/85 via-[#120B1E]/25 to-transparent"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-mono uppercase tracking-[0.14em] ${
                        isCenterFeatured
                          ? 'p2k-gradient-ring text-white font-semibold shadow-md'
                          : 'bg-[#0B0712]/75 backdrop-blur-sm text-white border border-white/15'
                      }`}
                    >
                      {isCenterFeatured && <Sparkles className="w-3 h-3" />}
                      <span>{svc.eyebrow[locale]}</span>
                    </span>

                    {isSelected && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#B42254] text-white text-[10.5px] font-semibold">
                        <Check className="w-3 h-3" />
                        <span>OK</span>
                      </span>
                    )}
                  </div>

                  <p className="absolute bottom-3.5 left-4 right-4 text-[11px] font-mono uppercase tracking-[0.12em] text-[#F5A623]">
                    {svc.quoteLabel[locale]}
                  </p>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-[22px] leading-tight text-[#120B1E] group-hover:text-[#B42254] transition-colors">
                      {svc.title[locale]}
                    </h3>
                    <p className="mt-3 text-sm text-[#4E465E] leading-relaxed">
                      {svc.shortDesc[locale]}
                    </p>

                    {/* Expandable Scope List */}
                    <div className="mt-4 pt-4 border-t border-[#120B1E]/10">
                      <button
                        type="button"
                        onClick={() => toggleExpand(svc.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`scope-${svc.id}`}
                        className="w-full min-h-[40px] flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#120B1E] hover:text-[#B42254] transition-colors cursor-pointer"
                      >
                        <span>{copy.services.viewScope}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      {isExpanded && (
                        <div id={`scope-${svc.id}`} className="mt-3 space-y-3 text-left">
                          <p className="text-xs text-[#4E465E] leading-relaxed">
                            {svc.fullDesc[locale]}
                          </p>
                          <ul className="space-y-2">
                            {svc.includes[locale].map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-xs text-[#120B1E] leading-snug"
                              >
                                <Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B42254]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="pt-1 text-[11.5px] text-[#4E465E]">
                            <strong className="text-[#120B1E]">
                              {copy.services.idealForLabel}:
                            </strong>{' '}
                            {svc.idealFor[locale]}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Select Toggle Action */}
                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onToggleService(svc.id)}
                      aria-pressed={isSelected}
                      className={`w-full min-h-[48px] px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#120B1E] text-white shadow-md hover:bg-[#231738]'
                          : 'border border-[#120B1E]/22 bg-white text-[#120B1E] hover:border-[#B42254] hover:text-[#B42254]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-4 h-4 text-[#F59342]" />
                          <span>{copy.services.selectedService}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>{copy.services.selectService}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Proceed to Quote Banner */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            type="button"
            onClick={onProceedToQuote}
            className="min-h-[50px] px-7 py-3.5 rounded-full bg-[#120B1E] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2.5 shadow-[0_14px_34px_rgba(18,11,30,0.22)] hover:bg-[#24163B] transition-all cursor-pointer"
          >
            <span>{copy.services.proceedToQuote}</span>
            {selectedServices.length > 0 && (
              <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full bg-[#F04D82] text-white text-xs font-bold">
                {selectedServices.length}
              </span>
            )}
            <ArrowUpRight className="w-4 h-4 text-[#F59342]" />
          </button>
        </div>
      </div>
    </section>
  );
};
