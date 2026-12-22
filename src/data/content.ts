import type {
  DifferentialItem,
  FaqItem,
  HeroScene,
  Locale,
  PortfolioCategory,
  PortfolioItem,
  RealCommentProof,
  ServiceOption,
} from '../types';

export const BRAND_CONTACT = {
  name: 'P2K Studio',
  displayName: 'Story Maker and Video Maker Orlando',
  instagramHandle: '@p2kstudio',
  instagramUrl: 'https://www.instagram.com/p2kstudio/',
  sisterHandle: '@p2k.mkt',
  sisterUrl: 'https://www.instagram.com/p2k.mkt/',
  founders: [
    { name: 'Pam', handle: '@filhasdapam', url: 'https://www.instagram.com/filhasdapam/' },
    { name: 'Yasser', handle: '@yassertreinador', url: 'https://www.instagram.com/yassertreinador/' },
  ],
  whatsappRaw: '14073009010',
  whatsappDisplay: '+1 (407) 300-9010',
  whatsappUrl: 'https://wa.me/14073009010',
  location: 'Orlando, FL — USA',
};

export const HERO_SCENES: HeroScene[] = [
  {
    id: 'scene-nasa',
    portfolioId: 'nasa-ptriska',
    image: '/images/p2k/nasa-stage-ptriska.webp',
    objectPosition: '50% 18%',
    arcText: {
      pt: 'STORY MAKER • TEMPO REAL • ORLANDO, FL • A VERDADE NO FRAME • ',
      en: 'STORY MAKER • REAL-TIME COVERAGE • ORLANDO, FL • TRUTH IN EVERY FRAME • ',
      es: 'STORY MAKER • TIEMPO REAL • ORLANDO, FL • LA VERDAD EN EL FRAME • ',
    },
    label: {
      pt: 'Prêmio NASA · Cobertura ao Vivo',
      en: 'NASA Award · Live Coverage',
      es: 'Premio NASA · Cobertura en Vivo',
    },
    location: 'Kennedy Space Center, FL',
    accentHex: '#F04D82',
    glowFrom: 'rgba(240, 77, 130, 0.24)',
    glowTo: 'rgba(143, 38, 200, 0.22)',
    captionLine: {
      pt: 'Você vive. A gente registra.',
      en: 'You live the moment. We capture it.',
      es: 'Tú vives el momento. Nosotros lo registramos.',
    },
    floatMetricTop: {
      pt: 'REC ● TEMPO REAL',
      en: 'REC ● REAL-TIME',
      es: 'REC ● TIEMPO REAL',
    },
    floatMetricBottom: {
      pt: '124.936 views · 100% orgânico',
      en: '124,936 views · 100% organic',
      es: '124.936 vistas · 100% orgánico',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/Dg-FinuyrT7/',
  },
  {
    id: 'scene-brands',
    portfolioId: 'foxtail-coffee',
    image: '/images/p2k/foxtail-coffee-orlando.webp',
    objectPosition: '50% 45%',
    arcText: {
      pt: 'VIDEO MAKER • CONTEÚDO QUE CONECTA • EMPRESAS & MARCAS • ',
      en: 'VIDEO MAKER • CONTENT THAT CONNECTS • BRANDS & BUSINESSES • ',
      es: 'VIDEO MAKER • CONTENIDO QUE CONECTA • MARCAS Y EMPRESAS • ',
    },
    label: {
      pt: 'Foxtail Coffee Co. · Marca & Atmosfera',
      en: 'Foxtail Coffee Co. · Brand & Atmosphere',
      es: 'Foxtail Coffee Co. · Marca y Atmósfera',
    },
    location: 'Orlando, FL',
    accentHex: '#F59342',
    glowFrom: 'rgba(245, 147, 66, 0.24)',
    glowTo: 'rgba(232, 93, 42, 0.20)',
    captionLine: {
      pt: 'Muito além de apertar REC.',
      en: 'More than just pressing REC.',
      es: 'Mucho más que presionar REC.',
    },
    floatMetricTop: {
      pt: '9:16 REELS · 4K',
      en: '9:16 REELS · 4K',
      es: '9:16 REELS · 4K',
    },
    floatMetricBottom: {
      pt: 'Português · English · Español',
      en: 'Português · English · Español',
      es: 'Português · English · Español',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DfHiIeRyS3B/',
  },
  {
    id: 'scene-luxury',
    portfolioId: 'luxury-villa',
    image: '/images/p2k/luxury-pool-villa.webp',
    objectPosition: '50% 45%',
    arcText: {
      pt: 'IMOBILIÁRIO & OPEN HOUSE • DRONE & REELS • ORLANDO, FL • ',
      en: 'LUXURY REAL ESTATE & OPEN HOUSE • DRONE & REELS • ORLANDO • ',
      es: 'INMOBILIARIO & OPEN HOUSE • DRONE & REELS • ORLANDO, FL • ',
    },
    label: {
      pt: 'Captação Imobiliária · Arquitetura & Luxo',
      en: 'Luxury Real Estate · Architecture & Film',
      es: 'Inmobiliario de Lujo · Arquitectura y Video',
    },
    location: 'College Park · Orlando, FL',
    accentHex: '#8F26C8',
    glowFrom: 'rgba(143, 38, 200, 0.26)',
    glowTo: 'rgba(240, 77, 130, 0.18)',
    captionLine: {
      pt: 'Seu momento, nossa perspectiva.',
      en: 'Your moment, our perspective.',
      es: 'Tu momento, nuestra perspectiva.',
    },
    floatMetricTop: {
      pt: 'DRONE & B-ROLL',
      en: 'DRONE & B-ROLL',
      es: 'DRONE Y B-ROLL',
    },
    floatMetricBottom: {
      pt: 'Prêmio NASA · Tudo Para Brasileiros',
      en: 'NASA Award · Tudo Para Brasileiros',
      es: 'Premio NASA · Tudo Para Brasileiros',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DgfkTkQRDjT/',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'nasa-ptriska',
    title: {
      pt: 'Prêmio NASA · Palco & Premiação',
      en: 'NASA Award · Stage & Ceremony',
      es: 'Premio NASA · Escenario y Premiación',
    },
    category: 'events',
    categoryLabel: {
      pt: 'Gala & Premiação',
      en: 'Gala & Awards',
      es: 'Gala y Premiación',
    },
    client: {
      pt: '@ptriska · Tudo Para Brasileiros',
      en: '@ptriska · Tudo Para Brasileiros',
      es: '@ptriska · Tudo Para Brasileiros',
    },
    location: 'NASA Kennedy Space Center, FL',
    format: {
      pt: 'Story Maker ao Vivo + Reel Highlights',
      en: 'Live Story Maker + Highlight Reel',
      es: 'Story Maker en Vivo + Reel Highlights',
    },
    image: '/images/p2k/nasa-stage-ptriska.webp',
    objectPosition: '50% 18%',
    description: {
      pt: 'Acompanhamento dedicado à @ptriska durante o Prêmio Tudo Para Brasileiros no NASA Kennedy Space Center — bastidores, discursos no palco e registros em tempo real.',
      en: 'Dedicated coverage accompanying @ptriska at the Tudo Para Brasileiros Award at NASA Kennedy Space Center — backstage, onstage speeches, and real-time storytelling.',
      es: 'Cobertura dedicada acompañando a @ptriska en el Premio Tudo Para Brasileiros en NASA Kennedy Space Center — bastidores, discurso en escenario y cobertura en tiempo real.',
    },
    deliverables: {
      pt: 'Stories em tempo real + Reel editado vertical',
      en: 'Real-time Stories + vertical edited Reel',
      es: 'Stories en tiempo real + Reel vertical editado',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/Dg-FinuyrT7/',
    featuredInMarquee: true,
  },
  {
    id: 'open-house-compass',
    title: {
      pt: 'Open House · College Park ($1.65M)',
      en: 'Open House · College Park ($1.65M)',
      es: 'Open House · College Park ($1.65M)',
    },
    category: 'realestate',
    categoryLabel: {
      pt: 'Imobiliário',
      en: 'Real Estate',
      es: 'Inmobiliario',
    },
    client: {
      pt: '18 E Steele Street · Compass',
      en: '18 E Steele Street · Compass',
      es: '18 E Steele Street · Compass',
    },
    location: 'College Park, Orlando — FL',
    format: {
      pt: 'Cobertura Open House + Reel Imobiliário',
      en: 'Open House Coverage + Property Reel',
      es: 'Cobertura Open House + Reel Inmobiliario',
    },
    image: '/images/p2k/open-house-compass.webp',
    objectPosition: '50% 42%',
    description: {
      pt: 'Cobertura de Open House de alto padrão em College Park (Orlando), valorizando a arquitetura moderna, o fluxo de visitantes e cada encontro estratégico.',
      en: 'High-end Open House coverage in College Park (Orlando), highlighting modern architecture, guest interactions, and key real estate details.',
      es: 'Cobertura de Open House de alto nivel en College Park (Orlando), destacando la arquitectura moderna, los detalles de la propiedad y cada encuentro.',
    },
    deliverables: {
      pt: 'Stories ao vivo + Reel cinematográfico da propriedade',
      en: 'Live Stories + cinematic property Reel',
      es: 'Stories en vivo + Reel cinematográfico',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DhEECpSpDb8/',
    featuredInMarquee: true,
  },
  {
    id: 'foxtail-coffee',
    title: {
      pt: 'Foxtail Coffee Co. · Brand Film',
      en: 'Foxtail Coffee Co. · Brand Film',
      es: 'Foxtail Coffee Co. · Brand Film',
    },
    category: 'brands',
    categoryLabel: {
      pt: 'Marca & Negócio',
      en: 'Brand & Business',
      es: 'Marca y Negocio',
    },
    client: {
      pt: 'Foxtail Coffee Co. · P2K Studio & MKT',
      en: 'Foxtail Coffee Co. · P2K Studio & MKT',
      es: 'Foxtail Coffee Co. · P2K Studio & MKT',
    },
    location: 'Orlando, FL',
    format: {
      pt: 'Captação Estratégica para Marcas',
      en: 'Strategic Brand Video Capture',
      es: 'Captación Estratégica para Marcas',
    },
    image: '/images/p2k/foxtail-coffee-orlando.webp',
    objectPosition: '50% 45%',
    description: {
      pt: 'Produção visual de atmosfera e posicionamento de marca, captando iluminação quente, arquitetura interna e detalhes que comunicam valor imediato.',
      en: 'Atmospheric brand cinematography highlighting warm lighting, interior texture, and storytelling frames built to elevate business positioning.',
      es: 'Producción visual de atmósfera y posicionamiento de marca, captando iluminación cálida, detalles del espacio e identidad visual.',
    },
    deliverables: {
      pt: 'Captação visual + edição para Reels e tráfego',
      en: 'Visual capture + Reels & ad-ready editing',
      es: 'Captación visual + edición para Reels y redes',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DfHiIeRyS3B/',
    featuredInMarquee: true,
  },
  {
    id: 'nasa-redcarpet',
    title: {
      pt: 'Red Carpet · Gero & Thaís Bonini',
      en: 'Red Carpet · Gero & Thaís Bonini',
      es: 'Alfombra Roja · Gero & Thaís Bonini',
    },
    category: 'events',
    categoryLabel: {
      pt: 'Tapete Vermelho',
      en: 'Red Carpet',
      es: 'Alfombra Roja',
    },
    client: {
      pt: 'Gero & Thaís Bonini · Prêmio NASA',
      en: 'Gero & Thaís Bonini · NASA Award',
      es: 'Gero & Thaís Bonini · Premio NASA',
    },
    location: 'Kennedy Space Center, FL',
    format: {
      pt: 'Story Maker VIP + Reels Highlights',
      en: 'VIP Story Maker + Highlight Reel',
      es: 'Story Maker VIP + Reels Highlights',
    },
    image: '/images/p2k/nasa-redcarpet-bonini.webp',
    objectPosition: '50% 22%',
    description: {
      pt: 'Cobertura personalizada de tapete vermelho e bastidores da premiação na NASA, eternizando trajetórias, conexões e chegadas marcantes.',
      en: 'Personalized red carpet and behind-the-scenes coverage at the NASA awards gala, capturing arrivals, connections, and celebration.',
      es: 'Cobertura personalizada de alfombra roja y bastidores en la gala de premiación en la NASA, eternizando cada conquista.',
    },
    deliverables: {
      pt: 'Acompanhamento exclusivo + entrega rápida pós-evento',
      en: 'Exclusive coverage + fast post-event delivery',
      es: 'Acompañamiento exclusivo + entrega ágil post-evento',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/Dg7gyIVSYrc/',
    featuredInMarquee: true,
  },
  {
    id: 'luxury-villa',
    title: {
      pt: 'Arquitetura & Piscina · Captação',
      en: 'Architecture & Pool · Film Capture',
      es: 'Arquitectura y Piscina · Filmación',
    },
    category: 'realestate',
    categoryLabel: {
      pt: 'Arquitetura & Luxo',
      en: 'Luxury & Film',
      es: 'Arquitectura y Lujo',
    },
    client: {
      pt: 'Produção Imobiliária · P2K Studio',
      en: 'Luxury Real Estate · P2K Studio',
      es: 'Producción Inmobiliaria · P2K Studio',
    },
    location: 'Orlando, FL',
    format: {
      pt: 'Video Maker + Takes Arquitetônicos',
      en: 'Video Maker + Architectural Takes',
      es: 'Video Maker + Tomas Arquitectónicas',
    },
    image: '/images/p2k/luxury-pool-villa.webp',
    objectPosition: '50% 50%',
    description: {
      pt: 'Captação em luz natural valorizando revestimentos, reflexos de água e amplitude espacial — conteúdo estratégico para corretores, construtoras e marcas.',
      en: 'Natural-light architectural filming emphasizing textures, water reflections, and spatial flow for luxury real estate and lifestyle brands.',
      es: 'Filmación con luz natural destacando materiales, reflejos de agua y amplitud para el mercado inmobiliario de lujo y marcas.',
    },
    deliverables: {
      pt: 'Takes verticais 4K + edição dinâmica',
      en: 'Vertical 4K takes + dynamic editing',
      es: 'Tomas verticales 4K + edición dinámica',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DgfkTkQRDjT/',
    featuredInMarquee: true,
  },
  {
    id: 'obsession-pizza',
    title: {
      pt: 'Obsession Pizza · Noite de Jogo',
      en: 'Obsession Pizza · Match Night',
      es: 'Obsession Pizza · Noche de Partido',
    },
    category: 'brands',
    categoryLabel: {
      pt: 'Gastronomia & Evento',
      en: 'Hospitality & Live',
      es: 'Gastronomía y Evento',
    },
    client: {
      pt: 'Obsession Pizza · Orlando',
      en: 'Obsession Pizza · Orlando',
      es: 'Obsession Pizza · Orlando',
    },
    location: 'Orlando, FL',
    format: {
      pt: 'Cobertura Gastronômica & Torcida ao Vivo',
      en: 'Hospitality & Live Crowd Coverage',
      es: 'Cobertura Gastronómica y Evento en Vivo',
    },
    image: '/images/p2k/obsession-pizza-night.webp',
    objectPosition: '50% 40%',
    description: {
      pt: 'Cobertura vibrante na Obsession Pizza durante a transmissão especial de jogo da Argentina — captando torcida, energia do salão e gastronomia.',
      en: 'Vibrant evening coverage at Obsession Pizza during a special Argentina football match watch party — energy, crowd emotion, and hospitality.',
      es: 'Cobertura vibrante en Obsession Pizza durante una noche especial de partido de Argentina — emoción de la hinchada y ambiente gastronómico.',
    },
    deliverables: {
      pt: 'Stories espontâneos + Reel de energia do local',
      en: 'Spontaneous Stories + venue energy Reel',
      es: 'Stories espontáneos + Reel de energía del lugar',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DeMmpjVRffh/',
    featuredInMarquee: true,
  },
  {
    id: 'nasa-astronaut',
    title: {
      pt: 'DS Park Service · Troféu com Astronauta',
      en: 'DS Park Service · Astronaut Award',
      es: 'DS Park Service · Trofeo con Astronauta',
    },
    category: 'events',
    categoryLabel: {
      pt: 'Premiação Corporativa',
      en: 'Corporate Award',
      es: 'Premiación Corporativa',
    },
    client: {
      pt: '@dsparkservice · Prêmio NASA',
      en: '@dsparkservice · NASA Award',
      es: '@dsparkservice · Premio NASA',
    },
    location: 'Kennedy Space Center, FL',
    format: {
      pt: 'Cobertura de Marca em Evento',
      en: 'Brand Event Coverage',
      es: 'Cobertura de Marca en Evento',
    },
    image: '/images/p2k/nasa-astronaut-dspark.webp',
    objectPosition: '50% 20%',
    description: {
      pt: 'Registro do momento histórico da @dsparkservice recebendo o troféu das mãos de um astronauta da NASA no Kennedy Space Center.',
      en: 'Documenting @dsparkservice receiving their award directly from a NASA astronaut onstage at Kennedy Space Center.',
      es: 'Registro del momento histórico de @dsparkservice recibiendo el trofeo de manos de un astronauta de la NASA en Kennedy Space Center.',
    },
    deliverables: {
      pt: 'Cobertura em tempo real + Reel institucional',
      en: 'Real-time coverage + brand highlight Reel',
      es: 'Cobertura en tiempo real + Reel institucional',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DgzyYBDSVc5/',
  },
  {
    id: 'luxury-interior',
    title: {
      pt: 'Detalhes & Atmosfera · B-Roll Editorial',
      en: 'Details & Atmosphere · Editorial B-Roll',
      es: 'Detalles y Atmósfera · B-Roll Editorial',
    },
    category: 'realestate',
    categoryLabel: {
      pt: 'Estética & Detalhes',
      en: 'Editorial Detail',
      es: 'Estética y Detalles',
    },
    client: {
      pt: 'P2K Studio · Verdade no Frame',
      en: 'P2K Studio · Truth in Every Frame',
      es: 'P2K Studio · La Verdad en el Frame',
    },
    location: 'Orlando, FL',
    format: {
      pt: 'B-Roll Estético & Captação Sensorial',
      en: 'Aesthetic B-Roll & Sensory Capture',
      es: 'B-Roll Estético y Captación Sensorial',
    },
    image: '/images/p2k/luxury-interior-detail.webp',
    objectPosition: '50% 50%',
    description: {
      pt: 'Olhar atento para texturas, iluminação e pequenos elementos que elevam a percepção de valor de ambientes e experiências.',
      en: 'Careful framing of textures, warm light, and subtle details that elevate brand and hospitality perception.',
      es: 'Mirada atenta a texturas, iluminación y detalles sutiles que elevan la percepción de valor de cada espacio y evento.',
    },
    deliverables: {
      pt: 'Banco de B-Rolls + edição minimalista',
      en: 'B-Roll library + refined editing',
      es: 'Banco de B-Rolls + edición minimalista',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/Df-HKrbpEQ5/',
  },
  {
    id: 'farmafit-event',
    title: {
      pt: 'FARMAFIT · Cobertura de Evento',
      en: 'FARMAFIT · Brand Event Coverage',
      es: 'FARMAFIT · Cobertura de Evento',
    },
    category: 'brands',
    categoryLabel: {
      pt: 'Evento de Marca',
      en: 'Brand Event',
      es: 'Evento de Marca',
    },
    client: {
      pt: 'FARMAFIT',
      en: 'FARMAFIT',
      es: 'FARMAFIT',
    },
    location: 'Orlando, FL',
    format: {
      pt: 'Story Maker + Captação de Convidados',
      en: 'Story Maker + Guest Capture',
      es: 'Story Maker + Captación de Invitados',
    },
    image: '/images/p2k/farmafit-event.webp',
    objectPosition: '50% 24%',
    description: {
      pt: 'Registro estratégico para fazer o evento continuar gerando valor e presença digital mesmo depois que as luzes se apagam.',
      en: 'Strategic event capture designed so the experience keeps generating authentic brand value long after the lights go down.',
      es: 'Registro estratégico para que el evento siga generando valor y presencia digital incluso después de terminar.',
    },
    deliverables: {
      pt: 'Stories ao vivo + acervo de Reels para pós-evento',
      en: 'Live Stories + post-event Reels bank',
      es: 'Stories en vivo + archivo de Reels post-evento',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DetyLeoSiyC/',
  },
  {
    id: 'times-square-pampa',
    title: {
      pt: 'Times Square NYC · Flórida Pampa',
      en: 'Times Square NYC · Flórida Pampa',
      es: 'Times Square NYC · Flórida Pampa',
    },
    category: 'culture',
    categoryLabel: {
      pt: 'Cultura & Viagem',
      en: 'Culture & Travel',
      es: 'Cultura y Viaje',
    },
    client: {
      pt: '@grupoflpampa · ON TV USA',
      en: '@grupoflpampa · ON TV USA',
      es: '@grupoflpampa · ON TV USA',
    },
    location: 'Times Square, New York — NY',
    format: {
      pt: 'Cobertura Cultural em Viagem (EN / PT)',
      en: 'Destination Cultural Coverage (EN / PT)',
      es: 'Cobertura Cultural en Viaje (EN / PT)',
    },
    image: '/images/p2k/times-square-flpampa.webp',
    objectPosition: '50% 72%',
    description: {
      pt: 'Cobertura bilíngue da cultura gaúcha no coração da Times Square em Nova York — levando tradição brasileira para o mundo em colab oficial.',
      en: 'Bilingual destination coverage capturing southern Brazilian Gaúcho heritage in the heart of Times Square, New York City.',
      es: 'Cobertura bilingüe de la cultura gaúcha en el corazón de Times Square, Nueva York — llevando tradición brasileña al mundo.',
    },
    deliverables: {
      pt: 'Cobertura em viagem + Reels bilíngues em colab',
      en: 'On-location travel filming + bilingual collab Reels',
      es: 'Cobertura en viaje + Reels bilingües en colaboración',
    },
    instagramUrl: 'https://www.instagram.com/grupoflpampa/reel/DeK3pdbRzph/',
  },
  {
    id: 'community-kig',
    title: {
      pt: 'Encontro KIG · Conexão & Emoção',
      en: 'KIG Gathering · Connection & Emotion',
      es: 'Encuentro KIG · Conexión y Emoción',
    },
    category: 'culture',
    categoryLabel: {
      pt: 'Comunidade & Encontros',
      en: 'Community & Networking',
      es: 'Comunidad y Encuentros',
    },
    client: {
      pt: 'Comunidade KIG · Orlando',
      en: 'KIG Community · Orlando',
      es: 'Comunidad KIG · Orlando',
    },
    location: 'Orlando, FL',
    format: {
      pt: 'Story Maker Documental & Espontâneo',
      en: 'Documentary & Candid Story Maker',
      es: 'Story Maker Documental y Espontáneo',
    },
    image: '/images/p2k/community-womens-event.webp',
    objectPosition: '50% 42%',
    description: {
      pt: 'Captação sensível de encontros femininos, abraços, discursos e momentos reais que fazem o público reviver a energia do evento.',
      en: 'Sensitive documentary capture of women’s networking circles, embraces, and genuine emotion that lets guests relive the event.',
      es: 'Captación sensible de encuentros comunitarios, abrazos y emociones reales que permiten revivir la energía del evento.',
    },
    deliverables: {
      pt: 'Stories espontâneos + Reel emocional',
      en: 'Candid Stories + emotional recap Reel',
      es: 'Stories espontáneos + Reel emocional',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DfAVWCmpYYs/',
  },
  {
    id: 'crew-ontv-podcast',
    title: {
      pt: 'ON TV USA · Estúdio Itinerante & Time',
      en: 'ON TV USA · Mobile Podcast & Crew',
      es: 'ON TV USA · Podcast Itinerante y Equipo',
    },
    category: 'events',
    categoryLabel: {
      pt: 'Produção Completa',
      en: 'Full Production',
      es: 'Producción Completa',
    },
    client: {
      pt: '@ontvusa · P2K Studio & MKT',
      en: '@ontvusa · P2K Studio & MKT',
      es: '@ontvusa · P2K Studio & MKT',
    },
    location: 'Orlando, FL',
    format: {
      pt: 'Equipe P2K + Bastidores + Palestrantes',
      en: 'Full P2K Crew + Backstage + Speakers',
      es: 'Equipo P2K + Bastidores + Ponentes',
    },
    image: '/images/p2k/crew-team-ontv.webp',
    objectPosition: '50% 24%',
    description: {
      pt: 'Cobertura completa com o time P2K acompanhando o estúdio itinerante de podcast da ON TV USA, palestrantes e bastidores.',
      en: 'Full P2K crew covering ON TV USA’s mobile podcast studio, featured speakers, real-time Stories, and complete behind-the-scenes.',
      es: 'Cobertura integral con el equipo P2K acompañando el estudio itinerante de podcast de ON TV USA, ponentes y bastidores.',
    },
    deliverables: {
      pt: 'Equipe dedicada + cobertura multiplataforma',
      en: 'Dedicated crew + multi-platform coverage',
      es: 'Equipo dedicado + cobertura multiplataforma',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/p/Dd6SWZyxl_8/',
  },
];

export const SERVICES: ServiceOption[] = [
  {
    id: 'story-maker',
    eyebrow: {
      pt: '01 · TEMPO REAL',
      en: '01 · REAL-TIME',
      es: '01 · TIEMPO REAL',
    },
    title: {
      pt: 'Story Maker & Cobertura ao Vivo',
      en: 'Real-Time Story Maker Coverage',
      es: 'Story Maker y Cobertura en Vivo',
    },
    shortDesc: {
      pt: 'Seu evento acontece e sua marca cresce junto, na hora — sem você precisar encostar no celular.',
      en: 'Your event happens and your brand grows live in the moment — without touching your phone.',
      es: 'Tu evento sucede y tu marca crece al instante — sin que tengas que tocar el teléfono.',
    },
    fullDesc: {
      pt: 'Cobertura estratégica completa em tempo real: divulgação pré-evento, Stories dinâmicos durante toda a programação, entrevistas com organizadores, artistas ou convidados e repercussão pós-evento.',
      en: 'Complete strategic live coverage: pre-event teasers, dynamic real-time Stories throughout the event, quick on-site interviews with hosts, guests, or exhibitors, and post-event momentum.',
      es: 'Cobertura estratégica en tiempo real: difusión previa, Stories dinámicos durante todo el evento, entrevistas con organizadores, artistas o invitados y repercusión post-evento.',
    },
    includes: {
      pt: [
        'Briefing prévio e roteiro de momentos-chave',
        'Stories publicados ou entregues em tempo real',
        'Entrevistas rápidas, bastidores e reações espontâneas',
        'Collabs estratégicas e material para dias de postagem',
      ],
      en: [
        'Pre-event briefing & key-moment shot list',
        'Live-posted or real-time delivered Stories',
        'Quick interviews, behind-the-scenes & candid reactions',
        'Strategic collabs & multi-day post-event content bank',
      ],
      es: [
        'Briefing previo y guión de momentos clave',
        'Stories publicados o entregados en tiempo real',
        'Entrevistas rápidas, bastidores y reacciones espontáneas',
        'Colaboraciones estratégicas y material para días de publicación',
      ],
    },
    idealFor: {
      pt: 'Festivais, congressos, palestras, 15 anos, casamentos, aniversários, inaugurações e premiações.',
      en: 'Festivals, conferences, talks, quinceañeras, weddings, birthdays, grand openings & award galas.',
      es: 'Festivales, congresos, conferencias, 15 años, bodas, cumpleaños, inauguraciones y galas.',
    },
    image: '/images/p2k/nasa-stage-ptriska.webp',
    objectPosition: '50% 18%',
    quoteLabel: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Custom quote via WhatsApp',
      es: 'Cotización vía WhatsApp',
    },
  },
  {
    id: 'video-maker-reels',
    eyebrow: {
      pt: '02 · MAIS PROCURADO',
      en: '02 · SIGNATURE CHOICE',
      es: '02 · MÁS SOLICITADO',
    },
    title: {
      pt: 'Video Maker, Reels Highlights & Produção',
      en: 'Video Maker, Highlight Reels & Production',
      es: 'Video Maker, Reels Highlights y Producción',
    },
    shortDesc: {
      pt: 'Reels cinematográficos e cobertura audiovisual integrada — do registro íntimo ao grande palco.',
      en: 'Cinematic Highlight Reels and integrated audiovisual production — from intimate milestones to major stages.',
      es: 'Reels cinematográficos y producción audiovisual integrada — de celebraciones íntimas a grandes escenarios.',
    },
    fullDesc: {
      pt: 'Captamos a verdade em cada frame com narrativa, trilha, edição precisa e legendas. Para produções de grande porte, nossa equipe cobre Reels Highlights, gravação para YouTube e transmissão ao vivo.',
      en: 'We capture truth in every frame through narrative, music, crisp editing, and subtitles. For large-scale events, our crew handles Highlight Reels, YouTube recording, and live streaming.',
      es: 'Captamos la verdad en cada frame con narrativa, música, edición precisa y subtítulos. En producciones de gran escala, cubrimos Reels Highlights, grabación para YouTube y transmisión en vivo.',
    },
    includes: {
      pt: [
        'Reels Highlights editados com narrativa, música e legendas',
        'Opção de equipe estendida para eventos de grande porte',
        'Gravação para YouTube e transmissão ao vivo (sob projeto)',
        'Entrega otimizada para Instagram, TikTok e redes sociais',
      ],
      en: [
        'Edited Highlight Reels with narrative, music & captions',
        'Multi-person crew option for large-scale productions',
        'YouTube recording & live streaming (by project scope)',
        'Optimized delivery for Instagram, TikTok & social channels',
      ],
      es: [
        'Reels Highlights editados con narrativa, música y subtítulos',
        'Opción de equipo ampliado para eventos de gran escala',
        'Grabación para YouTube y transmisión en vivo (según proyecto)',
        'Entrega optimizada para Instagram, TikTok y redes sociales',
      ],
    },
    idealFor: {
      pt: 'Eventos sociais (15 anos, casamentos), shows, universidades, galas, podcasts itinerantes e premiações.',
      en: 'Social milestones (quinceañeras, weddings), concerts, universities, galas, mobile podcasts & awards.',
      es: 'Eventos sociales (15 años, bodas), espectáculos, universidades, galas, podcasts itinerantes y premios.',
    },
    image: '/images/p2k/nasa-redcarpet-bonini.webp',
    objectPosition: '50% 22%',
    featured: true,
    quoteLabel: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Custom quote via WhatsApp',
      es: 'Cotización vía WhatsApp',
    },
  },
  {
    id: 'brands-realestate',
    eyebrow: {
      pt: '03 · EMPRESAS & IMÓVEIS',
      en: '03 · BRANDS & REAL ESTATE',
      es: '03 · MARCAS E INMUEBLES',
    },
    title: {
      pt: 'Captação para Empresas, Open House & Drone',
      en: 'Brand Content, Luxury Open House & Drone',
      es: 'Captación para Empresas, Open House y Drone',
    },
    shortDesc: {
      pt: 'Captação recorrente em Orlando para marcas, restaurantes, negócios com marketing próprio e imóveis de alto padrão.',
      en: 'Dedicated local filming in Orlando for brands, hospitality, teams with in-house marketing, and luxury real estate.',
      es: 'Filmación dedicada en Orlando para marcas, gastronomía, empresas con marketing propio e inmuebles de lujo.',
    },
    fullDesc: {
      pt: 'Já tem equipe de marketing, mas precisa de quem faça a captação profissional em Orlando? Ou busca produção completa unindo P2K Studio + P2K MKT? Filmamos seu negócio, Open House e takes com drone — inclusive formatos sem precisar aparecer na câmera.',
      en: 'Already have a marketing team but need reliable on-site filming in Orlando? Or want full strategy with P2K Studio + P2K MKT? We shoot businesses, luxury Open Houses, and drone takes — including faceless B-roll & voiceover formats.',
      es: '¿Ya tienes equipo de marketing pero necesitas quién filme profesionalmente en Orlando? ¿O buscas estrategia integral con P2K Studio + P2K MKT? Filmamos empresas, Open Houses de lujo y tomas con drone — incluso formatos sin aparecer en cámara.',
    },
    includes: {
      pt: [
        'Diárias de captação sob medida na região de Orlando',
        'Cobertura de Open House, tours imobiliários e takes de drone',
        'Formatos sem aparecer na câmera (B-roll, narração e bastidores)',
        'Integração opcional de estratégia e tráfego com a @p2k.mkt',
      ],
      en: [
        'Tailored filming sessions across Greater Orlando',
        'Luxury Open House coverage, property tours & drone takes',
        'Faceless brand formats (B-roll, narration & behind-the-scenes)',
        'Optional full digital strategy & paid media with @p2k.mkt',
      ],
      es: [
        'Jornadas de grabación a medida en Orlando y alrededores',
        'Cobertura de Open House, recorridos inmobiliarios y drone',
        'Formatos sin salir en cámara (B-roll, narración y bastidores)',
        'Integración opcional de estrategia y tráfico con @p2k.mkt',
      ],
    },
    idealFor: {
      pt: 'Corretores e construtoras, restaurantes, cafeterias, clínicas, prestadores de serviço e empresas locais.',
      en: 'Realtors & builders, restaurants, coffee shops, clinics, service businesses & local brands.',
      es: 'Agentes inmobiliarios, restaurantes, cafeterías, clínicas, empresas locales y marcas.',
    },
    image: '/images/p2k/open-house-compass.webp',
    objectPosition: '50% 42%',
    quoteLabel: {
      pt: 'Sob consulta via WhatsApp',
      en: 'Custom quote via WhatsApp',
      es: 'Cotización vía WhatsApp',
    },
  },
];

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'diff-strategy',
    number: '01',
    title: {
      pt: '50% Conteúdo, 50% Estratégia Real',
      en: '50% Content, 50% Real Strategy',
      es: '50% Contenido, 50% Estrategia Real',
    },
    description: {
      pt: 'Não é apenas apertar REC. Definimos o que postar, como postar, quando postar e com qual legenda — unindo narrativa, música, captação e collabs para alcance orgânico real.',
      en: 'It goes far beyond pressing REC. We plan what to post, how to post, when to post, and with what caption — combining narrative, music, framing, and strategic collabs.',
      es: 'Va mucho más allá de presionar REC. Planificamos qué publicar, cómo, cuándo y con qué copy — combinando narrativa, música, encuadre y colaboraciones estratégicas.',
    },
    highlight: {
      pt: 'Briefing prévio + direção no local',
      en: 'Pre-event briefing + on-site direction',
      es: 'Briefing previo + dirección en sitio',
    },
  },
  {
    id: 'diff-trilingual',
    number: '02',
    title: {
      pt: 'Atendimento Trilíngue Nativo',
      en: 'Native Trilingual Production',
      es: 'Producción Trilingüe Nativa',
    },
    description: {
      pt: 'Atuamos com fluidez em Português BR, English e Español — conduzindo entrevistas, bastidores e legendas para comunidades brasileiras, americanas e hispânicas em Orlando e nos EUA.',
      en: 'Fluent production in Portuguese, English, and Spanish — directing interviews, backstage stories, and captions across Brazilian, American, and Hispanic audiences in Orlando and nationwide.',
      es: 'Trabajamos con fluidez en Portugués, Inglés y Español — guiando entrevistas, bastidores y subtítulos para públicos brasileños, estadounidenses e hispanos en Orlando y EE. UU.',
    },
    highlight: {
      pt: 'Português · English · Español',
      en: 'Português · English · Español',
      es: 'Português · English · Español',
    },
  },
  {
    id: 'diff-crew',
    number: '03',
    title: {
      pt: 'Ecossistema P2K Studio & MKT',
      en: 'P2K Studio & MKT Ecosystem',
      es: 'Ecosistema P2K Studio & MKT',
    },
    description: {
      pt: 'De coberturas intimistas com Pam e Yasser até equipes de 6 profissionais para festivais, universidades e podcasts — com suporte opcional de social media e tráfego pago pela @p2k.mkt.',
      en: 'From intimate coverage led by Pam & Yasser to a 6-person crew for festivals, universities, and mobile podcasts — backed by optional social media & paid media via @p2k.mkt.',
      es: 'Desde coberturas íntimas con Pam y Yasser hasta un equipo de 6 profesionales para festivales, universidades y podcasts — con soporte opcional de redes y tráfico vía @p2k.mkt.',
    },
    highlight: {
      pt: 'Escalável para qualquer porte',
      en: 'Scalable for any event size',
      es: 'Escalable para cualquier formato',
    },
  },
  {
    id: 'diff-longevity',
    number: '04',
    title: {
      pt: 'Conteúdo que Rende por Semanas',
      en: 'Content That Lasts for Weeks',
      es: 'Contenido que Rinde Semanas',
    },
    description: {
      pt: 'Seu evento não termina quando as luzes se apagam. Enquanto você aproveita convidados e conexões, transformamos bastidores em material pronto para alimentar suas redes por dias e semanas.',
      en: 'Your event doesn’t end when the lights go off. While you stay present with guests and partners, we turn behind-the-scenes moments into weeks of authentic social content.',
      es: 'Tu evento no termina cuando se apagan las luces. Mientras disfrutas cada instante, transformamos los bastidores en material listo para alimentar tus redes durante semanas.',
    },
    highlight: {
      pt: 'Você vive · A gente registra',
      en: 'You live it · We capture it',
      es: 'Tú lo vives · Nosotros registramos',
    },
  },
];

export const VERIFIED_CASE_STUDY = {
  postUrl: 'https://www.instagram.com/p2kstudio/p/DgxtpzTkx7-/',
  image: '/images/p2k/case-festival-costela.webp',
  client: 'Festival da Costela · @ontvusa',
  location: 'Orlando, FL',
  metrics: [
    {
      value: '124.936',
      label: {
        pt: 'Visualizações (100% orgânico)',
        en: 'Views (100% organic)',
        es: 'Visualizaciones (100% orgánico)',
      },
    },
    {
      value: '81',
      label: {
        pt: 'Conteúdos (9 Reels · 1 Post · 71 Stories)',
        en: 'Deliverables (9 Reels · 1 Post · 71 Stories)',
        es: 'Contenidos (9 Reels · 1 Post · 71 Stories)',
      },
    },
    {
      value: '890',
      label: {
        pt: 'Compartilhamentos orgânicos',
        en: 'Organic shares',
        es: 'Veces compartido orgánicamente',
      },
    },
    {
      value: '+208',
      label: {
        pt: 'Novos seguidores na conta do cliente',
        en: 'New followers for the client',
        es: 'Nuevos seguidores para el cliente',
      },
    },
  ],
  championReel: {
    views: '27.247',
    label: {
      pt: 'visualizações em uma única entrevista (Vandenir de Souza)',
      en: 'views on a single interview Reel (Vandenir de Souza)',
      es: 'visualizaciones en una sola entrevista (Vandenir de Souza)',
    },
  },
};

export const REAL_COMMENTS: RealCommentProof[] = [
  {
    id: 'c-rodrigo',
    handle: '@rodrigofelipe_barber',
    verified: true,
    quote: 'Três anos que valeram por dez, hein? Parabéns pelo prêmio, Yasser e Pam! 🏆',
    context: {
      pt: 'Comentário público no post do Prêmio NASA',
      en: 'Public comment on the NASA Award post',
      es: 'Comentario público en la publicación del Premio NASA',
    },
    postUrl: 'https://www.instagram.com/p2kstudio/p/Dgup3d_jVrt/',
  },
  {
    id: 'c-mariana',
    handle: '@marianakaty_',
    verified: true,
    quote: 'Vocês são incríveis 🔥🔥🔥',
    context: {
      pt: 'Comentário público no post do Prêmio NASA',
      en: 'Public comment on the NASA Award post',
      es: 'Comentario público en la publicación del Premio NASA',
    },
    postUrl: 'https://www.instagram.com/p2kstudio/p/Dgup3d_jVrt/',
  },
  {
    id: 'c-cassia',
    handle: '@cassiadossantos.usa',
    quote: 'Vocês são ótimos',
    context: {
      pt: 'Comentário público na cobertura com equipe ON TV USA',
      en: 'Public comment on the ON TV USA crew coverage',
      es: 'Comentario público en la cobertura del equipo ON TV USA',
    },
    postUrl: 'https://www.instagram.com/p2kstudio/p/Dd6SWZyxl_8/',
  },
  {
    id: 'c-greco',
    handle: '@grecojiujitsu_',
    quote: 'Parabéns vcs merecem 👏👏👏👏',
    context: {
      pt: 'Cliente atendido em Belt Promotion · comentário no Prêmio NASA',
      en: 'Client covered at Belt Promotion · comment on NASA Award post',
      es: 'Cliente atendido en Belt Promotion · comentario en Premio NASA',
    },
    postUrl: 'https://www.instagram.com/p2kstudio/p/Dgup3d_jVrt/',
  },
];

export const VERIFIED_BRANDS_COVERED = [
  'ON TV USA',
  'Prêmio Tudo Para Brasileiros (NASA)',
  'Foxtail Coffee Co.',
  'Obsession Pizza',
  'The Assador',
  'Compass Open House',
  'FARMAFIT',
  'Grupo Flórida Pampa',
  'Greenview',
  '7th American Beauty Award',
  "Gala Women's Night",
  'Greco Jiu-Jitsu',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-diff',
    question: {
      pt: 'Qual a diferença entre Story Maker e Video Maker — e vocês fazem os dois?',
      en: 'What is the difference between a Story Maker and a Video Maker — do you offer both?',
      es: '¿Cuál es la diferencia entre Story Maker y Video Maker — ofrecen ambos?',
    },
    answer: {
      pt: 'Sim, fazemos os dois de forma integrada. O Story Maker foca na narrativa espontânea e em tempo real durante o evento (bastidores, chegada, reações e entrevistas para Stories). O Video Maker produz a captação cinematográfica e a edição final de Reels Highlights, vídeos institucionais, imobiliários ou gravações maiores.',
      en: 'Yes, we provide both seamlessly. A Story Maker focuses on spontaneous, real-time storytelling during your event (behind-the-scenes, arrivals, reactions, and quick interviews for Stories). A Video Maker handles cinematic filming and polished post-production for Highlight Reels, brand films, real estate tours, and larger productions.',
      es: 'Sí, ofrecemos ambos de forma integrada. El Story Maker se enfoca en la narrativa espontánea y en tiempo real durante el evento (bastidores, llegada, reacciones y entrevistas para Stories). El Video Maker realiza la filmación cinematográfica y edición final de Reels Highlights, videos de marca e inmobiliarios.',
    },
  },
  {
    id: 'faq-realtime',
    question: {
      pt: 'Como funciona a cobertura em tempo real durante o meu evento?',
      en: 'How does real-time coverage work during my event?',
      es: '¿Cómo funciona la cobertura en tiempo real durante mi evento?',
    },
    answer: {
      pt: 'Enquanto você vive o evento e recebe seus convidados, nossa equipe acompanha cada detalhe, registra bastidores e entrega ou publica os Stories em tempo real para que familiares, amigos e seguidores acompanhem tudo na hora — seguido depois por um Reels Highlights com os melhores momentos.',
      en: 'While you stay fully present with guests, our team captures key details and behind-the-scenes moments, delivering or publishing Stories in real time so friends, family, and followers experience the event live — followed by a curated Highlight Reel afterward.',
      es: 'Mientras vives el evento y atiendes a tus invitados, nuestro equipo registra cada detalle y entrega o publica Stories en tiempo real para que familiares, amigos y seguidores lo vivan al instante — seguido luego por un Reels Highlights.',
    },
  },
  {
    id: 'faq-briefing',
    question: {
      pt: 'Vocês fazem briefing e planejamento antes da data do evento ou da gravação?',
      en: 'Do you do pre-event briefing and planning before the shoot date?',
      es: '¿Realizan briefing y planificación antes de la fecha del evento o grabación?',
    },
    answer: {
      pt: 'Sempre. Antes de festas de 15 anos, casamentos, palestras, inaugurações ou diárias comerciais, fazemos um briefing detalhado para alinhar cronograma, pessoas importantes, objetivos de marca e estética desejada.',
      en: 'Always. Before quinceañeras, weddings, talks, grand openings, or brand filming days, we conduct a focused briefing to align your timeline, VIP guests, brand goals, and desired visual tone.',
      es: 'Siempre. Antes de fiestas de 15 años, bodas, conferencias, inauguraciones o jornadas comerciales, realizamos un briefing detallado para alinear horarios, momentos clave, invitados especiales y estética.',
    },
  },
  {
    id: 'faq-camera',
    question: {
      pt: 'Minha empresa precisa gravar falando para a câmera para contratar a P2K Studio?',
      en: 'Do I have to speak on camera to hire P2K Studio for my business?',
      es: '¿Necesito salir hablando a cámara para contratar a P2K Studio para mi empresa?',
    },
    answer: {
      pt: 'Não! Cada marca tem seu próprio jeito de se comunicar. Criamos vídeos estratégicos usando imagens do ambiente, bastidores, demonstração de serviço/produto, narrações e roteiros visuais sem exigir que você apareça falando diretamente para a câmera.',
      en: 'Not at all! Every brand has its own voice. We create strategic videos using space atmosphere, behind-the-scenes B-roll, product/service showcases, and voiceover storytelling without requiring on-camera talking heads.',
      es: '¡Para nada! Cada marca tiene su propia forma de comunicar. Creamos videos estratégicos con tomas del espacio, bastidores, demostraciones de producto/servicio y narración sin obligarte a hablar frente a cámara.',
    },
  },
  {
    id: 'faq-location',
    question: {
      pt: 'Onde vocês atendem e em quais idiomas trabalham?',
      en: 'Where are you based and which languages do you work in?',
      es: '¿Dónde trabajan y en qué idiomas atienden?',
    },
    answer: {
      pt: 'Nossa base é em Orlando, Flórida (atendendo toda a região de Central Florida), e também viajamos para coberturas especiais sob consulta — já realizamos produções até na Times Square em Nova York. Atendemos em Português BR, English e Español.',
      en: 'We are based in Orlando, Florida (serving all of Central Florida), and travel for destination coverage upon request — including productions in Times Square, New York City. We work natively in Portuguese, English, and Spanish.',
      es: 'Nuestra base está en Orlando, Florida (atendiendo toda Central Florida), y también viajamos para coberturas especiales bajo consulta — incluyendo producciones en Times Square, Nueva York. Atendemos en Portugués, Inglés y Español.',
    },
  },
  {
    id: 'faq-booking',
    question: {
      pt: 'Como funciona o orçamento e a reserva da minha data?',
      en: 'How do quotes and date reservations work?',
      es: '¿Cómo funcionan las cotizaciones y la reserva de fecha?',
    },
    answer: {
      pt: 'Cada projeto tem duração, formato e entregas diferentes, por isso trabalhamos com propostas personalizadas. Basta selecionar os serviços e referências desejados aqui no site e enviar pelo botão do WhatsApp (+1 407 300-9010): confirmamos disponibilidade de agenda e enviamos o orçamento sob medida.',
      en: 'Because every event and brand shoot has unique hours, scope, and deliverables, we provide tailored proposals. Select your preferred services and portfolio reference right here on the site and open WhatsApp (+1 407 300-9010): we check date availability and share your custom quote.',
      es: 'Como cada evento o grabación tiene duración y entregas específicas, preparamos propuestas a medida. Selecciona los servicios y referencias aquí en la página y envía tu consulta por WhatsApp (+1 407 300-9010): confirmamos disponibilidad y te enviamos la cotización.',
    },
  },
];

export const UI_COPY: Record<
  Locale,
  {
    seoTitle: string;
    seoDescription: string;
    skipToContent: string;
    nav: {
      portfolio: string;
      services: string;
      differentials: string;
      about: string;
      proofs: string;
      faq: string;
      contact: string;
    };
    headerCta: string;
    selectionPill: string;
    openMenu: string;
    closeMenu: string;
    hero: {
      badge: string;
      h1Line1: string;
      h1Line2: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      prevScene: string;
      nextScene: string;
      pauseMotion: string;
      resumeMotion: string;
      inspectFrame: string;
      scrollCue: string;
    };
    vitrine: {
      eyebrow: string;
      titleLead: string;
      titleAccent: string;
      subtitle: string;
      pauseTrack: string;
      resumeTrack: string;
      selectRef: string;
      selectedRef: string;
      openDetails: string;
      viewAllPortfolio: string;
    };
    editorial: {
      marquee: string;
      eyebrow: string;
      statement: string;
      footnote: string;
    };
    services: {
      eyebrow: string;
      titleLead: string;
      titleAccent: string;
      subtitle: string;
      selectService: string;
      selectedService: string;
      viewScope: string;
      proceedToQuote: string;
      includesTitle: string;
      idealForLabel: string;
    };
    differentials: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    portfolio: {
      eyebrow: string;
      titleLead: string;
      titleAccent: string;
      subtitle: string;
      categories: Record<PortfolioCategory, string>;
      useAsReference: string;
      selectedAsReference: string;
      viewOnInstagram: string;
      clientLabel: string;
      formatLabel: string;
      deliverablesLabel: string;
      locationLabel: string;
      closeModal: string;
    };
    about: {
      eyebrow: string;
      title: string;
      quote: string;
      foundersLine: string;
      storyP1: string;
      storyP2: string;
      awardBadge: string;
      crewCaption: string;
      followInstagram: string;
      talkWhatsApp: string;
      ecosystemNote: string;
    };
    proofs: {
      eyebrow: string;
      titleLead: string;
      titleAccent: string;
      subtitle: string;
      caseTag: string;
      caseHeadline: string;
      caseQuote: string;
      viewOfficialPost: string;
      expandProof: string;
      viralCollabLabel: string;
      awardCardTitle: string;
      awardCardSub: string;
      commentsTitle: string;
      commentsSubtitle: string;
      verifyComment: string;
      brandsLabel: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    contact: {
      eyebrow: string;
      titleLead: string;
      titleAccent: string;
      subtitle: string;
      ringLeft: string;
      ringRight: string;
      nameLabel: string;
      namePlaceholder: string;
      servicesLabel: string;
      referenceLabel: string;
      referencePlaceholder: string;
      referenceHint: string;
      clearReference: string;
      eventTypeLabel: string;
      eventTypePlaceholder: string;
      eventTypes: string[];
      dateLocationLabel: string;
      dateLocationPlaceholder: string;
      detailsLabel: string;
      detailsPlaceholder: string;
      confirmationNote: string;
      submitBtn: string;
      nameError: string;
      readyTitle: string;
      readySubtitle: string;
      openWhatsAppNow: string;
      copyMessage: string;
      copied: string;
      editRequest: string;
      previewLabel: string;
    };
    drawer: {
      title: string;
      empty: string;
      servicesSection: string;
      referenceSection: string;
      goToForm: string;
      directWhatsApp: string;
      clearAll: string;
    };
    footer: {
      tagline: string;
      locationLine: string;
      languagesLine: string;
      backToTop: string;
      copyright: string;
    };
  }
> = {
  pt: {
    seoTitle: 'P2K Studio — Story Maker & Video Maker em Orlando, FL',
    seoDescription:
      'Story Maker & Video Maker em Orlando, FL. Cobertura em tempo real, Reels Highlights e captação estratégica para eventos, empresas e imobiliário em PT, EN e ES.',
    skipToContent: 'Pular para o conteúdo principal',
    nav: {
      portfolio: 'Portfólio',
      services: 'Serviços',
      differentials: 'Diferenciais',
      about: 'Sobre',
      proofs: 'Resultados',
      faq: 'FAQ',
      contact: 'Contato',
    },
    headerCta: 'Orçamento',
    selectionPill: 'Seleção',
    openMenu: 'Abrir menu de navegação',
    closeMenu: 'Fechar menu',
    hero: {
      badge: 'Story & Video Maker · Orlando, FL',
      h1Line1: 'Você vive.',
      h1Line2: 'A gente registra.',
      subtitle:
        'Transformamos eventos, marcas e experiências em conteúdo real que conecta — cobertura em tempo real, Reels Highlights e produção audiovisual em Português, English e Español.',
      primaryCta: 'Solicitar Cobertura',
      secondaryCta: 'Explorar Trabalhos',
      prevScene: 'Cena anterior',
      nextScene: 'Próxima cena',
      pauseMotion: 'Pausar rotação',
      resumeMotion: 'Retomar rotação',
      inspectFrame: 'Abrir detalhes deste trabalho',
      scrollCue: 'Role para descobrir',
    },
    vitrine: {
      eyebrow: 'Registros reais do @p2kstudio',
      titleLead: 'VITRINE',
      titleAccent: 'EM FRAME',
      subtitle:
        'Cada trabalho vertical é pensado para o olhar mobile — escolha qualquer produção como referência e leve direto para sua cotação no WhatsApp.',
      pauseTrack: 'Pausar esteira',
      resumeTrack: 'Retomar esteira',
      selectRef: 'Usar como referência',
      selectedRef: 'Referência selecionada',
      openDetails: 'Ver detalhes e post',
      viewAllPortfolio: 'Ver portfólio interativo completo',
    },
    editorial: {
      marquee:
        'MUITO ALÉM DE APERTAR REC · A VERDADE NO FRAME · VOCÊ VIVE, A GENTE REGISTRA · ORLANDO & NYC · ',
      eyebrow: 'DIREÇÃO & ESTRATÉGIA EM TEMPO REAL',
      statement:
        '50% é o conteúdo. Os outros 50% são expertise: saber o que postar, como postar, quando postar e com qual legenda.',
      footnote: 'P2K Studio · Story Maker & Video Maker · Orlando, Florida',
    },
    services: {
      eyebrow: 'Formatos sob medida',
      titleLead: 'ESCOLHA SUA',
      titleAccent: 'COBERTURA',
      subtitle:
        'Selecione um ou mais serviços abaixo. Sua escolha vai editável para o formulário e gera a mensagem personalizada no WhatsApp.',
      selectService: 'Selecionar serviço',
      selectedService: 'Serviço selecionado',
      viewScope: 'Ver o que inclui',
      proceedToQuote: 'Montar orçamento com seleção',
      includesTitle: 'O que pode incluir',
      idealForLabel: 'Indicado para',
    },
    differentials: {
      eyebrow: 'Por que a P2K Studio',
      title: 'Muito além de gravar — entregamos presença e resultado',
      subtitle:
        'Do planejamento antes do evento à entrega orgânica pensada para engajar audiências nos Estados Unidos e no Brasil.',
    },
    portfolio: {
      eyebrow: 'Arquivo curado · 282+ publicações no Instagram',
      titleLead: 'PORTFÓLIO',
      titleAccent: 'INTERATIVO',
      subtitle:
        'Filtre por segmento, amplie cada trabalho real e verifique a publicação original diretamente no Instagram da P2K Studio.',
      categories: {
        all: 'Todos',
        events: 'Premiações & Eventos',
        brands: 'Empresas & Gastronomia',
        realestate: 'Imobiliário & Luxo',
        culture: 'Cultura & Comunidade',
      },
      useAsReference: 'Quero um projeto parecido',
      selectedAsReference: 'Selecionado no orçamento',
      viewOnInstagram: 'Abrir post original no Instagram',
      clientLabel: 'Cliente / Evento',
      formatLabel: 'Formato',
      deliverablesLabel: 'Entregas',
      locationLabel: 'Localização',
      closeModal: 'Fechar visualização',
    },
    about: {
      eyebrow: 'Quem faz acontecer',
      title: 'Pam, Yasser e o time P2K em Orlando',
      quote:
        '“Porque não é apenas sobre gravar. É sobre encontrar a verdade no frame e transformar momentos importantes em memórias que permanecem.”',
      foundersLine: 'PAM (@FILHASDAPAM) & YASSER (@YASSERTREINADOR) · ORLANDO,\u00A0FL',
      storyP1:
        'Em quase três anos construindo nossa história em Orlando, Flórida, transformamos a paixão por contar histórias reais em uma produtora ágil de Story Making, Video Making e estratégia digital — reconhecida com o Prêmio Tudo Para Brasileiros no NASA Kennedy Space Center.',
      storyP2:
        'Trabalhamos em sinergia com nossa agência irmã @p2k.mkt (Social Media, Tráfego Pago e Estratégia Digital), escalando desde registros íntimos até equipes completas para grandes festivais e marcas.',
      awardBadge: 'Premiados no NASA Kennedy Space Center',
      crewCaption: 'Equipe P2K Studio & MKT em operação · Orlando, FL',
      followInstagram: 'Seguir @p2kstudio',
      talkWhatsApp: 'Chamar no WhatsApp',
      ecosystemNote: 'Ecossistema completo com @p2k.mkt',
    },
    proofs: {
      eyebrow: 'Provas sociais 100% verificáveis',
      titleLead: 'OS NÚMEROS',
      titleAccent: 'NÃO MENTEM',
      subtitle:
        'Nenhum depoimento inventado: resultados reais documentados no feed oficial, premiação na NASA e comentários públicos de clientes e parceiros.',
      caseTag: 'CASE REAL DOCUMENTADO · ON TV USA',
      caseHeadline: 'Festival da Costela em Orlando — cobertura 100% orgânica em tempo real',
      caseQuote:
        '“Quando o cliente confia no processo e deixa o trabalho fluir, o resultado aparece — e aparece grande.”',
      viewOfficialPost: 'Ver case oficial no Instagram',
      expandProof: 'Ampliar imagem do case',
      viralCollabLabel: 'visualizações em Reel collab (@filhasdapam × @p2kstudio)',
      awardCardTitle: 'Prêmio Tudo Para Brasileiros · NASA',
      awardCardSub: 'Troféu recebido das mãos de um astronauta no Kennedy Space Center.',
      commentsTitle: 'Repercussão real nos comentários do Instagram',
      commentsSubtitle: 'Cada mensagem abaixo é pública e verificável na publicação original.',
      verifyComment: 'Ver comentário no post',
      brandsLabel: 'Marcas, eventos e projetos registrados pelo olhar da P2K Studio',
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Tudo o que você precisa saber antes de reservar',
      subtitle: 'Respostas diretas sobre como funciona nossa captação em Orlando e em viagem.',
    },
    contact: {
      eyebrow: 'Agenda aberta · Orlando & viagens sob consulta',
      titleLead: 'SOLICITE SEU',
      titleAccent: 'ORÇAMENTO',
      subtitle:
        'Personalize sua solicitação abaixo. Confirmamos disponibilidade de agenda e enviamos sua proposta diretamente pelo WhatsApp oficial.',
      ringLeft: 'P2K STUDIO • ORLANDO, FL • STORY & VIDEO MAKER • ',
      ringRight: 'VOCÊ VIVE • A GENTE REGISTRA • WHATSAPP • ',
      nameLabel: 'Seu nome',
      namePlaceholder: 'Como podemos te chamar?',
      servicesLabel: 'Serviços de interesse (clique para selecionar)',
      referenceLabel: 'Referência do portfólio escolhida (editável)',
      referencePlaceholder: 'Ex.: Prêmio NASA, Open House College Park ou outro estilo...',
      referenceHint: 'Link da publicação original incluído automaticamente na mensagem:',
      clearReference: 'Remover referência',
      eventTypeLabel: 'Tipo de evento ou projeto',
      eventTypePlaceholder: 'Selecione o segmento...',
      eventTypes: [
        'Evento Social (15 anos, Casamento, Aniversário)',
        'Evento Corporativo, Premiação ou Palestra',
        'Empresa, Marca ou Gastronomia (Captação)',
        'Imobiliário, Open House ou Drone',
        'Festival, Podcast ou Produção Completa',
        'Outro projeto personalizado',
      ],
      dateLocationLabel: 'Data prevista e cidade / local (opcional)',
      dateLocationPlaceholder: 'Ex.: 15 de maio · Orlando, FL',
      detailsLabel: 'Conte um pouco sobre a sua ideia (opcional)',
      detailsPlaceholder: 'Duração aproximada, objetivo, se precisa de Reels Highlights, idioma preferido...',
      confirmationNote:
        'Como funciona a confirmação: ao enviar, geramos sua mensagem pronta com os serviços e o link de referência para você abrir direto no WhatsApp da P2K Studio (+1 407 300-9010). Horário e valor são confirmados diretamente com Pam e Yasser.',
      submitBtn: 'Preparar Mensagem no WhatsApp',
      nameError: 'Por favor, informe seu nome para personalizar o atendimento.',
      readyTitle: 'Mensagem pronta para envio,',
      readySubtitle:
        'Confira o resumo abaixo e toque no botão para abrir o WhatsApp oficial da P2K Studio.',
      openWhatsAppNow: 'Enviar no WhatsApp Agora',
      copyMessage: 'Copiar texto',
      copied: 'Copiado!',
      editRequest: 'Editar solicitação',
      previewLabel: 'Prévia da mensagem personalizada',
    },
    drawer: {
      title: 'Sua Seleção P2K',
      empty: 'Selecione serviços ou trabalhos do portfólio para montar seu orçamento.',
      servicesSection: 'Serviços selecionados',
      referenceSection: 'Referência do portfólio',
      goToForm: 'Ir para o formulário',
      directWhatsApp: 'Enviar direto no WhatsApp',
      clearAll: 'Limpar seleção',
    },
    footer: {
      tagline: 'Transformando eventos e empresas em conteúdo que conecta.',
      locationLine: 'Orlando, Flórida — EUA · Atendimento local e viagens sob consulta',
      languagesLine: 'Atendimento em Português BR · English · Español',
      backToTop: 'Voltar ao topo',
      copyright: 'P2K Studio · Story Maker & Video Maker Orlando.',
    },
  },

  en: {
    seoTitle: 'P2K Studio — Story Maker & Video Maker in Orlando, FL',
    seoDescription:
      'Story Maker & Video Maker in Orlando, FL. Real-time event Stories, Highlight Reels, brand content & luxury real estate filming in English, Portuguese & Spanish.',
    skipToContent: 'Skip to main content',
    nav: {
      portfolio: 'Portfolio',
      services: 'Services',
      differentials: 'Why P2K',
      about: 'About',
      proofs: 'Results',
      faq: 'FAQ',
      contact: 'Contact',
    },
    headerCta: 'Get a Quote',
    selectionPill: 'Selected',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close menu',
    hero: {
      badge: 'Story & Video Maker · Orlando, FL',
      h1Line1: 'You live it.',
      h1Line2: 'We capture it.',
      subtitle:
        'We turn events, brands, and milestones into authentic content that connects — real-time Stories, Highlight Reels, and video production in English, Portuguese, and Spanish.',
      primaryCta: 'Request Coverage',
      secondaryCta: 'Explore Portfolio',
      prevScene: 'Previous scene',
      nextScene: 'Next scene',
      pauseMotion: 'Pause ring',
      resumeMotion: 'Resume ring',
      inspectFrame: 'View details for this project',
      scrollCue: 'Scroll to explore',
    },
    vitrine: {
      eyebrow: 'Real work from @p2kstudio',
      titleLead: 'SIGNATURE',
      titleAccent: 'FRAMES',
      subtitle:
        'Every vertical story is crafted for mobile impact — pick any real production as your visual reference and carry it straight to WhatsApp.',
      pauseTrack: 'Pause reel track',
      resumeTrack: 'Resume reel track',
      selectRef: 'Use as reference',
      selectedRef: 'Reference selected',
      openDetails: 'Details & original post',
      viewAllPortfolio: 'View full interactive portfolio',
    },
    editorial: {
      marquee:
        'MORE THAN PRESSING REC · TRUTH IN EVERY FRAME · YOU LIVE IT, WE CAPTURE IT · ORLANDO & NYC · ',
      eyebrow: 'REAL-TIME DIRECTION & STRATEGY',
      statement:
        '50% is the content. The other 50% is expertise: knowing what to post, how to post, when to post, and with the right caption.',
      footnote: 'P2K Studio · Story Maker & Video Maker · Orlando, Florida',
    },
    services: {
      eyebrow: 'Tailored production formats',
      titleLead: 'CHOOSE YOUR',
      titleAccent: 'COVERAGE',
      subtitle:
        'Select one or more services below. Your editable selection automatically fills the quote form and personalizes your WhatsApp inquiry.',
      selectService: 'Select service',
      selectedService: 'Service selected',
      viewScope: 'See what is included',
      proceedToQuote: 'Build quote with selection',
      includesTitle: 'What can be included',
      idealForLabel: 'Best suited for',
    },
    differentials: {
      eyebrow: 'Why P2K Studio',
      title: 'Far beyond filming — real presence and measurable reach',
      subtitle:
        'From pre-event creative briefings to organic storytelling crafted for multicultural audiences across Orlando and the United States.',
    },
    portfolio: {
      eyebrow: 'Curated archive · 282+ Instagram posts',
      titleLead: 'INTERACTIVE',
      titleAccent: 'PORTFOLIO',
      subtitle:
        'Filter by category, enlarge real frames, and verify every original publication directly on @p2kstudio.',
      categories: {
        all: 'All Work',
        events: 'Awards & Events',
        brands: 'Brands & Hospitality',
        realestate: 'Luxury Real Estate',
        culture: 'Culture & Community',
      },
      useAsReference: 'Request similar style',
      selectedAsReference: 'Added to quote',
      viewOnInstagram: 'Open original Instagram post',
      clientLabel: 'Client / Event',
      formatLabel: 'Format',
      deliverablesLabel: 'Deliverables',
      locationLabel: 'Location',
      closeModal: 'Close preview',
    },
    about: {
      eyebrow: 'Behind the lens',
      title: 'Pam, Yasser & the P2K crew in Orlando',
      quote:
        '“Because it is never just about hitting record. It is about finding the truth in every frame and turning defining moments into lasting stories.”',
      foundersLine: 'PAM (@FILHASDAPAM) & YASSER (@YASSERTREINADOR) · ORLANDO,\u00A0FL',
      storyP1:
        'Over nearly three years building our studio in Orlando, Florida, we turned our passion for authentic storytelling into an agile Story Making and Video Making powerhouse — honored with the Tudo Para Brasileiros Award at NASA Kennedy Space Center.',
      storyP2:
        'Together with our sister agency @p2k.mkt (Social Media, Paid Ads & Digital Strategy), we scale seamlessly from intimate milestones to 6-person crews for festivals, podcasts, and corporate brands.',
      awardBadge: 'Honored at NASA Kennedy Space Center',
      crewCaption: 'P2K Studio & MKT crew on set · Orlando, FL',
      followInstagram: 'Follow @p2kstudio',
      talkWhatsApp: 'Chat on WhatsApp',
      ecosystemNote: 'Full digital ecosystem with @p2k.mkt',
    },
    proofs: {
      eyebrow: '100% verifiable social proof',
      titleLead: 'THE NUMBERS',
      titleAccent: 'DON’T LIE',
      subtitle:
        'Zero fabricated testimonials: verified organic reach from our feed, recognition at NASA Kennedy Space Center, and public Instagram comments.',
      caseTag: 'DOCUMENTED CASE STUDY · ON TV USA',
      caseHeadline: 'Festival da Costela in Orlando — 100% organic real-time coverage',
      caseQuote:
        '“When the client trusts the creative process and lets the storytelling flow, results show up — and they show up big.”',
      viewOfficialPost: 'Inspect official Instagram post',
      expandProof: 'Expand case cover',
      viralCollabLabel: 'views on a collab Reel (@filhasdapam × @p2kstudio)',
      awardCardTitle: 'Tudo Para Brasileiros Award · NASA',
      awardCardSub: 'Trophy received directly from a NASA astronaut at Kennedy Space Center.',
      commentsTitle: 'Real community feedback on Instagram',
      commentsSubtitle: 'Every comment below is public and linked straight to its original post.',
      verifyComment: 'Verify comment on post',
      brandsLabel: 'Brands, venues & events filmed by P2K Studio',
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'Everything to know before booking your date',
      subtitle: 'Clear answers about how our filming and real-time coverage works in Orlando and beyond.',
    },
    contact: {
      eyebrow: 'Bookings open · Orlando & travel upon request',
      titleLead: 'REQUEST YOUR',
      titleAccent: 'CUSTOM QUOTE',
      subtitle:
        'Customize your inquiry below. We verify date availability and share your tailored proposal directly on WhatsApp.',
      ringLeft: 'P2K STUDIO • ORLANDO, FL • STORY & VIDEO MAKER • ',
      ringRight: 'YOU LIVE IT • WE CAPTURE IT • WHATSAPP • ',
      nameLabel: 'Your name',
      namePlaceholder: 'How should we address you?',
      servicesLabel: 'Services of interest (click to toggle)',
      referenceLabel: 'Selected portfolio reference (editable)',
      referencePlaceholder: 'e.g., NASA Award, College Park Open House, or custom style...',
      referenceHint: 'Original Instagram link automatically included in your message:',
      clearReference: 'Remove reference',
      eventTypeLabel: 'Event or project type',
      eventTypePlaceholder: 'Select category...',
      eventTypes: [
        'Social Event (Quinceañera, Wedding, Birthday)',
        'Corporate Event, Awards Gala or Talk',
        'Business, Brand or Restaurant Filming',
        'Luxury Real Estate, Open House or Drone',
        'Festival, Podcast or Full Production',
        'Other custom project',
      ],
      dateLocationLabel: 'Estimated date & city / venue (optional)',
      dateLocationPlaceholder: 'e.g., May 15 · Orlando, FL',
      detailsLabel: 'Tell us about your vision (optional)',
      detailsPlaceholder: 'Estimated hours, deliverables needed, Highlight Reels, preferred language...',
      confirmationNote:
        'How confirmation works: submitting builds your personalized message with selected services and reference link ready for P2K Studio’s official WhatsApp (+1 407 300-9010). Schedule and custom pricing are confirmed directly with Pam & Yasser.',
      submitBtn: 'Prepare WhatsApp Message',
      nameError: 'Please enter your name so we can personalize your inquiry.',
      readyTitle: 'Your message is ready,',
      readySubtitle:
        'Review the summary below and tap the button to launch P2K Studio’s official WhatsApp.',
      openWhatsAppNow: 'Send on WhatsApp Now',
      copyMessage: 'Copy message',
      copied: 'Copied!',
      editRequest: 'Edit inquiry',
      previewLabel: 'Personalized WhatsApp message preview',
    },
    drawer: {
      title: 'Your P2K Selection',
      empty: 'Select services or portfolio references to build your custom WhatsApp quote.',
      servicesSection: 'Selected services',
      referenceSection: 'Portfolio reference',
      goToForm: 'Continue to quote form',
      directWhatsApp: 'Send directly on WhatsApp',
      clearAll: 'Clear selection',
    },
    footer: {
      tagline: 'Turning events and businesses into content that truly connects.',
      locationLine: 'Orlando, Florida — USA · Local coverage & destination travel',
      languagesLine: 'Service in English · Português BR · Español',
      backToTop: 'Back to top',
      copyright: 'P2K Studio · Story Maker & Video Maker Orlando.',
    },
  },

  es: {
    seoTitle: 'P2K Studio — Story Maker & Video Maker en Orlando, FL',
    seoDescription:
      'Story Maker & Video Maker en Orlando, FL. Cobertura en tiempo real, Reels Highlights, marcas e inmobiliario de lujo en Español, Portugués e Inglés.',
    skipToContent: 'Ir al contenido principal',
    nav: {
      portfolio: 'Portafolio',
      services: 'Servicios',
      differentials: 'Diferenciales',
      about: 'Nosotros',
      proofs: 'Resultados',
      faq: 'FAQ',
      contact: 'Contacto',
    },
    headerCta: 'Cotizar',
    selectionPill: 'Selección',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú',
    hero: {
      badge: 'Story & Video Maker · Orlando, FL',
      h1Line1: 'Tú vives.',
      h1Line2: 'Nosotros registramos.',
      subtitle:
        'Transformamos eventos, marcas y experiencias en contenido real que conecta — cobertura en tiempo real, Reels Highlights y producción audiovisual en Español, Português e English.',
      primaryCta: 'Solicitar Cobertura',
      secondaryCta: 'Explorar Portafolio',
      prevScene: 'Escena anterior',
      nextScene: 'Siguiente escena',
      pauseMotion: 'Pausar rotación',
      resumeMotion: 'Reanudar rotación',
      inspectFrame: 'Ver detalles de este proyecto',
      scrollCue: 'Desliza para descubrir',
    },
    vitrine: {
      eyebrow: 'Trabajos reales de @p2kstudio',
      titleLead: 'VITRINA',
      titleAccent: 'EN FRAME',
      subtitle:
        'Cada producción vertical está pensada para el entorno móvil — elige cualquier trabajo real como referencia y llévalo directo a WhatsApp.',
      pauseTrack: 'Pausar carrusel',
      resumeTrack: 'Reanudar carrusel',
      selectRef: 'Usar como referencia',
      selectedRef: 'Referencia seleccionada',
      openDetails: 'Detalles y post original',
      viewAllPortfolio: 'Ver portafolio interactivo completo',
    },
    editorial: {
      marquee:
        'MUCHO MÁS QUE PRESIONAR REC · LA VERDAD EN EL FRAME · TÚ VIVES, NOSOTROS REGISTRAMOS · ORLANDO & NYC · ',
      eyebrow: 'DIRECCIÓN Y ESTRATEGIA EN TIEMPO REAL',
      statement:
        '50% es el contenido. El otro 50% es experiencia: saber qué publicar, cómo publicar, cuándo publicar y con qué mensaje.',
      footnote: 'P2K Studio · Story Maker & Video Maker · Orlando, Florida',
    },
    services: {
      eyebrow: 'Formatos a medida',
      titleLead: 'ELIGE TU',
      titleAccent: 'COBERTURA',
      subtitle:
        'Selecciona uno o más servicios abajo. Tu elección se carga de forma editable en el formulario y personaliza el mensaje de WhatsApp.',
      selectService: 'Seleccionar servicio',
      selectedService: 'Servicio seleccionado',
      viewScope: 'Ver qué incluye',
      proceedToQuote: 'Armar cotización con selección',
      includesTitle: 'Qué puede incluir',
      idealForLabel: 'Ideal para',
    },
    differentials: {
      eyebrow: 'Por qué P2K Studio',
      title: 'Mucho más que filmar — presencia real y resultados orgánicos',
      subtitle:
        'Desde el briefing previo hasta contenido estratégico creado para audiencias multiculturales en Orlando y Estados Unidos.',
    },
    portfolio: {
      eyebrow: 'Archivo curado · 282+ publicaciones en Instagram',
      titleLead: 'PORTAFOLIO',
      titleAccent: 'INTERACTIVO',
      subtitle:
        'Filtra por categoría, amplía cada trabajo real y verifica la publicación original directamente en @p2kstudio.',
      categories: {
        all: 'Todos',
        events: 'Premios y Eventos',
        brands: 'Marcas y Gastronomía',
        realestate: 'Inmobiliario de Lujo',
        culture: 'Cultura y Comunidad',
      },
      useAsReference: 'Quiero un estilo similar',
      selectedAsReference: 'Añadido a tu cotización',
      viewOnInstagram: 'Ver publicación original en Instagram',
      clientLabel: 'Cliente / Evento',
      formatLabel: 'Formato',
      deliverablesLabel: 'Entregas',
      locationLabel: 'Ubicación',
      closeModal: 'Cerrar vista previa',
    },
    about: {
      eyebrow: 'Quiénes somos',
      title: 'Pam, Yasser y el equipo P2K en Orlando',
      quote:
        '“Porque no se trata solo de grabar. Se trata de encontrar la verdad en cada frame y transformar momentos únicos en recuerdos que permanecen.”',
      foundersLine: 'PAM (@FILHASDAPAM) & YASSER (@YASSERTREINADOR) · ORLANDO,\u00A0FL',
      storyP1:
        'En casi tres años construyendo nuestro estudio en Orlando, Florida, convertimos la pasión por contar historias reales en un referente de Story Making y Video Making — galardonados con el Premio Tudo Para Brasileiros en el NASA Kennedy Space Center.',
      storyP2:
        'Trabajamos junto a nuestra agencia hermana @p2k.mkt (Redes Sociales, Tráfico Pago y Estrategia Digital), escalando desde eventos íntimos hasta equipos completos para grandes festivales y marcas.',
      awardBadge: 'Premiados en NASA Kennedy Space Center',
      crewCaption: 'Equipo P2K Studio & MKT en producción · Orlando, FL',
      followInstagram: 'Seguir @p2kstudio',
      talkWhatsApp: 'Hablar por WhatsApp',
      ecosystemNote: 'Ecosistema integral junto a @p2k.mkt',
    },
    proofs: {
      eyebrow: 'Pruebas sociales 100% verificables',
      titleLead: 'LOS NÚMEROS',
      titleAccent: 'NO MIENTEN',
      subtitle:
        'Cero testimonios inventados: métricas reales publicadas en nuestro perfil oficial, premio en la NASA y comentarios públicos de clientes.',
      caseTag: 'CASO REAL DOCUMENTADO · ON TV USA',
      caseHeadline: 'Festival da Costela en Orlando — cobertura 100% orgánica en tiempo real',
      caseQuote:
        '“Cuando el cliente confía en el proceso creativo y deja que el trabajo fluya, el resultado aparece — y aparece en grande.”',
      viewOfficialPost: 'Ver caso oficial en Instagram',
      expandProof: 'Ampliar imagen del caso',
      viralCollabLabel: 'visualizaciones en Reel colaborativo (@filhasdapam × @p2kstudio)',
      awardCardTitle: 'Premio Tudo Para Brasileiros · NASA',
      awardCardSub: 'Trofeo recibido de manos de un astronauta en Kennedy Space Center.',
      commentsTitle: 'Repercusión real en comentarios de Instagram',
      commentsSubtitle: 'Cada comentario abajo es público y verificable en el post original.',
      verifyComment: 'Ver comentario en el post',
      brandsLabel: 'Marcas, sedes y eventos captados por P2K Studio',
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Todo lo que necesitas saber antes de reservar',
      subtitle: 'Respuestas claras sobre cómo trabajamos en Orlando y coberturas en viaje.',
    },
    contact: {
      eyebrow: 'Agenda abierta · Orlando y viajes bajo consulta',
      titleLead: 'SOLICITA TU',
      titleAccent: 'COTIZACIÓN',
      subtitle:
        'Personaliza tu consulta abajo. Verificamos disponibilidad de fecha y te enviamos una propuesta a medida directamente por WhatsApp.',
      ringLeft: 'P2K STUDIO • ORLANDO, FL • STORY & VIDEO MAKER • ',
      ringRight: 'TÚ VIVES • NOSOTROS REGISTRAMOS • WHATSAPP • ',
      nameLabel: 'Tu nombre',
      namePlaceholder: '¿Cómo podemos llamarte?',
      servicesLabel: 'Servicios de interés (clic para seleccionar)',
      referenceLabel: 'Referencia del portafolio elegida (editable)',
      referencePlaceholder: 'Ej.: Premio NASA, Open House College Park u otro estilo...',
      referenceHint: 'Enlace del post original incluido automáticamente en el mensaje:',
      clearReference: 'Quitar referencia',
      eventTypeLabel: 'Tipo de evento o proyecto',
      eventTypePlaceholder: 'Selecciona el segmento...',
      eventTypes: [
        'Evento Social (15 años, Boda, Cumpleaños)',
        'Evento Corporativo, Gala o Conferencia',
        'Empresa, Marca o Gastronomía (Filmación)',
        'Inmobiliario de Lujo, Open House o Drone',
        'Festival, Podcast o Producción Integral',
        'Otro proyecto personalizado',
      ],
      dateLocationLabel: 'Fecha estimada y ciudad / lugar (opcional)',
      dateLocationPlaceholder: 'Ej.: 15 de mayo · Orlando, FL',
      detailsLabel: 'Cuéntanos un poco sobre tu proyecto (opcional)',
      detailsPlaceholder: 'Duración aproximada, objetivo, si buscas Reels Highlights, idioma preferido...',
      confirmationNote:
        'Cómo funciona la confirmación: al enviar, preparamos tu mensaje personalizado con los servicios elegidos y el enlace de referencia para abrir directo en el WhatsApp oficial de P2K Studio (+1 407 300-9010). Fecha y presupuesto se confirman directamente con Pam y Yasser.',
      submitBtn: 'Preparar Mensaje en WhatsApp',
      nameError: 'Por favor, ingresa tu nombre para personalizar tu solicitud.',
      readyTitle: '¡Tu mensaje está listo,',
      readySubtitle:
        'Revisa el resumen y pulsa el botón para abrir el WhatsApp oficial de P2K Studio.',
      openWhatsAppNow: 'Enviar por WhatsApp Ahora',
      copyMessage: 'Copiar texto',
      copied: '¡Copiado!',
      editRequest: 'Editar solicitud',
      previewLabel: 'Vista previa del mensaje personalizado',
    },
    drawer: {
      title: 'Tu Selección P2K',
      empty: 'Selecciona servicios o referencias del portafolio para armar tu cotización.',
      servicesSection: 'Servicios seleccionados',
      referenceSection: 'Referencia del portafolio',
      goToForm: 'Ir al formulario',
      directWhatsApp: 'Enviar directo por WhatsApp',
      clearAll: 'Limpiar selección',
    },
    footer: {
      tagline: 'Transformando eventos y empresas en contenido que conecta.',
      locationLine: 'Orlando, Florida — EE. UU. · Cobertura local y viajes bajo consulta',
      languagesLine: 'Atención en Español · Português BR · English',
      backToTop: 'Volver arriba',
      copyright: 'P2K Studio · Story Maker & Video Maker Orlando.',
    },
  },
};
