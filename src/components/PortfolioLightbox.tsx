import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, Instagram, MapPin, Plus, X } from 'lucide-react';
import type { Locale, PortfolioItem } from '../types';
import { UI_COPY, VERIFIED_CASE_STUDY } from '../data/content';

interface PortfolioLightboxProps {
  locale: Locale;
  item: PortfolioItem | null;
  showCaseProof: boolean;
  isSelected: boolean;
  onClose: () => void;
  onSelectReference: (item: PortfolioItem) => void;
}

export const PortfolioLightbox: React.FC<PortfolioLightboxProps> = ({
  locale,
  item,
  showCaseProof,
  isSelected,
  onClose,
  onSelectReference,
}) => {
  const copy = UI_COPY[locale];
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const open = Boolean(item || showCaseProof);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={
        item ? item.title[locale] : copy.proofs.caseHeadline
      }
    >
      <div
        className="absolute inset-0 bg-[#07040C]/85 backdrop-blur-md"
        onClick={onClose}
      />

      {showCaseProof && !item ? (
        <div className="relative z-10 max-w-xl w-full rounded-[28px] bg-[#160F24] border border-white/15 overflow-hidden shadow-2xl p-4 sm:p-6 max-h-[92vh] overflow-y-auto">
          <div className="flex items-center justify-between gap-3 pb-4">
            <span className="font-label text-xs uppercase tracking-[0.14em] text-[#F04D82]">
              {copy.proofs.caseTag}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={copy.portfolio.closeModal}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <img
            src={VERIFIED_CASE_STUDY.image}
            alt="Case oficial Festival da Costela ON TV USA, 124.936 visualizações 100% orgânico"
            className="w-full h-auto rounded-2xl border border-white/10"
          />
          <div className="mt-4 flex justify-end">
            <a
              href={VERIFIED_CASE_STUDY.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-full p2k-gradient-ring text-white text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-2"
            >
              <Instagram className="w-4 h-4" />
              <span>{copy.proofs.viewOfficialPost}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      ) : item ? (
        <div className="relative z-10 w-full max-w-4xl rounded-[32px] bg-[#FAF8FC] text-[#120B1E] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[92vh] overflow-y-auto">
          {/* Close Button */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={copy.portfolio.closeModal}
            className="absolute top-3.5 right-3.5 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#120B1E]/85 text-white hover:bg-[#120B1E] transition-colors cursor-pointer shadow-md"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Full Photograph */}
          <div className="md:col-span-6 bg-[#0E0918] flex items-center justify-center max-h-[46vh] md:max-h-[84vh]">
            <img
              src={item.image}
              alt={`${item.title[locale]}, ${item.client[locale]}`}
              className="w-full h-full object-contain md:object-cover"
              style={{ objectPosition: item.objectPosition }}
            />
          </div>

          {/* Right Credits, Description, Original Link & Quote Selection */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F3EFF7] text-[#B42254] text-[11px] font-label uppercase tracking-[0.14em] font-semibold">
                {item.categoryLabel[locale]}
              </span>

              <h3 className="mt-3 font-display font-extrabold text-2xl sm:text-[28px] leading-tight text-[#120B1E]">
                {item.title[locale]}
              </h3>

              <p className="mt-3 text-sm text-[#4E465E] leading-relaxed">
                {item.description[locale]}
              </p>

              <dl className="mt-5 pt-5 border-t border-[#120B1E]/10 space-y-2.5 text-xs sm:text-[13px]">
                <div className="flex justify-between gap-3">
                  <dt className="font-label uppercase tracking-wider text-[#4E465E]">
                    {copy.portfolio.clientLabel}
                  </dt>
                  <dd className="font-semibold text-[#120B1E] text-right">
                    {item.client[locale]}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="font-label uppercase tracking-wider text-[#4E465E]">
                    {copy.portfolio.locationLabel}
                  </dt>
                  <dd className="font-medium text-[#120B1E] text-right inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#B42254]" />
                    <span>{item.location}</span>
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="font-label uppercase tracking-wider text-[#4E465E]">
                    {copy.portfolio.formatLabel}
                  </dt>
                  <dd className="font-medium text-[#120B1E] text-right">
                    {item.format[locale]}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="font-label uppercase tracking-wider text-[#4E465E]">
                    {copy.portfolio.deliverablesLabel}
                  </dt>
                  <dd className="font-medium text-[#120B1E] text-right">
                    {item.deliverables[locale]}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onSelectReference(item);
                  onClose();
                }}
                className="w-full min-h-[48px] px-5 py-3 rounded-full p2k-gradient-ring text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 shadow-lg hover:brightness-110 transition-all cursor-pointer"
              >
                {isSelected ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Plus className="w-4 h-4" />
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
                className="w-full min-h-[46px] px-5 py-2.5 rounded-full border border-[#120B1E]/18 bg-white text-[#120B1E] text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 hover:border-[#B42254] hover:text-[#B42254] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#B42254]" />
                <span>{copy.portfolio.viewOnInstagram}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
