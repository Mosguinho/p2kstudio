import React from 'react';
import { Globe2, Layers, Sparkles, Timer } from 'lucide-react';
import type { Locale } from '../types';
import { DIFFERENTIALS, UI_COPY } from '../data/content';

interface DifferentialsSectionProps {
  locale: Locale;
}

const ICONS = [Sparkles, Globe2, Layers, Timer];

export const DifferentialsSection: React.FC<DifferentialsSectionProps> = ({
  locale,
}) => {
  const copy = UI_COPY[locale];

  return (
    <section
      id="diferenciais"
      className="relative bg-[#0B0712] text-[#FAF8FC] py-20 sm:py-28 cinema-grain overflow-hidden"
    >
      {/* Subtle Ambient Violet/Amber Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#8F26C8]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[360px] h-[360px] rounded-full bg-[#F04D82]/12 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#F59342]">
              {copy.differentials.eyebrow}
            </p>
            <h2 className="mt-3 font-display font-extrabold text-[clamp(1.6rem,5.2vw,2.85rem)] leading-[1.08] tracking-[-0.02em] text-[#FAF8FC] break-words">
              {copy.differentials.title}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#C4BCD2] leading-relaxed">
              {copy.differentials.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <article
                key={item.id}
                className="group relative rounded-[28px] p-6 sm:p-8 bg-[#140E20]/90 border border-white/10 hover:border-[#F04D82]/45 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/12 text-[#F59342] group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-2xl sm:text-3xl font-bold text-white/18 group-hover:text-[#F04D82]/60 transition-colors">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display font-bold text-[21px] sm:text-[23px] leading-snug text-[#FAF8FC]">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#C4BCD2] leading-relaxed">
                    {item.description[locale]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5A623]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F04D82]" />
                    {item.highlight[locale]}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
