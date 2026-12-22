export type Locale = 'pt' | 'en' | 'es';

export type PortfolioFilter =
  | 'featured'
  | 'all'
  | 'events'
  | 'brands'
  | 'realestate'
  | 'culture';

export interface LocalizedText {
  pt: string;
  en: string;
  es: string;
}

export interface HeroScene {
  id: string;
  portfolioId: string;
  image: string;
  objectPosition: string;
  arcText: LocalizedText;
  label: LocalizedText;
  location: string;
  accentHex: string;
  glowFrom: string;
  glowTo: string;
  captionLine: LocalizedText;
  floatMetricTop: LocalizedText;
  floatMetricBottom: LocalizedText;
  instagramUrl: string;
}

export interface PortfolioItem {
  id: string;
  title: LocalizedText;
  category: Exclude<PortfolioFilter, 'all' | 'featured'>;
  categoryLabel: LocalizedText;
  client: LocalizedText;
  location: string;
  format: LocalizedText;
  image: string;
  objectPosition: string;
  description: LocalizedText;
  deliverables: LocalizedText;
  instagramUrl: string;
  featuredIn?: 'marquee' | 'portfolio';
}

export interface ServiceOption {
  id: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  includes: {
    pt: string[];
    en: string[];
    es: string[];
  };
  idealFor: LocalizedText;
  image: string;
  featured?: boolean;
  quoteLabel: LocalizedText;
}

export interface DifferentialItem {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  highlight: LocalizedText;
}

export interface RealCommentProof {
  id: string;
  handle: string;
  verified?: boolean;
  quote: string;
  context: LocalizedText;
  postUrl: string;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ContactFormState {
  name: string;
  selectedServices: string[];
  referenceTitle: string;
  referenceUrl: string;
  eventType: string;
  dateAndLocation: string;
  details: string;
}
