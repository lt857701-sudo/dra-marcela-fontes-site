export interface NavItem {
  label: string;
  to: string;
}

export interface VerifiedReviewItem {
  id: string;
  author: string;
  avatarUrl?: string;
  rating: number;
  procedure: string;
  dateLabel?: string;
  text: string;
}

const OFFICIAL_GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/Dra.+Marcela+Fontes+%7C+Est%C3%A9tica+Avan%C3%A7ada+E+Depila%C3%A7%C3%A3o+a+Laser+I+Santa+Cruz+da+Serra+-+RJ/@-22.6361852,-43.2698923,17z/data=!3m1!4b1!4m6!3m5!1s0x990caadf89f405:0xc92b7ec03014cd8b!8m2!3d-22.6361902!4d-43.2673174!16s%2Fg%2F11fzdml9yy?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D';

// Data única de atualização editorial/conteúdo (usada em schema e texto visível).
export const CONTENT_LAST_UPDATED = '2026-12-14';
export const CONTENT_LAST_UPDATED_LABEL = '14/12/2026';

export const SITE_CONFIG = {
  brandName: 'Dra. Marcela Fontes',
  brandSubtitle: 'Estética Avançada',
  siteUrl: 'https://marcelafontes.com.br',
  profession: 'Biomédica Esteta',
  whatsappDisplay: '(21) 97506-3169',
  whatsappDigits: '5521975063169',
  instagramHandle: '@dra.marcelafontes',
  instagramUrl: 'https://www.instagram.com/dra.marcelafontes/',
  address: {
    streetShort: 'Av. Automóvel Clube, 12',
    streetFull: 'Av. Automóvel Clube, 12, Quadra 10',
    neighborhood: 'Santa Cruz da Serra',
    city: 'Duque de Caxias',
    state: 'RJ',
    cep: '25255-030',
    fullFormatted:
      'Av. Automóvel Clube, 12, Quadra 10 · Santa Cruz da Serra · Duque de Caxias/RJ · CEP 25255-030',
    shortFooter: 'Av. Automóvel Clube, 12 · Santa Cruz da Serra · Duque de Caxias/RJ',
    coordinates: {
      lat: -22.6361902,
      lng: -43.2673174,
    },
    googleMapsUrl: OFFICIAL_GOOGLE_MAPS_URL,
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Dra.%20Marcela%20Fontes%20Est%C3%A9tica%20Avan%C3%A7ada%20Depila%C3%A7%C3%A3o%20a%20Laser%20Santa%20Cruz%20da%20Serra%20RJ&ll=-22.6361902,-43.2673174&z=17&ie=UTF8&iwloc=&output=embed',
  },
  // Dados pendentes de confirmação pela cliente.
  // Altere `verified: true` somente após validação oficial antes de publicar.
  pendingValidation: {
    hours: {
      verified: true,
      confirmedValue: 'Segunda a quinta, 10h30 às 17h',
      publicFallback: 'Atendimento com hora marcada',
      schedule: [
        {
          days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
          opens: '10:30',
          closes: '17:00',
        },
      ] as { days: string[]; opens: string; closes: string }[],
    },
    crbm: {
      verified: true,
      candidateValue: 'CRBM 05632',
      publicFallback: 'Avaliação biomédica individualizada',
    },
    academicCredentials: {
      verified: true,
      items: [
        { label: 'Formação', value: 'Biomédica esteta · Esteticista e cosmetóloga' },
        { label: 'Pós-graduação', value: 'Nutracêuticos e estética avançada' },
        { label: 'Especialização', value: 'Método MAF Lifting e Método MAF Glúteos' },
        { label: 'Registro profissional', value: 'CRBM 05632' },
      ] as { label: string; value: string }[],
    },
    googleReviews: {
      verified: true,
      candidateRating: '4,9',
      candidateCount: 42,
      officialProfileUrl: OFFICIAL_GOOGLE_MAPS_URL,
    },
    testimonials: {
      verified: false,
      items: [] as VerifiedReviewItem[],
    },
    results: {
      verified: false,
    },
    privacyPolicy: {
      verified: false,
      lastUpdated: '13 de dezembro de 2026',
      version: '1.0',
    },
  },
  navItems: [
    { label: 'Início', to: '/' },
    { label: 'Quem Somos', to: '/quem-somos/' },
    { label: 'Procedimentos', to: '/procedimentos/' },
    { label: 'Resultados', to: '/resultados/' },
    { label: 'Depoimentos', to: '/depoimentos/' },
    { label: 'Contato', to: '/contato/' },
  ] as NavItem[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general: 'Olá, Dra. Marcela! Gostaria de agendar uma avaliação.',
  plan: 'Olá, Dra. Marcela! Gostaria de montar um plano de tratamento personalizado.',
  reserved: 'Olá, Dra. Marcela! Gostaria de solicitar uma avaliação reservada.',
  procedure: (procedureName: string) =>
    `Olá, Dra. Marcela! Tenho interesse em realizar uma avaliação para ${procedureName}.`,
};
