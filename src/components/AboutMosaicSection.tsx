import React from 'react';
import { Award, Instagram, MessageCircle, ArrowUpRight } from 'lucide-react';
import type { Locale } from '../types';
import { BRAND_CONTACT, UI_COPY } from '../data/content';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface AboutMosaicSectionProps {
  locale: Locale;
}

const MOSAIC_CIRCLES = [
  {
    src: '/images/p2k/founders-award-nasa.webp',
    alt: {
      pt: 'Yasser e Pam recebendo o Prêmio Tudo Para Brasileiros no NASA Kennedy Space Center',
      en: 'Yasser and Pam receiving the Tudo Para Brasileiros Award at NASA Kennedy Space Center',
      es: 'Yasser y Pam recibiendo el Premio Tudo Para Brasileiros en NASA Kennedy Space Center',
    },
    pos: '50% 22%',
  },
  {
    src: '/images/p2k/crew-team-ontv.webp',
    alt: {
      pt: 'Equipe P2K Studio & MKT completa em cobertura de evento em Orlando',
      en: 'Full P2K Studio & MKT crew covering an event in Orlando',
      es: 'Equipo completo de P2K Studio & MKT en cobertura de evento en Orlando',
    },
    pos: '50% 22%',
  },
  {
    src: '/images/p2k/foxtail-coffee-orlando.webp',
    alt: {
      pt: 'Captação visual de marca em Orlando — Foxtail Coffee Co.',
      en: 'Brand video capture in Orlando — Foxtail Coffee Co.',
      es: 'Captación visual de marca en Orlando — Foxtail Coffee Co.',
    },
    pos: '50% 45%',
  },
  {
    src: '/images/p2k/nasa-astronaut-dspark.webp',
    alt: {
      pt: 'Cobertura oficial de premiação com astronauta no NASA Kennedy Space Center',
      en: 'Official awards coverage with NASA astronaut at Kennedy Space Center',
      es: 'Cobertura oficial de premiación con astronauta en NASA Kennedy Space Center',
    },
    pos: '50% 20%',
  },
  {
    src: '/images/p2k/luxury-interior-detail.webp',
    alt: {
      pt: 'Captação editorial de detalhes e iluminação natural P2K Studio',
      en: 'Editorial interior details and natural light filming by P2K Studio',
      es: 'Captación editorial de detalles e iluminación natural por P2K Studio',
    },
    pos: '50% 50%',
  },
];

