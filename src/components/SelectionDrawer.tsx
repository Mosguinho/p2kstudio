import React, { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  MessageCircle,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { ContactFormState, Locale } from '../types';
import { SERVICES, UI_COPY } from '../data/content';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface SelectionDrawerProps {
  open: boolean;
  locale: Locale;
  form: ContactFormState;
  onClose: () => void;
  onRemoveService: (serviceId: string) => void;
  onClearReference: () => void;
  onClearAll: () => void;
  onGoToForm: () => void;
}

export const SelectionDrawer: React.FC<SelectionDrawerProps> = ({
  open,
  locale,
  form,
  onClose,
  onRemoveService,
  onClearReference,
  onClearAll,
  onGoToForm,
}) => {
  const copy = UI_COPY[locale];
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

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

  const closeLabel =
    locale === 'en'
      ? 'Close selection panel'
      : locale === 'es'
        ? 'Cerrar panel de selección'
        : 'Fechar painel de seleção';

  const removeWord =
    locale === 'en' ? 'Remove' : locale === 'es' ? 'Quitar' : 'Remover';

  const postLinkLabel =
    locale === 'en'
      ? 'Original Instagram post'
      : locale === 'es'
        ? 'Publicación original en Instagram'
        : 'Publicação original no Instagram';
  const hasItems =
    form.selectedServices.length > 0 || Boolean(form.referenceTitle.trim());
  const waUrl = buildWhatsAppUrl(form, locale);

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label={copy.drawer.title}
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="absolute right-0 top-0 bottom-0 w-[90%] max-w-[420px] bg-[#FAF8FC] text-[#120B1E] shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#120B1E]/10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B42254]" />
              <h2 className="font-display font-bold text-xl text-[#120B1E]">
                {copy.drawer.title}
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#EFECE8] text-[#120B1E] hover:bg-[#E4DFEC] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!hasItems ? (
            <div className="mt-10 text-center px-4 py-8 rounded-2xl bg-[#F3EFF7] border border-[#120B1E]/8">
              <p className="text-sm text-[#4E465E] leading-relaxed">
                {copy.drawer.empty}
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-6">
              {form.selectedServices.length > 0 && (
                <div>
                  <h3 className="font-label text-[11px] uppercase tracking-[0.16em] text-[#B42254] font-semibold mb-3">
                    {copy.drawer.servicesSection}
                  </h3>
                  <ul className="space-y-2.5">
                    {form.selectedServices.map((id) => {
                      const svc = SERVICES.find((s) => s.id === id);
                      if (!svc) return null;
                      return (
                        <li
                          key={id}
                          className="rounded-2xl bg-white border border-[#120B1E]/10 p-3.5 flex items-center justify-between gap-3"
                        >
                          <div>
                            <p className="font-display font-bold text-sm text-[#120B1E]">
                              {svc.title[locale]}
                            </p>
                            <p className="text-[11px] font-label text-[#4E465E]">
                              {svc.quoteLabel[locale]}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveService(id)}
                            aria-label={`${removeWord} ${svc.title[locale]}`}
                            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#4E465E] hover:bg-[#F3EFF7] hover:text-[#B42254] transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {form.referenceTitle.trim() && (
                <div>
                  <h3 className="font-label text-[11px] uppercase tracking-[0.16em] text-[#B42254] font-semibold mb-3">
                    {copy.drawer.referenceSection}
                  </h3>
                  <div className="rounded-2xl bg-white border border-[#120B1E]/10 p-4 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-[#120B1E]">
                        {form.referenceTitle}
                      </p>
                      {form.referenceUrl && (
                        <a
                          href={form.referenceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-[11px] font-label text-[#B42254] hover:underline break-all"
                        >
                          <span>{postLinkLabel}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={onClearReference}
                      aria-label={copy.contact.clearReference}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#4E465E] hover:bg-[#F3EFF7] hover:text-[#B42254] transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="pt-6 border-t border-[#120B1E]/10 space-y-2.5">
          <button
            type="button"
            onClick={onGoToForm}
            className="w-full min-h-[48px] px-5 py-3 rounded-full bg-[#120B1E] text-white text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 hover:bg-[#24163B] transition-colors cursor-pointer"
          >
            <span>{copy.drawer.goToForm}</span>
            <ArrowUpRight className="w-4 h-4 text-[#F59342]" />
          </button>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] px-5 py-3 rounded-full p2k-gradient-ring text-white text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{copy.drawer.directWhatsApp}</span>
          </a>

          {hasItems && (
            <button
              type="button"
              onClick={onClearAll}
              className="w-full min-h-[40px] text-xs font-label uppercase tracking-[0.14em] text-[#4E465E] hover:text-[#B42254] transition-colors cursor-pointer"
            >
              {copy.drawer.clearAll}
            </button>
          )}
        </div>
      </aside>
    </div>
  );
};
