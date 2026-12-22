import React, { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Instagram,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import type { ContactFormState, Locale } from '../types';
import { BRAND_CONTACT, SERVICES, UI_COPY } from '../data/content';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandArcUnderline } from './P2kLogo';

interface ContactFormSectionProps {
  locale: Locale;
  form: ContactFormState;
  onChangeForm: React.Dispatch<React.SetStateAction<ContactFormState>>;
  onToggleService: (serviceId: string) => void;
  onClearReference: () => void;
  children?: React.ReactNode;
}

export const ContactFormSection: React.FC<ContactFormSectionProps> = ({
  locale,
  form,
  onChangeForm,
  onToggleService,
  onClearReference,
  children,
}) => {
  const copy = UI_COPY[locale];
  const [submitted, setSubmitted] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [copied, setCopied] = useState(false);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }
    setNameError(false);
    setSubmitted(true);
  };

  const whatsappUrl = buildWhatsAppUrl(form, locale);
  const whatsappMessage = buildWhatsAppMessage(form, locale);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contato"
      className="relative bg-[#F3EFF7] text-[#120B1E] pt-20 sm:pt-28 overflow-hidden"
    >
      {/* Left Giant Rotating Watermark Ring (Célia Cakes #contato Signature Geometry) */}
      <svg
        viewBox="0 0 460 460"
        aria-hidden="true"
        className="hidden xl:block pointer-events-none absolute top-20 -left-[235px] w-[460px] h-[460px] opacity-[0.14] animate-spin-ring"
      >
        <defs>
          <path
            id="contactRingLeft"
            d="M 230, 230 m -190, 0 a 190,190 0 1,1 380,0 a 190,190 0 1,1 -380,0"
          />
        </defs>
        <text
          fill="#8F26C8"
          fontSize="16"
          fontWeight="600"
          letterSpacing="5"
          fontFamily="'Syne', sans-serif"
        >
          <textPath href="#contactRingLeft">{copy.contact.ringLeft}</textPath>
        </text>
      </svg>

      {/* Right Giant Rotating Watermark Ring */}
      <svg
        viewBox="0 0 460 460"
        aria-hidden="true"
        className="hidden xl:block pointer-events-none absolute top-28 -right-[235px] w-[460px] h-[460px] opacity-[0.14] animate-spin-ring-reverse"
      >
        <defs>
          <path
            id="contactRingRight"
            d="M 230, 230 m -190, 0 a 190,190 0 1,1 380,0 a 190,190 0 1,1 -380,0"
          />
        </defs>
        <text
          fill="#B42254"
          fontSize="16"
          fontWeight="600"
          letterSpacing="5"
          fontFamily="'Syne', sans-serif"
        >
          <textPath href="#contactRingRight">{copy.contact.ringRight}</textPath>
        </text>
      </svg>

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        {/* Heading */}
        <div className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B42254]">
            {copy.contact.eyebrow}
          </p>
          <h2 className="mt-2 font-display font-extrabold text-[clamp(1.55rem,6vw,3.25rem)] leading-[1.06] tracking-[-0.02em] text-[#120B1E] break-words">
            {copy.contact.titleLead}{' '}
            <span className="relative inline-block">
              <span>{copy.contact.titleAccent}</span>
              <BrandArcUnderline className="w-full h-3 mt-0.5" variant="gradient" />
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#4E465E] max-w-xl mx-auto leading-relaxed">
            {copy.contact.subtitle}
          </p>
        </div>

        {/* Form OR In-Place Confirmation Card (Célia Cakes Non-Disruptive UX) */}
        <div className="mt-10 rounded-[32px] bg-white border border-[#120B1E]/10 shadow-[0_24px_64px_rgba(18,11,30,0.08)] p-6 sm:p-9">
          {!submitted ? (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="p2k-name"
                  className="block text-xs font-mono uppercase tracking-[0.14em] text-[#120B1E] font-semibold mb-2"
                >
                  {copy.contact.nameLabel} <span className="text-[#B42254]">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="p2k-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => {
                    setNameError(false);
                    onChangeForm((prev) => ({ ...prev, name: e.target.value }));
                  }}
                  placeholder={copy.contact.namePlaceholder}
                  aria-invalid={nameError}
                  aria-describedby={nameError ? 'p2k-name-error' : undefined}
                  className={`w-full min-h-[48px] px-4 py-3 rounded-2xl bg-[#F8F6F4] border text-sm text-[#120B1E] placeholder:text-[#4E465E]/70 transition-colors ${
                    nameError
                      ? 'border-[#B42254] bg-[#FFF5F8]'
                      : 'border-[#120B1E]/14 focus:border-[#B42254] focus:bg-white'
                  }`}
                />
                {nameError && (
                  <p
                    id="p2k-name-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-[#B42254]"
                  >
                    {copy.contact.nameError}
                  </p>
                )}
              </div>

              {/* Selectable Services Checkboxes */}
              <fieldset>
                <legend className="block text-xs font-mono uppercase tracking-[0.14em] text-[#120B1E] font-semibold mb-2.5">
                  {copy.contact.servicesLabel}
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {SERVICES.map((svc) => {
                    const checked = form.selectedServices.includes(svc.id);
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => onToggleService(svc.id)}
                        aria-pressed={checked}
                        className={`min-h-[48px] px-3.5 py-2.5 rounded-2xl text-left text-xs font-semibold border transition-all flex items-center gap-2 cursor-pointer ${
                          checked
                            ? 'bg-[#120B1E] text-white border-[#120B1E] shadow-sm'
                            : 'bg-[#F8F6F4] text-[#120B1E] border-[#120B1E]/14 hover:border-[#B42254]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${
                            checked
                              ? 'bg-[#F04D82] text-white'
                              : 'border border-[#120B1E]/25 bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="leading-snug">{svc.title[locale]}</span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Editable Portfolio Reference Field + Auto-Linked Instagram Post */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="p2k-reference"
                    className="block text-xs font-mono uppercase tracking-[0.14em] text-[#120B1E] font-semibold"
                  >
                    {copy.contact.referenceLabel}
                  </label>
                  {(form.referenceTitle || form.referenceUrl) && (
                    <button
                      type="button"
                      onClick={onClearReference}
                      className="text-xs font-medium text-[#B42254] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>{copy.contact.clearReference}</span>
                    </button>
                  )}
                </div>

                <input
                  id="p2k-reference"
                  name="reference"
                  type="text"
                  value={form.referenceTitle}
                  onChange={(e) => {
                    const val = e.target.value;
                    onChangeForm((prev) => ({
                      ...prev,
                      referenceTitle: val,
                      // Clear linked post URL only if user erases the field completely
                      referenceUrl: val.trim() === '' ? '' : prev.referenceUrl,
                    }));
                  }}
                  placeholder={copy.contact.referencePlaceholder}
                  className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-[#F8F6F4] border border-[#120B1E]/14 text-sm text-[#120B1E] placeholder:text-[#4E465E]/70 focus:border-[#B42254] focus:bg-white transition-colors"
                />

                {form.referenceUrl && (
                  <div className="mt-2 px-3.5 py-2.5 rounded-xl bg-[#F3EFF7] border border-[#8F26C8]/20 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#4E465E] inline-flex items-center gap-1.5">
                      <Instagram className="w-3.5 h-3.5 text-[#B42254] shrink-0" />
                      <span>{copy.contact.referenceHint}</span>
                    </span>
                    <a
                      href={form.referenceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[#B42254] hover:underline inline-flex items-center gap-1 break-all"
                    >
                      <span>{form.referenceUrl.replace('https://www.', '')}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                )}
              </div>

              {/* Segment / Event Type & Date/Location (items-end keeps both inputs perfectly aligned horizontally) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                <div>
                  <label
                    htmlFor="p2k-event-type"
                    className="block text-xs font-mono uppercase tracking-[0.14em] text-[#120B1E] font-semibold mb-2"
                  >
                    {copy.contact.eventTypeLabel}
                  </label>
                  <select
                    id="p2k-event-type"
                    name="eventType"
                    value={form.eventType}
                    onChange={(e) =>
                      onChangeForm((prev) => ({ ...prev, eventType: e.target.value }))
                    }
                    className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-[#F8F6F4] border border-[#120B1E]/14 text-sm text-[#120B1E] focus:border-[#B42254] focus:bg-white transition-colors"
                  >
                    <option value="">{copy.contact.eventTypePlaceholder}</option>
                    {copy.contact.eventTypes.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="p2k-date-location"
                    className="block text-xs font-mono uppercase tracking-[0.14em] text-[#120B1E] font-semibold mb-2"
                  >
                    {copy.contact.dateLocationLabel}
                  </label>
                  <input
                    id="p2k-date-location"
                    name="dateAndLocation"
                    type="text"
                    value={form.dateAndLocation}
                    onChange={(e) =>
                      onChangeForm((prev) => ({
                        ...prev,
                        dateAndLocation: e.target.value,
                      }))
                    }
                    placeholder={copy.contact.dateLocationPlaceholder}
                    className="w-full min-h-[48px] px-4 py-3 rounded-2xl bg-[#F8F6F4] border border-[#120B1E]/14 text-sm text-[#120B1E] placeholder:text-[#4E465E]/70 focus:border-[#B42254] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Details */}
              <div>
                <label
                  htmlFor="p2k-details"
                  className="block text-xs font-mono uppercase tracking-[0.14em] text-[#120B1E] font-semibold mb-2"
                >
                  {copy.contact.detailsLabel}
                </label>
                <textarea
                  id="p2k-details"
                  name="details"
                  rows={3}
                  value={form.details}
                  onChange={(e) =>
                    onChangeForm((prev) => ({ ...prev, details: e.target.value }))
                  }
                  placeholder={copy.contact.detailsPlaceholder}
                  className="w-full px-4 py-3 rounded-2xl bg-[#F8F6F4] border border-[#120B1E]/14 text-sm text-[#120B1E] placeholder:text-[#4E465E]/70 focus:border-[#B42254] focus:bg-white transition-colors resize-y"
                />
              </div>

              {/* Confirmation Process Note (/estrutura-portfolio requirement) */}
              <div className="rounded-2xl bg-[#F8F6F4] border border-[#120B1E]/8 p-4 text-xs text-[#4E465E] leading-relaxed flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#B42254] shrink-0 mt-0.5" />
                <p>{copy.contact.confirmationNote}</p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full min-h-[54px] px-6 py-4 rounded-full p2k-gradient-ring text-white text-sm font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2.5 shadow-[0_14px_34px_rgba(240,77,130,0.34)] hover:brightness-110 transition-all cursor-pointer"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{copy.contact.submitBtn}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* In-Place Confirmation Card (Non-Disruptive Launch + Editable Return) */
            <div className="space-y-6 text-center" role="status" aria-live="polite">
              <div className="mx-auto w-14 h-14 rounded-full p2k-gradient-ring text-white flex items-center justify-center shadow-lg">
                <Check className="w-7 h-7" />
              </div>

              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#120B1E]">
                  {copy.contact.readyTitle} {form.name.trim()}!
                </h3>
                <p className="mt-2 text-sm text-[#4E465E]">
                  {copy.contact.readySubtitle}
                </p>
              </div>

              {/* Decoded Message Preview */}
              <div className="text-left rounded-2xl bg-[#F8F6F4] border border-[#120B1E]/12 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[#120B1E]/10">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B42254] font-semibold">
                    {copy.contact.previewLabel}
                  </span>
                  <span className="font-mono text-[11px] text-[#4E465E]">
                    {BRAND_CONTACT.whatsappDisplay}
                  </span>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#120B1E] leading-relaxed break-words">
                  {whatsappMessage}
                </pre>
              </div>

              {/* Primary Launch Full-Width + Secondary Copy & Edit Paired Below (Zero 2-line button wrapping!) */}
              <div className="space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[54px] px-7 py-3.5 rounded-full bg-[#120B1E] text-white text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 shadow-lg hover:bg-[#231639] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F59342]" aria-hidden="true" />
                  <span>{copy.contact.openWhatsAppNow}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full min-h-[48px] px-5 py-3 rounded-full border border-[#120B1E]/18 bg-white text-[#120B1E] text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-1.5 hover:border-[#B42254] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#B42254]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{copied ? copy.contact.copied : copy.contact.copyMessage}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full min-h-[48px] px-5 py-3 rounded-full border border-[#120B1E]/18 bg-[#F8F6F4] text-[#4E465E] text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-1.5 hover:text-[#120B1E] transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.contact.editRequest}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Seamlessly embedded Footer inside the same tonal band */}
      {children}
    </section>
  );
};