export const AboutMosaicSection: React.FC<AboutMosaicSectionProps> = ({
  locale,
}) => {
  const copy = UI_COPY[locale];

  const renderCenterBio = () => (
    <div className="text-center max-w-lg mx-auto py-4">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFECE8] border border-[#120B1E]/10 text-[#B42254] text-[11px] font-mono uppercase tracking-[0.14em]">
        <Award className="w-3.5 h-3.5" />
        <span>{copy.about.awardBadge}</span>
      </div>

      <h2 className="mt-4 font-display font-extrabold text-[28px] sm:text-[36px] leading-[1.1] text-[#120B1E]">
        {copy.about.title}
      </h2>

      {/* Direct Social & Phone Channels (Célia Cakes #atelier centerpiece pattern) */}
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
          <span>{BRAND_CONTACT.whatsappDisplay}</span>
        </a>
      </div>

      <div aria-hidden="true" className="my-6 mx-auto w-20 h-[1.5px] p2k-gradient-ring rounded-full" />

      <blockquote className="font-editorial italic text-[22px] sm:text-[26px] leading-[1.3] text-[#120B1E]">
        {copy.about.quote}
      </blockquote>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#B42254]">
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
          className="min-h-[44px] px-4 py-2 rounded-full bg-[#EFECE8] text-[#120B1E] text-xs font-mono inline-flex items-center gap-1.5 hover:bg-[#120B1E] hover:text-white transition-colors"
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

        {/* DESKTOP MOSAIC: 3 Top Circles + 2 Bottom Circles Flanking Center Bio (Exact Célia Cakes #atelier geometry) */}
        <div className="hidden lg:block">
          {/* Top Row: 3 Circular Medallions (Center elevated/larger with founders NASA photo) */}
          <div className="grid grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
            <figure className="flex justify-center">
              <div className="w-56 h-56 rounded-full overflow-hidden border-4 border-white shadow-[0_18px_46px_rgba(18,11,30,0.12)]">
                <img
                  src={MOSAIC_CIRCLES[1].src}
                  alt={MOSAIC_CIRCLES[1].alt[locale]}
                  loading="lazy"
                  width={448}
                  height={448}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: MOSAIC_CIRCLES[1].pos }}
                />
              </div>
            </figure>

            <figure className="flex flex-col items-center -translate-y-4">
              <div className="p-[4px] rounded-full p2k-gradient-ring shadow-[0_24px_60px_rgba(180,34,84,0.22)]">
                <div className="w-68 h-68 rounded-full overflow-hidden border-4 border-white">
                  <img
                    src={MOSAIC_CIRCLES[0].src}
                    alt={MOSAIC_CIRCLES[0].alt[locale]}
                    loading="lazy"
                    width={544}
                    height={544}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: MOSAIC_CIRCLES[0].pos }}
                  />
                </div>
              </div>
            </figure>

            <figure className="flex justify-center">
              <div className="w-56 h-56 rounded-full overflow-hidden border-4 border-white shadow-[0_18px_46px_rgba(18,11,30,0.12)]">
                <img
                  src={MOSAIC_CIRCLES[2].src}
                  alt={MOSAIC_CIRCLES[2].alt[locale]}
                  loading="lazy"
                  width={448}
                  height={448}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: MOSAIC_CIRCLES[2].pos }}
                />
              </div>
            </figure>
          </div>

          {/* Bottom Row: Left Circle | Center Bio & Contact | Right Circle */}
          <div className="mt-8 grid grid-cols-12 gap-6 items-center">
            <figure className="col-span-3 flex justify-center">
              <div className="w-52 h-52 rounded-full overflow-hidden border-4 border-white shadow-[0_18px_46px_rgba(18,11,30,0.12)]">
                <img
                  src={MOSAIC_CIRCLES[3].src}
                  alt={MOSAIC_CIRCLES[3].alt[locale]}
                  loading="lazy"
                  width={416}
                  height={416}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: MOSAIC_CIRCLES[3].pos }}
                />
              </div>
            </figure>

            <div className="col-span-6">{renderCenterBio()}</div>

            <figure className="col-span-3 flex justify-center">
              <div className="w-52 h-52 rounded-full overflow-hidden border-4 border-white shadow-[0_18px_46px_rgba(18,11,30,0.12)]">
                <img
                  src={MOSAIC_CIRCLES[4].src}
                  alt={MOSAIC_CIRCLES[4].alt[locale]}
                  loading="lazy"
                  width={416}
                  height={416}
                  className="w-full h-full object-cover"
                  style={{ objectPosition: MOSAIC_CIRCLES[4].pos }}
                />
              </div>
            </figure>
          </div>
        </div>

        {/* MOBILE / TABLET MOSAIC (Exact /estrutura-portfolio spec: 2 columns above, bio/contact in between, 2 columns below!) */}
        <div className="lg:hidden space-y-8">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-md mx-auto">
            {[MOSAIC_CIRCLES[0], MOSAIC_CIRCLES[1]].map((img, i) => (
              <figure key={i} className="flex justify-center">
                <div
                  className={`w-full aspect-square max-w-[190px] rounded-full overflow-hidden shadow-lg ${
                    i === 0 ? 'p-[3px] p2k-gradient-ring' : 'border-4 border-white'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt[locale]}
                    loading="lazy"
                    width={380}
                    height={380}
                    className={`w-full h-full object-cover rounded-full ${
                      i === 0 ? 'border-2 border-white' : ''
                    }`}
                    style={{ objectPosition: img.pos }}
                  />
                </div>
              </figure>
            ))}
          </div>

          {renderCenterBio()}

          <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-md mx-auto">
            {[MOSAIC_CIRCLES[3], MOSAIC_CIRCLES[2]].map((img, i) => (
              <figure key={i} className="flex justify-center">
                <div className="w-full aspect-square max-w-[190px] rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img
                    src={img.src}
                    alt={img.alt[locale]}
                    loading="lazy"
                    width={380}
                    height={380}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: img.pos }}
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
