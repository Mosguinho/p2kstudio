import React from 'react';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  ExternalLink,
  Instagram,
  Maximize2,
  TrendingUp,
} from 'lucide-react';
import type { Locale } from '../types';
import {
  REAL_COMMENTS,
  UI_COPY,
  VERIFIED_BRANDS_COVERED,
  VERIFIED_CASE_STUDY,
} from '../data/content';
import { BrandArcUnderline } from './P2kLogo';

interface SocialProofSectionProps {
  locale: Locale;
  onExpandCaseImage: () => void;
}

export const SocialProofSection: React.FC<SocialProofSectionProps> = ({
  locale,
  onExpandCaseImage,
}) => {
  const copy = UI_COPY[locale];

  const formatMetric = (val: string) =>
    locale === 'en' ? val.replace(/\./g, ',') : val;

  const verifiedAria =
    locale === 'en'
      ? 'Verified account'
      : locale === 'es'
        ? 'Cuenta verificada'
        : 'Perfil verificado';

  const caseImgAlt =
    locale === 'en'
      ? 'Official case study cover for Festival da Costela ON TV USA — 124,936 organic views'
      : locale === 'es'
        ? 'Portada oficial del caso Festival da Costela ON TV USA — 124.936 vistas 100% orgánicas'
        : 'Capa oficial do case Festival da Costela ON TV USA — 124.936 visualizações 100% orgânico';

  return (
    <section
      id="provas"
      className="relative bg-[#0E0918] text-[#FAF8FC] py-20 sm:py-28 cinema-grain overflow-hidden"
    >
      {/* Accent Glow Echoing P2K Official Case Study Aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#F04D82]/12 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#F04D82]">
            {copy.proofs.eyebrow}
          </p>
          <h2 className="mt-2 font-display font-extrabold text-[clamp(1.65rem,6.4vw,3.4rem)] leading-[1.06] tracking-[-0.02em] text-white break-words">
            {copy.proofs.titleLead}{' '}
            <span className="relative inline-block text-[#F04D82]">
              <span>{copy.proofs.titleAccent}</span>
              <BrandArcUnderline className="w-full h-3 mt-0.5" variant="gradient" />
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#C4BCD2] leading-relaxed">
            {copy.proofs.subtitle}
          </p>
        </div>

        {/* Main Verified Case Study Card (Festival da Costela · ON TV USA) */}
        <div className="mt-12 sm:mt-16 rounded-[32px] bg-[#160F24] border border-white/12 p-6 sm:p-8 lg:p-10 shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Case Details & Exact Metrics */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F04D82] text-white text-[11px] font-mono font-semibold uppercase tracking-[0.14em]">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{copy.proofs.caseTag}</span>
              </span>

              <h3 className="font-display font-bold text-[24px] sm:text-[32px] leading-tight text-white">
                {copy.proofs.caseHeadline}
              </h3>

              {/* 4 Real Metrics — 1 col on ultra-narrow (<420px) and compact tabular numerals prevent any overflow */}
              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 sm:gap-4">
                {VERIFIED_CASE_STUDY.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#0D0816] border border-white/10 p-4 sm:p-5 min-w-0 overflow-hidden"
                  >
                    <p className="font-sans font-extrabold tracking-tight text-[clamp(1.5rem,5.5vw,2.25rem)] leading-none text-[#F5A623] tabular-nums">
                      {formatMetric(m.value)}
                    </p>
                    <p className="mt-2 text-xs sm:text-[13px] text-[#D7D0E4] leading-snug">
                      {m.label[locale]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Champion Interview Reel Highlight */}
              <div className="rounded-2xl bg-white/[0.04] border border-[#F04D82]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="font-display font-extrabold text-xl sm:text-2xl text-[#F04D82]">
                    {formatMetric(VERIFIED_CASE_STUDY.championReel.views)}
                  </span>{' '}
                  <span className="text-xs sm:text-sm text-[#FAF8FC]">
                    {VERIFIED_CASE_STUDY.championReel.label[locale]}
                  </span>
                </div>
                <a
                  href={VERIFIED_CASE_STUDY.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 min-h-[42px] px-4 py-2 rounded-full bg-white text-[#120B1E] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#F3EFF7] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#B42254]" />
                  <span>{copy.proofs.viewOfficialPost}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <blockquote className="font-editorial italic text-[20px] sm:text-[23px] text-[#E6E0F0] border-l-2 border-[#F59342] pl-4">
                {copy.proofs.caseQuote}
              </blockquote>
            </div>

            {/* Official Instagram Case Study Slide 1 Graphic (Expand CTA Placed Below so Footer Text Stays 100% Unobstructed) */}
            <div className="lg:col-span-5 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={onExpandCaseImage}
                className="group relative w-full max-w-[360px] rounded-[24px] overflow-hidden border border-white/15 shadow-2xl cursor-pointer"
              >
                <img
                  src={VERIFIED_CASE_STUDY.image}
                  alt={caseImgAlt}
                  loading="lazy"
                  width={900}
                  height={1125}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </button>
              <button
                type="button"
                onClick={onExpandCaseImage}
                className="min-h-[42px] px-4 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-mono border border-white/15 inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#F59342]" aria-hidden="true" />
                <span>{copy.proofs.expandProof}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Quantified Proof Cards (247K Collab + NASA Award) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href="https://www.instagram.com/filhasdapam/reel/Df0DY3eh4-X/"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[28px] bg-[#160F24] border border-white/12 p-6 sm:p-7 flex items-center justify-between gap-4 hover:border-[#F59342]/60 transition-colors"
          >
            <div>
              <p className="font-display font-extrabold text-[36px] sm:text-[44px] leading-none p2k-gradient-text">
                247K+
              </p>
              <p className="mt-2 text-sm text-[#D7D0E4]">
                {copy.proofs.viralCollabLabel}
              </p>
            </div>
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/[0.07] text-white group-hover:bg-[#F04D82] transition-colors shrink-0">
              <ArrowUpRight className="w-5 h-5" />
            </span>
          </a>

          <a
            href="https://www.instagram.com/p2kstudio/p/Dgup3d_jVrt/"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[28px] bg-[#160F24] border border-white/12 p-6 sm:p-7 flex items-center justify-between gap-4 hover:border-[#F5A623]/60 transition-colors"
          >
            <div className="flex items-start gap-4">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#F5A623]/15 border border-[#F5A623]/30 text-[#F5A623] shrink-0">
                <Award className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                  {copy.proofs.awardCardTitle}
                </h3>
                <p className="mt-1 text-sm text-[#D7D0E4]">
                  {copy.proofs.awardCardSub}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/[0.07] text-white group-hover:bg-[#F5A623] group-hover:text-[#120B1E] transition-colors shrink-0">
              <ArrowUpRight className="w-5 h-5" />
            </span>
          </a>
        </div>

        {/* Real Verbatim Public Comments from Instagram */}
        <div className="mt-14 sm:mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-[22px] sm:text-[26px] text-white">
                {copy.proofs.commentsTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#C4BCD2]">
                {copy.proofs.commentsSubtitle}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REAL_COMMENTS.map((c) => (
              <article
                key={c.id}
                className="rounded-2xl bg-[#160F24] border border-white/10 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-sm font-mono font-semibold text-white">
                    <span>{c.handle}</span>
                    {c.verified && (
                      <BadgeCheck
                        className="w-4 h-4 text-[#60A5FA] shrink-0"
                        aria-label={verifiedAria}
                      />
                    )}
                  </div>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#FAF8FC] leading-relaxed">
                    “{c.quote}”
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10">
                  <p className="text-[11px] text-[#C4BCD2] leading-snug">
                    {c.context[locale]}
                  </p>
                  <a
                    href={c.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-mono text-[#F59342] hover:text-[#F04D82] transition-colors"
                  >
                    <span>{copy.proofs.verifyComment}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Verified Brands & Events Covered */}
        <div className="mt-14 pt-10 border-t border-white/10 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C4BCD2]">
            {copy.proofs.brandsLabel}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {VERIFIED_BRANDS_COVERED.map((brand) => (
              <span
                key={brand}
                className="px-4 py-2 rounded-full bg-white/[0.05] border border-white/10 text-xs sm:text-[13px] font-medium text-[#E6E0F0]"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
