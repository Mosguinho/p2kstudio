import type { ContactFormState, Locale } from '../types';
import { BRAND_CONTACT, SERVICES } from '../data/content';

export function buildWhatsAppMessage(
  form: ContactFormState,
  locale: Locale
): string {
  const serviceTitles = form.selectedServices
    .map((id) => {
      const svc = SERVICES.find((s) => s.id === id);
      return svc ? svc.title[locale] : id;
    })
    .filter(Boolean);

  if (locale === 'en') {
    const lines = [
      `Hi P2K Studio! I'm reaching out from your website to request a quote.`,
      form.name.trim() ? `*Name:* ${form.name.trim()}` : '',
      serviceTitles.length > 0
        ? `*Selected service(s):* ${serviceTitles.join(', ')}`
        : '',
      form.referenceTitle.trim()
        ? `*Portfolio reference:* ${form.referenceTitle.trim()}`
        : '',
      form.referenceUrl.trim()
        ? `*Original Instagram post:* ${form.referenceUrl.trim()}`
        : '',
      form.eventType.trim() ? `*Project / Event type:* ${form.eventType.trim()}` : '',
      form.dateAndLocation.trim()
        ? `*Estimated date & location:* ${form.dateAndLocation.trim()}`
        : '',
      form.details.trim() ? `*Details:* ${form.details.trim()}` : '',
      `Could you check availability and share a custom proposal?`,
    ].filter(Boolean);
    return lines.join('\n');
  }

  if (locale === 'es') {
    const lines = [
      `¡Hola P2K Studio! Vengo desde el sitio web para solicitar una cotización.`,
      form.name.trim() ? `*Nombre:* ${form.name.trim()}` : '',
      serviceTitles.length > 0
        ? `*Servicio(s) seleccionado(s):* ${serviceTitles.join(', ')}`
        : '',
      form.referenceTitle.trim()
        ? `*Referencia del portafolio:* ${form.referenceTitle.trim()}`
        : '',
      form.referenceUrl.trim()
        ? `*Publicación original en Instagram:* ${form.referenceUrl.trim()}`
        : '',
      form.eventType.trim() ? `*Tipo de evento / proyecto:* ${form.eventType.trim()}` : '',
      form.dateAndLocation.trim()
        ? `*Fecha estimada y ubicación:* ${form.dateAndLocation.trim()}`
        : '',
      form.details.trim() ? `*Detalles:* ${form.details.trim()}` : '',
      `¿Podrían verificar disponibilidad y enviarme una propuesta a medida?`,
    ].filter(Boolean);
    return lines.join('\n');
  }

  // Default PT-BR
  const lines = [
    `Olá P2K Studio! Vim pelo site e gostaria de solicitar um orçamento.`,
    form.name.trim() ? `*Nome:* ${form.name.trim()}` : '',
    serviceTitles.length > 0
      ? `*Serviço(s) selecionado(s):* ${serviceTitles.join(', ')}`
      : '',
    form.referenceTitle.trim()
      ? `*Referência do portfólio:* ${form.referenceTitle.trim()}`
      : '',
    form.referenceUrl.trim()
      ? `*Link do post original:* ${form.referenceUrl.trim()}`
      : '',
    form.eventType.trim() ? `*Segmento / Evento:* ${form.eventType.trim()}` : '',
    form.dateAndLocation.trim()
      ? `*Data prevista e local:* ${form.dateAndLocation.trim()}`
      : '',
    form.details.trim() ? `*Detalhes:* ${form.details.trim()}` : '',
    `Gostaria de verificar a disponibilidade de agenda e receber uma proposta sob medida!`,
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildWhatsAppUrl(form: ContactFormState, locale: Locale): string {
  const message = buildWhatsAppMessage(form, locale);
  return `https://wa.me/${BRAND_CONTACT.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export function buildDirectWhatsAppUrl(locale: Locale): string {
  const greeting: Record<Locale, string> = {
    pt: 'Olá P2K Studio! Vim pelo site e gostaria de saber mais sobre a cobertura de Story Maker e Video Maker.',
    en: 'Hi P2K Studio! I found you through your website and would love to learn more about your Story Maker & Video Maker coverage.',
    es: '¡Hola P2K Studio! Vengo desde el sitio web y me gustaría conocer más sobre sus servicios de Story Maker y Video Maker.',
  };
  return `https://wa.me/${BRAND_CONTACT.whatsappRaw}?text=${encodeURIComponent(greeting[locale])}`;
}
