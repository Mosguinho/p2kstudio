import { useCallback, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { ContactFormState, HeroScene, Locale, PortfolioItem } from './types';
import { PORTFOLIO_ITEMS, UI_COPY } from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VitrineMarquee } from './components/VitrineMarquee';
import { EditorialStrip } from './components/EditorialStrip';
import { ServicesSection } from './components/ServicesSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { InteractivePortfolio } from './components/InteractivePortfolio';
import { SocialProofSection } from './components/SocialProofSection';
import { AboutMosaicSection } from './components/AboutMosaicSection';
import { FaqSection } from './components/FaqSection';
import { ContactFormSection } from './components/ContactFormSection';
import { Footer } from './components/Footer';
import { PortfolioLightbox } from './components/PortfolioLightbox';
import { SelectionDrawer } from './components/SelectionDrawer';
import { buildDirectWhatsAppUrl } from './utils/whatsapp';

const SECTION_IDS = [
  'inicio',
  'vitrine',
  'equipe',
  'servicos',
  'diferenciais',
  'portfolio',
  'provas',
  'sobre',
  'faq',
  'contato',
];

export function App() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [activeSection, setActiveSection] = useState('inicio');
  const [scrollProgress, setScrollProgress] = useState(0);

  const [form, setForm] = useState<ContactFormState>({
    name: '',
    selectedServices: ['story-maker'],
    referenceTitle: '',
    referenceUrl: '',
    eventType: '',
    dateAndLocation: '',
    details: '',
  });

  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [showCaseProof, setShowCaseProof] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const copy = UI_COPY[locale];

  // Sync HTML lang attribute, <title>, and meta description whenever locale changes
  useEffect(() => {
    const htmlLang = locale === 'pt' ? 'pt-BR' : locale === 'es' ? 'es' : 'en';
    document.documentElement.lang = htmlLang;
    document.title = copy.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', copy.seoDescription);
    }
  }, [locale, copy.seoTitle, copy.seoDescription]);

  // Track scroll progress bar + active section scroll-spy
  useEffect(() => {
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);

      const scrollMiddle = window.scrollY + window.innerHeight * 0.32;
      let current = 'inicio';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMiddle) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3000);
  }, []);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contato');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleService = useCallback((serviceId: string) => {
    setForm((prev) => {
      const exists = prev.selectedServices.includes(serviceId);
      const nextServices = exists
        ? prev.selectedServices.filter((s) => s !== serviceId)
        : [...prev.selectedServices, serviceId];
      return { ...prev, selectedServices: nextServices };
    });
  }, []);

  const handleSelectReference = useCallback(
    (item: PortfolioItem) => {
      setForm((prev) => ({
        ...prev,
        referenceTitle: `${item.title[locale]} (${item.client[locale]})`,
        referenceUrl: item.instagramUrl,
      }));
      showToast(
        locale === 'en'
          ? `Reference added: ${item.title.en}`
          : locale === 'es'
            ? `Referencia añadida: ${item.title.es}`
            : `Referência selecionada: ${item.title.pt}`
      );
    },
    [locale, showToast]
  );

  const handleSelectSceneForQuote = useCallback(
    (scene: HeroScene) => {
      const matched = PORTFOLIO_ITEMS.find((p) => p.id === scene.portfolioId);
      if (matched) {
        setForm((prev) => ({
          ...prev,
          referenceTitle: `${matched.title[locale]} (${matched.client[locale]})`,
          referenceUrl: matched.instagramUrl,
        }));
      }
      scrollToContact();
    },
    [locale, scrollToContact]
  );

  const handleInspectById = useCallback((portfolioId: string) => {
    const found = PORTFOLIO_ITEMS.find((p) => p.id === portfolioId);
    if (found) {
      setShowCaseProof(false);
      setLightboxItem(found);
    }
  }, []);

  const handleClearReference = useCallback(() => {
    setForm((prev) => ({ ...prev, referenceTitle: '', referenceUrl: '' }));
  }, []);

  const handleClearAll = useCallback(() => {
    setForm((prev) => ({
      ...prev,
      selectedServices: [],
      referenceTitle: '',
      referenceUrl: '',
    }));
  }, []);

  const selectionCount =
    form.selectedServices.length + (form.referenceTitle.trim() ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#0B0712] text-[#FAF8FC]">
      {/* Accessible Skip Link */}
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-5 focus:py-3 focus:rounded-full focus:bg-white focus:text-[#120B1E] focus:font-semibold focus:shadow-xl"
      >
        {copy.skipToContent}
      </a>

      {/* 1. Persistent Header & Trilingual Navigation */}
      <Header
        locale={locale}
        onChangeLocale={setLocale}
        selectionCount={selectionCount}
        onOpenDrawer={() => setDrawerOpen(true)}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
      />

      <main id="conteudo-principal">
        {/* 2. Interactive Circular Medallion Hero + Three.js 3D Aperture */}
        <HeroSection
          locale={locale}
          onInspectScene={handleInspectById}
          onSelectSceneForQuote={handleSelectSceneForQuote}
        />

        {/* 3. Signature Capsule Vitrine Marquee (Célia Cakes Structure) */}
        <VitrineMarquee
          locale={locale}
          selectedReferenceUrl={form.referenceUrl}
          onSelectReference={handleSelectReference}
          onInspectItem={(item) => {
            setShowCaseProof(false);
            setLightboxItem(item);
          }}
        />

        {/* 4. P2K crew at the ON TV USA mobile studio */}
        <EditorialStrip locale={locale} />

        {/* 5. Staggered Curated Services Selection (Célia Cakes Pedestal Geometry) */}
        <ServicesSection
          locale={locale}
          selectedServices={form.selectedServices}
          onToggleService={handleToggleService}
          onProceedToQuote={scrollToContact}
        />

        {/* 6. Key Commercial Differentials */}
        <DifferentialsSection locale={locale} />

        {/* 7. Full Interactive Filterable Portfolio + Lightbox */}
        <InteractivePortfolio
          locale={locale}
          selectedReferenceUrl={form.referenceUrl}
          onSelectReference={handleSelectReference}
          onInspectItem={(item) => {
            setShowCaseProof(false);
            setLightboxItem(item);
          }}
        />

        {/* 8. Verifiable Social Proof, Official NASA Award & ON TV Case Study */}
        <SocialProofSection
          locale={locale}
          onExpandCaseImage={() => {
            setLightboxItem(null);
            setShowCaseProof(true);
          }}
        />

        {/* 9. Founders & Behind the Scenes */}
        <AboutMosaicSection locale={locale} />

        {/* 10. Accessible Frequently Asked Questions */}
        <FaqSection locale={locale} />

        {/* 11 & 12. Contact / Quote Form with Rotating Rings + WhatsApp + Seamless Footer */}
        <ContactFormSection
          locale={locale}
          form={form}
          onChangeForm={setForm}
          onToggleService={handleToggleService}
          onClearReference={handleClearReference}
        >
          <Footer locale={locale} />
        </ContactFormSection>
      </main>

      {/* Modals & Drawers */}
      <PortfolioLightbox
        locale={locale}
        item={lightboxItem}
        showCaseProof={showCaseProof}
        isSelected={
          Boolean(lightboxItem && form.referenceUrl === lightboxItem.instagramUrl)
        }
        onClose={() => {
          setLightboxItem(null);
          setShowCaseProof(false);
        }}
        onSelectReference={(item) => {
          handleSelectReference(item);
          scrollToContact();
        }}
      />

      <SelectionDrawer
        open={drawerOpen}
        locale={locale}
        form={form}
        onClose={() => setDrawerOpen(false)}
        onRemoveService={handleToggleService}
        onClearReference={handleClearReference}
        onClearAll={handleClearAll}
        onGoToForm={() => {
          setDrawerOpen(false);
          scrollToContact();
        }}
      />

      {/* Non-intrusive Floating Direct WhatsApp Shortcut (Bottom-Right) */}
      <a
        href={buildDirectWhatsAppUrl(locale)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp P2K Studio +1 (407) 300-9010"
        className={`fixed bottom-5 right-5 z-30 ${activeSection === 'inicio' || activeSection === 'equipe' ? 'hidden sm:inline-flex' : 'inline-flex'} items-center justify-center w-13 h-13 rounded-full p2k-gradient-ring text-white shadow-[0_12px_32px_rgba(240,77,130,0.45)] hover:scale-105 transition-transform`}
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Accessible Live Feedback Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#120B1E] text-white border border-white/15 shadow-2xl text-xs sm:text-sm font-medium flex items-center gap-3 max-w-[92vw]"
        >
          <span className="w-2 h-2 rounded-full bg-[#F04D82] shrink-0" />
          <span className="truncate">{toastMsg}</span>
          <button
            type="button"
            onClick={() => {
              setToastMsg(null);
              scrollToContact();
            }}
            className="shrink-0 font-label text-[11px] uppercase tracking-wider text-[#F59342] hover:underline cursor-pointer"
          >
            {copy.nav.contact} →
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
