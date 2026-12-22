import React from 'react';
import { ArrowUp, Globe2, Instagram, MapPin, MessageCircle } from 'lucide-react';
import type { Locale } from '../types';
import { BRAND_CONTACT, UI_COPY } from '../data/content';
import { P2kWordmark } from './P2kLogo';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  locale: Locale;
}

export const Footer: React.FC<FooterProps> = ({ locale }) => {
  const copy = UI_COPY[locale];

  const links = [
    { href: '#vitrine', label: copy.nav.portfolio },
    { href: '#servicos', label: copy.nav.services },
    { href: '#diferenciais', label: copy.nav.differentials },
    { href: '#provas', label: copy.nav.proofs },
    { href: '#sobre', label: copy.nav.about },
    { href: '#faq', label: copy.nav.faq },
  ];

  const footerNavAria =
    locale === 'en'
      ? 'Footer navigation'
      : locale === 'es'
        ? 'Navegación del pie de página'
        : 'Links do rodapé';

  return (
    <footer className="relative z-10 border-t border-[#120B1E]/12 bg-[#F3EFF7] text-[#120B1E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-8 text-center lg:text-left">
          {/* Brand Column */}
          <div className="flex flex-col items-center lg:items-start max-w-md">
            <a href="#inicio">
              <P2kWordmark theme="light" showSubtitle={true} subtitle="STORY & VIDEO MAKER" />
            </a>
            <p className="mt-3 font-editorial italic text-xl text-[#120B1E]">
              {copy.footer.tagline}
            </p>
            <p className="mt-2 text-xs text-[#4E465E] inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#B42254] shrink-0" />
              <span>{copy.footer.locationLine}</span>
            </p>
            <p className="mt-1 text-xs text-[#4E465E] inline-flex items-center gap-1.5">
              <Globe2 className="w-3.5 h-3.5 text-[#8F26C8] shrink-0" />
              <span>{copy.footer.languagesLine}</span>
            </p>
          </div>

          {/* Navigation & Direct Contacts */}
          <div className="flex flex-col items-center lg:items-end gap-5">
            <nav aria-label={footerNavAria} className="flex flex-wrap items-center justify-center lg:justify-end gap-x-5 gap-y-2">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="py-2 text-xs font-label uppercase tracking-[0.14em] text-[#4E465E] hover:text-[#B42254] transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5">
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-full bg-white border border-[#120B1E]/14 text-xs font-medium text-[#120B1E] inline-flex items-center gap-1.5 hover:border-[#B42254] hover:text-[#B42254] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#B42254]" />
                <span>{BRAND_CONTACT.instagramHandle}</span>
              </a>

              <a
                href={BRAND_CONTACT.sisterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-full bg-white border border-[#120B1E]/14 text-xs font-medium text-[#120B1E] inline-flex items-center gap-1.5 hover:border-[#8F26C8] hover:text-[#8F26C8] transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-[#8F26C8]" />
                <span>{BRAND_CONTACT.sisterHandle}</span>
              </a>

              <a
                href={buildDirectWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-full bg-[#120B1E] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#25173D] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#F59342]" />
                <span className="font-label">{BRAND_CONTACT.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Explicit Back-to-Top Button */}
        <div className="mt-10 pt-6 border-t border-[#120B1E]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4E465E]">
          <p>
            © {new Date().getFullYear()} {copy.footer.copyright}
          </p>

          <a
            href="#inicio"
            className="min-h-[44px] px-4 py-2 rounded-full border border-[#120B1E]/18 bg-white text-[#120B1E] text-xs font-label uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:border-[#B42254] hover:text-[#B42254] transition-colors"
          >
            <span>{copy.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
