import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Instagram,
  Menu,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import type { Locale } from '../types';
import { BRAND_CONTACT, UI_COPY } from '../data/content';
import { P2kBadgeMark } from './P2kLogo';
import { buildDirectWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  locale: Locale;
  onChangeLocale: (locale: Locale) => void;
  selectionCount: number;
  onOpenDrawer: () => void;
  activeSection: string;
  scrollProgress: number;
}

const LOCALES: { code: Locale; label: string; title: string }[] = [
  { code: 'pt', label: 'PT', title: 'Português (Brasil)' },
  { code: 'en', label: 'EN', title: 'English' },
  { code: 'es', label: 'ES', title: 'Español' },
];

export const Header: React.FC<HeaderProps> = ({
  locale,
  onChangeLocale,
  selectionCount,
  onOpenDrawer,
  activeSection,
  scrollProgress,
}) => {
  const copy = UI_COPY[locale];
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  // Exact DOM top-to-bottom section order (Results before About)
  const navLinks = [
    { id: 'vitrine', matchIds: ['vitrine', 'portfolio'], label: copy.nav.portfolio },
    { id: 'servicos', matchIds: ['servicos'], label: copy.nav.services },
    { id: 'diferenciais', matchIds: ['diferenciais'], label: copy.nav.differentials },
    { id: 'provas', matchIds: ['provas'], label: copy.nav.proofs },
    { id: 'sobre', matchIds: ['equipe', 'sobre'], label: copy.nav.about },
    { id: 'faq', matchIds: ['faq'], label: copy.nav.faq },
    { id: 'contato', matchIds: ['contato'], label: copy.nav.contact },
  ];

  const mainNavAria =
    locale === 'en'
      ? 'Main navigation'
      : locale === 'es'
        ? 'Navegación principal'
        : 'Navegação principal';

  const mobileNavAria =
    locale === 'en'
      ? 'Mobile navigation'
      : locale === 'es'
        ? 'Menú móvil'
        : 'Menu móvel';

  const cycleLocale = () => {
    const order: Locale[] = ['pt', 'en', 'es'];
    const next = order[(order.indexOf(locale) + 1) % order.length];
    onChangeLocale(next);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setTimeout(() => menuButtonRef.current?.focus(), 20);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0712]/92 backdrop-blur-md border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)] py-2.5'
            : 'bg-gradient-to-b from-[#0B0712]/85 to-transparent py-3 sm:py-4'
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-3">
          {/* Original Brand Mark (compact below 480px so 320px/360px NEVER overflows) */}
          <a
            href="#inicio"
            className="shrink-0 inline-flex items-center gap-2 sm:gap-2.5 focus-visible:outline-offset-4"
          >
            <P2kBadgeMark
              size={36}
              className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 drop-shadow-[0_4px_14px_rgba(240,77,130,0.28)]"
            />
            <span className="flex flex-col leading-none text-left">
              <span className="font-brand text-[16px] sm:text-[19px] tracking-tight text-[#FAF8FC] whitespace-nowrap">
                <strong className="font-extrabold italic tracking-[-0.04em]">p2k</strong>
                <span className="font-medium tracking-[-0.01em]">Studio</span>
              </span>
              <span className="hidden sm:block mt-1 text-[9.5px] font-label uppercase tracking-[0.18em] text-[#C4BCD2] whitespace-nowrap">
                ORLANDO · FL
              </span>
            </span>
          </a>

          {/* Desktop Navigation (Single-line guaranteed across PT, EN, ES) */}
          <nav
            aria-label={mainNavAria}
            className="hidden xl:flex items-center gap-4 2xl:gap-6 min-w-0"
          >
            {navLinks.map((link) => {
              const isActive = link.matchIds.includes(activeSection);
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.13em] transition-colors py-2 ${
                    isActive
                      ? 'text-[#FAF8FC]'
                      : 'text-[#C4BCD2] hover:text-[#FAF8FC]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full p2k-gradient-ring"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Compact Locale Cycle Button on Ultra-Small Mobile (<480px) so 320px fits comfortably */}
            <button
              type="button"
              onClick={cycleLocale}
              title={
                locale === 'pt'
                  ? 'Trocar idioma (PT / EN / ES)'
                  : locale === 'en'
                    ? 'Switch language (PT / EN / ES)'
                    : 'Cambiar idioma (PT / EN / ES)'
              }
              className="min-[480px]:hidden inline-flex items-center justify-center min-w-[40px] h-10 px-2.5 rounded-full bg-white/[0.08] border border-white/16 text-[11px] font-label font-semibold text-[#FAF8FC] uppercase cursor-pointer"
            >
              {locale.toUpperCase()}
            </button>

            {/* Full 3-Language Switcher on >=480px */}
            <div
              role="group"
              aria-label="PT EN ES"
              className="hidden min-[480px]:flex items-center rounded-full bg-white/[0.07] border border-white/12 p-0.5"
            >
              {LOCALES.map((item) => {
                const active = locale === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLocale(item.code)}
                    aria-pressed={active}
                    title={item.title}
                    className={`min-w-[30px] sm:min-w-[34px] h-[30px] px-2 rounded-full text-[11px] font-label font-medium tracking-wider transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FAF8FC] text-[#120B1E] shadow-sm'
                        : 'text-[#C4BCD2] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Instagram Quick Link (Tablet/Desktop) */}
            <a
              href={BRAND_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @p2kstudio"
              className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.05] text-[#FAF8FC] hover:border-[#F04D82] hover:text-[#F04D82] transition-colors shrink-0"
            >
              <Instagram className="w-4 h-4" />
            </a>

            {/* Selection Counter Pill (WCAG 2.5.3 matching visible name) */}
            <button
              type="button"
              onClick={onOpenDrawer}
              className="relative inline-flex items-center justify-center gap-1.5 min-w-[44px] h-10 sm:h-11 px-2.5 sm:px-3.5 rounded-full border border-white/18 bg-white/[0.08] text-[#FAF8FC] text-[11.5px] font-medium hover:bg-white/[0.15] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#F59342]" aria-hidden="true" />
              <span className="hidden md:inline">{copy.selectionPill}</span>
              <span className="sr-only md:hidden">{copy.selectionPill}</span>
              {selectionCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[19px] h-[19px] px-1 rounded-full metric text-[10.5px] font-bold bg-[#F04D82] text-white">
                  {selectionCount}
                </span>
              )}
            </button>

            {/* Primary CTA Desktop (Single-line whitespace-nowrap across PT/EN/ES) */}
            <a
              href="#contato"
              className="hidden lg:inline-flex items-center gap-1.5 h-10 xl:h-11 px-4 xl:px-5 rounded-full p2k-gradient-ring text-white text-[11px] font-semibold uppercase tracking-[0.11em] shadow-[0_6px_24px_rgba(240,77,130,0.35)] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
            >
              <span>{copy.headerCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>

            {/* Mobile/Tablet Hamburger Menu (Guaranteed visible inside 320px+) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={copy.openMenu}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#120B1E] shadow-md hover:bg-[#F3EFF7] transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom Scroll Progress Cinema Hairline */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/[0.06]"
        >
          <div
            className="h-full p2k-gradient-ring origin-left transition-transform duration-100"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
          />
        </div>
      </header>

      {/* Accessible Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={copy.openMenu}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeMenu}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[86%] max-w-[360px] bg-[#0F0919] border-l border-white/12 text-[#FAF8FC] flex flex-col justify-between p-6 overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <span className="inline-flex items-center gap-2.5">
                  <P2kBadgeMark size={36} />
                  <span className="font-brand text-[19px] tracking-tight text-white">
                    <strong className="font-extrabold italic">p2k</strong>
                    <span className="font-medium">Studio</span>
                  </span>
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMenu}
                  aria-label={copy.closeMenu}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Full Language Switcher Inside Drawer (Great for 320px/360px users) */}
              <div className="mt-4 flex items-center justify-between gap-2 pb-4 border-b border-white/10">
                <span className="font-label text-[11px] uppercase tracking-[0.14em] text-[#C4BCD2]">
                  {locale === 'en' ? 'Language' : locale === 'es' ? 'Idioma' : 'Idioma'}
                </span>
                <div className="flex items-center rounded-full bg-white/[0.08] border border-white/12 p-0.5">
                  {LOCALES.map((item) => {
                    const active = locale === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => onChangeLocale(item.code)}
                        aria-pressed={active}
                        title={item.title}
                        className={`min-w-[38px] h-9 px-2.5 rounded-full text-xs font-label font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#FAF8FC] text-[#120B1E]'
                            : 'text-[#C4BCD2] hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <nav aria-label={mobileNavAria} className="mt-2 divide-y divide-white/10">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    className="flex items-center justify-between py-3.5 text-[17px] font-display font-semibold tracking-wide text-[#FAF8FC] hover:text-[#F04D82] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C4BCD2]" aria-hidden="true" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 space-y-3 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onOpenDrawer();
                }}
                className="w-full h-12 px-4 rounded-full border border-white/20 bg-white/[0.06] text-white text-sm font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#F59342]" aria-hidden="true" />
                <span>
                  {copy.selectionPill} (<span className="metric">{selectionCount}</span>)
                </span>
              </button>
              <a
                href={buildDirectWhatsAppUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 px-5 rounded-full p2k-gradient-ring text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg"
              >
                <span>{copy.about.talkWhatsApp}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <div className="pt-2 flex items-center justify-between text-xs text-[#C4BCD2] font-label">
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {BRAND_CONTACT.instagramHandle}
                </a>
                <span>{BRAND_CONTACT.location}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
