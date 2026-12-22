import React from 'react';
import { Award, Instagram, MessageCircle, ArrowUpRight } from 'lucide-react';
import type { Locale } from '../types';
import { BRAND_CONTACT, UI_COPY } from '../data/content';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface AboutMosaicSectionProps {
  locale: Locale;
}

const PHOTOS = [
  {
    src: '/images/p2k/founders-award-nasa.webp',
    alt: {
      pt: 'Yasser e Pam com o Prêmio Tudo Para Brasileiros no Kennedy Space Center',
      en: 'Yasser and Pam with the Tudo Para Brasileiros Award at Kennedy Space Center',
      es: 'Yasser y Pam con el Premio Tudo Para Brasileiros en el Kennedy Space Center',
    },
  },
  {
    src: '/images/p2k/pam-podcast-studio.webp',
    alt: {
      pt: 'Pam conversando ao microfone em um estúdio de podcast',
      en: 'Pam speaking into a microphone in a podcast studio',
      es: 'Pam hablando al micrófono en un estudio de podcast',
    },
  },
];

export const AboutMosaicSection: React.FC<AboutMosaicSectionProps> = ({
  locale,
}) => {
  const copy = UI_COPY[locale];

  const bio = (
    <div className="text-center max-w-lg mx-auto py-4">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFECE8] border border-[#120B1E]/10 text-[#B42254] text-[11px] font-label uppercase tracking-[0.14em]">
        <Award className="w-3.5 h-3.5" />
        <span>{copy.about.awardBadge}</span>
      </div>

      <h2 className="mt-4 font-display font-extrabold text-[28px] sm:text-[36px] leading-[1.1] text-[#120B1E]">
        {copy.about.title}
      </h2>

      {/* Social and phone links */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <a
          href={BRAND_CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 py-2 rounded-full border border-[#120B1E]/18 bg-white text-[#120B1E] text-sm font-medium inline-flex items-center gap-2 hover:border-[#B42254] hover:text-[#B42254] transition-colors"
        >
          <Instagram className="w-4 h-4 text-[#B42254]" />
          <span>{BRAND_CONTACT.instagramHandle}</span>
        </a>
        <a
          href={buildDirectWhatsAppUrl(locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 py-2 rounded-full border border-[#120B1E]/18 bg-white text-[#120B1E] text-sm font-medium inline-flex items-center gap-2 hover:border-[#B42254] hover:text-[#B42254] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#B42254]" />
          <span className="font-label">{BRAND_CONTACT.whatsappDisplay}</span>
        </a>
      </div>

      <p className="mt-6 font-editorial italic text-[22px] sm:text-[26px] leading-[1.3] text-[#120B1E]">
        {copy.about.intro}
      </p>
      <p className="mt-3 font-label text-[11px] uppercase tracking-[0.18em] text-[#B42254]">
        {copy.about.foundersLine}
      </p>

      <div className="mt-5 space-y-3 text-sm text-[#4E465E] leading-relaxed">
        <p>{copy.about.storyP1}</p>
        <p>{copy.about.storyP2}</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={BRAND_CONTACT.sisterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-4 py-2 rounded-full bg-[#EFECE8] text-[#120B1E] text-xs font-label inline-flex items-center gap-1.5 hover:bg-[#120B1E] hover:text-white transition-colors"
        >
          <span>{copy.about.ecosystemNote}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );

  return (
    <section
      id="sobre"
      className="relative bg-[#F8F6F4] text-[#120B1E] py-20 sm:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center font-editorial italic text-[20px] sm:text-[24px] text-[#B42254] mb-8 sm:mb-12">
          {copy.about.eyebrow}
        </p>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center max-w-6xl mx-auto">
          <div className="relative w-full max-w-lg mx-auto aspect-[5/4]">
            <div className="absolute top-0 left-0 w-[88%] aspect-[3/2] rounded-[2rem] overflow-hidden shadow-xl">
              <img
                src={PHOTOS[0].src}
                alt={PHOTOS[0].alt[locale]}
                loading="lazy"
                width={900}
                height={600}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 w-[42%] aspect-square rounded-full p-1 p2k-gradient-ring shadow-xl">
              <img
                src={PHOTOS[1].src}
                alt={PHOTOS[1].alt[locale]}
                loading="lazy"
                width={440}
                height={440}
                className="w-full h-full object-cover object-[50%_36%] rounded-full border-4 border-[#F8F6F4]"
              />
            </div>
          </div>
          {bio}
        </div>
      </div>
    </section>
  );
};
