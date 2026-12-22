import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Locale } from '../types';
import { FAQ_ITEMS, UI_COPY } from '../data/content';

interface FaqSectionProps {
  locale: Locale;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ locale }) => {
  const copy = UI_COPY[locale];
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="relative bg-[#EFECE8] text-[#120B1E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="font-editorial italic text-[20px] sm:text-[24px] text-[#B42254]">
            {copy.faq.eyebrow}
          </p>
          <h2 className="mt-1 font-display font-extrabold text-[28px] sm:text-[40px] leading-[1.1] text-[#120B1E]">
            {copy.faq.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4E465E]">
            {copy.faq.subtitle}
          </p>
        </div>

        <div className="mt-10 sm:mt-12 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#FAF8FC] border border-[#120B1E]/10 overflow-hidden transition-shadow hover:shadow-sm"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full min-h-[58px] px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display font-bold text-[15px] sm:text-[17px] leading-snug text-[#120B1E]">
                      {item.question[locale]}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#120B1E] text-white rotate-180'
                          : 'bg-[#EFECE8] text-[#120B1E]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#4E465E] leading-relaxed border-t border-[#120B1E]/8"
                  >
                    {item.answer[locale]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
