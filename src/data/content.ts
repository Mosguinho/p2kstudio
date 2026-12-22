import type {
  DifferentialItem,
  FaqItem,
  HeroScene,
  Locale,
  PortfolioFilter,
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
  location: 'Orlando, FL, USA',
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
      pt: 'Acompanhamos @ptriska nos bastidores e no palco do Prêmio Tudo Para Brasileiros, no Kennedy Space Center. Publicamos os destaques durante a cerimônia.',
      en: 'We followed @ptriska backstage and on stage at the Tudo Para Brasileiros Awards at Kennedy Space Center, sharing highlights as the ceremony unfolded.',
      es: 'Acompañamos a @ptriska entre bastidores y en el escenario del Premio Tudo Para Brasileiros en el Kennedy Space Center. Publicamos los mejores momentos durante la ceremonia.',
    },
    deliverables: {
      pt: 'Stories em tempo real + Reel editado vertical',
      en: 'Real-time Stories + vertical edited Reel',
      es: 'Stories en tiempo real + Reel vertical editado',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/Dg-FinuyrT7/',
  },
  {
    id: 'open-house-compass',
    featuredIn: 'marquee',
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
    location: 'College Park, Orlando, FL',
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
  },
  {
    id: 'nasa-redcarpet',
    featuredIn: 'marquee',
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
      pt: 'Usamos a luz natural para mostrar os acabamentos da casa, a área da piscina e o reflexo da água nas janelas.',
      en: 'We used natural light to show the finishes, the pool area and the reflections in the windows.',
      es: 'Aprovechamos la luz natural para mostrar los acabados de la casa, la piscina y los reflejos del agua en las ventanas.',
    },
    deliverables: {
      pt: 'Takes verticais 4K + edição dinâmica',
      en: 'Vertical 4K takes + dynamic editing',
      es: 'Tomas verticales 4K + edición dinámica',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DgfkTkQRDjT/',
  },
  {
    id: 'obsession-pizza',
    featuredIn: 'marquee',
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
      pt: 'Filmamos a torcida e a comida da Obsession Pizza na noite do jogo da Argentina.',
      en: 'We filmed the fans and the food at Obsession Pizza during an Argentina match.',
      es: 'Grabamos a la hinchada y los platos de Obsession Pizza durante un partido de Argentina.',
    },
    deliverables: {
      pt: 'Stories espontâneos + Reel de energia do local',
      en: 'Spontaneous Stories + venue energy Reel',
      es: 'Stories espontáneos + Reel de energía del lugar',
    },
    instagramUrl: 'https://www.instagram.com/p2kstudio/reel/DeMmpjVRffh/',
  },
  {
    id: 'nasa-astronaut',
    featuredIn: 'portfolio',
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
    featuredIn: 'portfolio',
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
    featuredIn: 'portfolio',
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
    featuredIn: 'marquee',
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
    location: 'Times Square, New York, NY',
    format: {
      pt: 'Cobertura Cultural em Viagem (EN / PT)',
      en: 'Destination Cultural Coverage (EN / PT)',
      es: 'Cobertura Cultural en Viaje (EN / PT)',
    },
    image: '/images/p2k/times-square-flpampa.webp',
    objectPosition: '50% 100%',
    description: {
      pt: 'Em parceria com o grupo Flórida Pampa, registramos a cultura gaúcha em plena Times Square. A cobertura foi em português e inglês.',
      en: 'We joined Flórida Pampa in Times Square to film a celebration of southern Brazilian traditions in Portuguese and English.',
      es: 'Con el grupo Flórida Pampa, grabamos una celebración de la cultura gaúcha en Times Square. La cobertura fue en portugués e inglés.',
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
    featuredIn: 'marquee',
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
      pt: 'Enquanto você recebe os convidados, a gente grava e publica os Stories do evento.',
      en: 'We film and post Stories as the event unfolds so you can spend time with your guests.',
      es: 'Mientras recibes a tus invitados, grabamos y publicamos las historias del evento.',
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
    image: '/images/services/story.svg',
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
      pt: 'Reunimos os melhores momentos do seu evento em um vídeo com trilha e legendas.',
      en: 'We edit the highlights of your event into a video with music and captions.',
      es: 'Reunimos los mejores momentos de tu evento en un video con música y subtítulos.',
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
    image: '/images/services/reels.svg',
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
      pt: 'Podemos filmar para a sua equipe de marketing ou cuidar da produção com a P2K MKT. Gravamos empresas e imóveis em Orlando, inclusive com drone. Se preferir ficar fora da câmera, usamos imagens do espaço e narração.',
      en: 'We can film for your marketing team or handle production with P2K MKT. We shoot local businesses and homes in Orlando, including drone footage. If you prefer to stay off camera, we can pair footage of your space with a voiceover.',
      es: 'Podemos grabar para tu equipo de marketing o encargarnos de la producción con P2K MKT. Filmamos negocios e inmuebles en Orlando, también con dron. Si prefieres no salir en cámara, usamos imágenes del lugar y narración.',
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
    image: '/images/services/architecture.svg',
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
      pt: 'Antes do evento, combinamos com você o que precisa aparecer nos Stories e o que vale guardar para o vídeo final. No dia, cuidamos da gravação, das legendas e dos horários de publicação.',
      en: 'Before the event, we agree on what to share in Stories and what to save for the final video. On the day, we handle filming, captions and posting times.',
      es: 'Antes del evento acordamos qué mostrar en las historias y qué guardar para el video final. Ese día nos ocupamos de grabar, escribir los textos y decidir cuándo publicar.',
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
      pt: 'Fazemos entrevistas e escrevemos legendas em português, inglês e espanhol. Cada convidado pode falar no idioma em que se sentir mais à vontade.',
      en: 'We interview guests and write captions in English, Portuguese and Spanish. Guests can choose the language they feel most comfortable speaking.',
      es: 'Hacemos entrevistas y escribimos subtítulos en español, portugués e inglés. Cada invitado puede hablar en el idioma que prefiera.',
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
      pt: 'Pam e Yasser cobrem eventos menores. Para festivais, universidades e podcasts, a equipe pode chegar a seis pessoas. A @p2k.mkt também oferece gestão de redes sociais e anúncios.',
      en: 'Pam and Yasser cover smaller gatherings. For festivals, universities and podcasts, we can bring a crew of up to six. Our sister agency @p2k.mkt also manages social media and paid ads.',
      es: 'Pam y Yasser cubren eventos pequeños. Para festivales, universidades y podcasts podemos reunir un equipo de hasta seis personas. Nuestra agencia @p2k.mkt también gestiona redes sociales y anuncios.',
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
      pt: 'Separamos trechos de entrevistas, reações dos convidados e cenas dos bastidores para você publicar nas semanas seguintes.',
      en: 'We set aside interview clips, guest reactions and backstage footage for you to share in the weeks after the event.',
      es: 'Guardamos fragmentos de entrevistas, reacciones de los invitados y escenas entre bastidores para que puedas publicarlos en las semanas siguientes.',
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
      pt: 'Qual a diferença entre Story Maker e Video Maker? Posso contratar os dois?',
      en: 'What’s the difference between a Story Maker and a Video Maker? Can I book both?',
      es: '¿Cuál es la diferencia entre Story Maker y Video Maker? ¿Puedo contratar ambos servicios?',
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
      pt: 'Enquanto você recebe os convidados, filmamos o evento e os bastidores. Podemos publicar os Stories na hora ou enviar os vídeos para você postar. Depois, editamos um Reel com os melhores momentos.',
      en: 'We film the event and what happens behind the scenes while you spend time with your guests. We can post Stories right away or send you the clips to share. Afterwards, we edit the highlights into a Reel.',
      es: 'Mientras recibes a tus invitados, grabamos el evento y lo que ocurre entre bastidores. Podemos publicar las historias al momento o enviarte los videos para que los compartas. Después editamos un Reel con los mejores momentos.',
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
      pt: 'Estamos em Orlando e atendemos toda a região central da Flórida. Já gravamos até na Times Square, em Nova York. Para outras cidades, fale com a gente sobre a data e o local.',
      en: 'We’re based in Orlando and cover all of Central Florida. We’ve also filmed in Times Square in New York City. For other destinations, send us your date and location to check availability.',
      es: 'Estamos en Orlando y cubrimos toda la región central de Florida. También hemos grabado en Times Square, Nueva York. Si tu evento es en otra ciudad, consúltanos con la fecha y el lugar.',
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
      pt: 'Escolha os serviços, indique a data e envie o pedido pelo WhatsApp. Se gostou de algum trabalho do portfólio, inclua o link como referência. A gente confirma a disponibilidade e calcula o valor conforme a duração e as entregas.',
      en: 'Select your services, add the date and send your request on WhatsApp. You can also include a project from our portfolio. We’ll check the date and quote based on the length of the shoot and the videos you need.',
      es: 'Elige los servicios, indica la fecha y envía la solicitud por WhatsApp. Puedes incluir un proyecto del portafolio como referencia. Confirmaremos la disponibilidad y calcularemos el precio según la duración y las entregas.',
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
      eyebrow: string;
      titleLead: string;
      titleAccent: string;
      intro: string;
      statement: string;
      expand: string;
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
      categories: Record<PortfolioFilter, string>;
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
      intro: string;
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
    seoTitle: 'P2K Studio | Story Maker e Video Maker em Orlando, FL',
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
        'Em Orlando, a gente cobre seu evento em tempo real e produz vídeos para marcas e imóveis. Falamos português, inglês e espanhol.',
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
        'Gostou de algum trabalho? Escolha o vídeo como referência para o seu orçamento pelo WhatsApp.',
      pauseTrack: 'Pausar esteira',
      resumeTrack: 'Retomar esteira',
      selectRef: 'Usar como referência',
      selectedRef: 'Referência selecionada',
      openDetails: 'Ver detalhes e post',
      viewAllPortfolio: 'Explorar portfólio',
    },
    editorial: {
      eyebrow: 'Equipe P2K Studio',
      titleLead: 'Por trás',
      titleAccent: 'das câmeras',
      intro: 'Essa é a nossa equipe nos bastidores do estúdio itinerante da ON TV USA, em Orlando.',
      statement:
        'Antes de ligar a câmera, a gente conversa com você sobre quem entrevistar e o que não pode ficar de fora. Na hora, escolhemos o que já vai para os Stories e o que fica para o vídeo final.',
      expand: 'Ampliar foto da equipe P2K',
    },
    services: {
      eyebrow: 'Formatos sob medida',
      titleLead: 'ESCOLHA SUA',
      titleAccent: 'COBERTURA',
      subtitle:
        'Escolha um ou mais serviços. Você pode mudar a seleção antes de pedir o orçamento pelo WhatsApp.',
      selectService: 'Selecionar serviço',
      selectedService: 'Serviço selecionado',
      viewScope: 'Ver o que inclui',
      proceedToQuote: 'Montar orçamento com seleção',
      includesTitle: 'O que pode incluir',
      idealForLabel: 'Indicado para',
    },
    differentials: {
      eyebrow: 'Por que a P2K Studio',
      title: 'Como a gente cobre o seu evento',
      subtitle:
        'Você conta quais momentos quer guardar. A gente planeja a gravação e combina o que publicar durante e depois do evento.',
    },
    portfolio: {
      eyebrow: 'Arquivo curado · 282+ publicações no Instagram',
      titleLead: 'PORTFÓLIO',
      titleAccent: 'INTERATIVO',
      subtitle:
        'Escolha uma categoria e abra um projeto para ver os detalhes e a publicação no Instagram.',
      categories: {
        featured: 'Destaques',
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
      intro:
        'Você vai ver nos vídeos até o que perdeu enquanto recebia os convidados.',
      foundersLine: 'PAM (@FILHASDAPAM) & YASSER (@YASSERTREINADOR) · ORLANDO,\u00A0FL',
      storyP1:
        'Há quase três anos, a gente filma eventos em Orlando. Foi aqui na Flórida que recebemos o Prêmio Tudo Para Brasileiros, no Kennedy Space Center.',
      storyP2:
        'Quando um projeto também precisa de gestão de redes sociais ou anúncios, trabalhamos com a nossa agência irmã, a @p2k.mkt.',
      awardBadge: 'Premiados no NASA Kennedy Space Center',
      crewCaption: 'Equipe da P2K no estúdio itinerante da ON TV USA em Orlando',
      followInstagram: 'Seguir @p2kstudio',
      talkWhatsApp: 'Chamar no WhatsApp',
      ecosystemNote: 'Conheça a @p2k.mkt',
    },
    proofs: {
      eyebrow: 'Resultados da P2K',
      titleLead: 'NOSSO TRABALHO',
      titleAccent: 'EM NÚMEROS',
      subtitle:
        'Veja quantas visualizações a cobertura do Festival da Costela teve e leia os comentários de clientes e parceiros no Instagram.',
      caseTag: 'ON TV USA',
      caseHeadline: 'Cobertura ao vivo do Festival da Costela em Orlando',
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
        'Conte o que você tem em mente. A gente confirma a disponibilidade e envia a proposta pelo WhatsApp.',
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
        'Você pode revisar a mensagem antes de enviá-la pelo WhatsApp. Pam e Yasser confirmam a data e o valor com você.',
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
      tagline: 'Vídeos para eventos, marcas e imóveis.',
      locationLine: 'Orlando, Flórida. Viajamos sob consulta.',
      languagesLine: 'Atendimento em Português BR · English · Español',
      backToTop: 'Voltar ao topo',
      copyright: 'P2K Studio · Story Maker & Video Maker Orlando.',
    },
  },

  en: {
    seoTitle: 'P2K Studio | Story Maker and Video Maker in Orlando, FL',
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
        'We cover events as they happen and make videos for brands and real estate in Orlando. We speak English, Portuguese and Spanish.',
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
        'See a video you like? Select it as a reference for your quote on WhatsApp.',
      pauseTrack: 'Pause reel track',
      resumeTrack: 'Resume reel track',
      selectRef: 'Use as reference',
      selectedRef: 'Reference selected',
      openDetails: 'Details & original post',
      viewAllPortfolio: 'Explore portfolio',
    },
    editorial: {
      eyebrow: 'P2K Studio crew',
      titleLead: 'Behind',
      titleAccent: 'the cameras',
      intro: 'Here’s our crew behind the scenes at the ON TV USA mobile podcast studio in Orlando.',
      statement:
        'Before we film, you tell us who to interview and which moments we can’t miss. On the day, we choose what to post right away and what to save for the final edit.',
      expand: 'Enlarge the P2K crew photo',
    },
    services: {
      eyebrow: 'Tailored production formats',
      titleLead: 'CHOOSE YOUR',
      titleAccent: 'COVERAGE',
      subtitle:
        'Choose one or more services. You can change your selection before requesting a quote on WhatsApp.',
      selectService: 'Select service',
      selectedService: 'Service selected',
      viewScope: 'See what is included',
      proceedToQuote: 'Build quote with selection',
      includesTitle: 'What can be included',
      idealForLabel: 'Best suited for',
    },
    differentials: {
      eyebrow: 'Why P2K Studio',
      title: 'How we cover your event',
      subtitle:
        'Tell us which moments matter to you. We’ll plan the shoot together and decide what to share during and after the event.',
    },
    portfolio: {
      eyebrow: 'Curated archive · 282+ Instagram posts',
      titleLead: 'INTERACTIVE',
      titleAccent: 'PORTFOLIO',
      subtitle:
        'Choose a category and open a project to see the details and the original Instagram post.',
      categories: {
        featured: 'Highlights',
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
      intro:
        'You’ll get to see the moments you missed while you were greeting your guests.',
      foundersLine: 'PAM (@FILHASDAPAM) & YASSER (@YASSERTREINADOR) · ORLANDO,\u00A0FL',
      storyP1:
        'We’ve been filming events in Orlando for nearly three years. Here in Florida, we received the Tudo Para Brasileiros Award at Kennedy Space Center.',
      storyP2:
        'For projects that also need social media management or advertising, we work with our sister agency, @p2k.mkt.',
      awardBadge: 'Honored at NASA Kennedy Space Center',
      crewCaption: 'P2K crew at the ON TV USA mobile studio in Orlando',
      followInstagram: 'Follow @p2kstudio',
      talkWhatsApp: 'Chat on WhatsApp',
      ecosystemNote: 'Meet @p2k.mkt',
    },
    proofs: {
      eyebrow: 'P2K results',
      titleLead: 'OUR WORK',
      titleAccent: 'IN NUMBERS',
      subtitle:
        'See how many views our Festival da Costela coverage received and read comments from clients and partners on Instagram.',
      caseTag: 'ON TV USA',
      caseHeadline: 'Live coverage of Festival da Costela in Orlando',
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
        'Tell us what you have in mind. We’ll check availability and send a quote on WhatsApp.',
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
        'You can review the message before sending it on WhatsApp. Pam and Yasser will confirm the date and price with you.',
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
      tagline: 'Videos for events, brands and real estate.',
      locationLine: 'Based in Orlando, Florida. Travel available on request.',
      languagesLine: 'Service in English · Português BR · Español',
      backToTop: 'Back to top',
      copyright: 'P2K Studio · Story Maker & Video Maker Orlando.',
    },
  },

  es: {
    seoTitle: 'P2K Studio | Story Maker y Video Maker en Orlando, FL',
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
        'Cubrimos eventos en tiempo real y producimos videos para marcas e inmuebles en Orlando. Hablamos español, portugués e inglés.',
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
        '¿Te gustó algún video? Elígelo como referencia para pedir tu presupuesto por WhatsApp.',
      pauseTrack: 'Pausar carrusel',
      resumeTrack: 'Reanudar carrusel',
      selectRef: 'Usar como referencia',
      selectedRef: 'Referencia seleccionada',
      openDetails: 'Detalles y post original',
      viewAllPortfolio: 'Explorar portafolio',
    },
    editorial: {
      eyebrow: 'Equipo P2K Studio',
      titleLead: 'Detrás de',
      titleAccent: 'las cámaras',
      intro: 'Este es nuestro equipo en el estudio itinerante de ON TV USA en Orlando.',
      statement:
        'Antes de grabar, nos cuentas a quién quieres entrevistar y qué momentos son imprescindibles. Durante el evento, elegimos qué publicar al instante y qué guardar para el video final.',
      expand: 'Ampliar la foto del equipo de P2K',
    },
    services: {
      eyebrow: 'Formatos a medida',
      titleLead: 'ELIGE TU',
      titleAccent: 'COBERTURA',
      subtitle:
        'Elige uno o varios servicios. Puedes cambiar tu selección antes de pedir el presupuesto por WhatsApp.',
      selectService: 'Seleccionar servicio',
      selectedService: 'Servicio seleccionado',
      viewScope: 'Ver qué incluye',
      proceedToQuote: 'Armar cotización con selección',
      includesTitle: 'Qué puede incluir',
      idealForLabel: 'Ideal para',
    },
    differentials: {
      eyebrow: 'Por qué P2K Studio',
      title: 'Cómo cubrimos tu evento',
      subtitle:
        'Cuéntanos qué momentos quieres recordar. Planificamos la grabación contigo y acordamos qué publicar durante y después del evento.',
    },
    portfolio: {
      eyebrow: 'Archivo curado · 282+ publicaciones en Instagram',
      titleLead: 'PORTAFOLIO',
      titleAccent: 'INTERACTIVO',
      subtitle:
        'Elige una categoría y abre un proyecto para ver los detalles y la publicación en Instagram.',
      categories: {
        featured: 'Destacados',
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
      intro:
        'En los videos podrás ver hasta lo que te perdiste mientras recibías a tus invitados.',
      foundersLine: 'PAM (@FILHASDAPAM) & YASSER (@YASSERTREINADOR) · ORLANDO,\u00A0FL',
      storyP1:
        'Llevamos casi tres años grabando eventos en Orlando. Aquí en Florida recibimos el Premio Tudo Para Brasileiros en el Kennedy Space Center.',
      storyP2:
        'Cuando un proyecto también requiere gestión de redes sociales o publicidad, trabajamos con nuestra agencia hermana, @p2k.mkt.',
      awardBadge: 'Premiados en NASA Kennedy Space Center',
      crewCaption: 'Equipo de P2K en el estudio itinerante de ON TV USA en Orlando',
      followInstagram: 'Seguir @p2kstudio',
      talkWhatsApp: 'Hablar por WhatsApp',
      ecosystemNote: 'Conoce a @p2k.mkt',
    },
    proofs: {
      eyebrow: 'Resultados de P2K',
      titleLead: 'NUESTRO TRABAJO',
      titleAccent: 'EN CIFRAS',
      subtitle:
        'Consulta las visualizaciones de nuestra cobertura del Festival da Costela y lee los comentarios de clientes y colaboradores en Instagram.',
      caseTag: 'ON TV USA',
      caseHeadline: 'Cobertura en vivo del Festival da Costela en Orlando',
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
        'Cuéntanos tu idea. Confirmamos la disponibilidad y te enviamos la propuesta por WhatsApp.',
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
        'Puedes revisar el mensaje antes de enviarlo por WhatsApp. Pam y Yasser te confirmarán la fecha y el precio.',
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
      tagline: 'Videos para eventos, marcas e inmuebles.',
      locationLine: 'Orlando, Florida. Consulta disponibilidad para viajes.',
      languagesLine: 'Atención en Español · Português BR · English',
      backToTop: 'Volver arriba',
      copyright: 'P2K Studio · Story Maker & Video Maker Orlando.',
    },
  },
};
