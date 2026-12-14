/**
 * Avaliações reais publicadas na ficha da clínica no Google.
 * Textos transcritos em 12 de dezembro de 2026, com ajustes leves de pontuação.
 *
 * O Google expõe publicamente apenas as avaliações mais recentes sem login.
 * Ao adicionar novas avaliações, preencha `avatar` com a foto de perfil quando
 * houver e deixe o campo vazio para usar as iniciais.
 */
export interface GoogleReview {
  readonly id: string;
  readonly author: string;
  readonly text: string;
  readonly rating: number;
  readonly avatar?: string;
}

export const GOOGLE_REVIEWS_SUMMARY = {
  rating: '4,9',
  count: 42,
  profileUrl:
    'https://www.google.com/maps/place/Dra.+Marcela+Fontes+%7C+Est%C3%A9tica+Avan%C3%A7ada+E+Depila%C3%A7%C3%A3o+a+Laser+I+Santa+Cruz+da+Serra+-+RJ/@-22.6361852,-43.2698923,17z/data=!3m1!4b1!4m6!3m5!1s0x990caadf89f405:0xc92b7ec03014cd8b!8m2!3d-22.6361902!4d-43.2673174!16s%2Fg%2F11fzdml9yy?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
  collectedAt: '12 de dezembro de 2026',
} as const;

export const GOOGLE_REVIEWS: readonly GoogleReview[] = [
  {
    id: 'camila-rodrigues',
    author: 'Camila Rodrigues',
    rating: 5,
    avatar: '/images/reviews/camila-rodrigues.webp',
    text: 'Dra. Marcela é super paciente, delicada ao fazer os procedimentos e deixa a gente à vontade. Adorei minha boca 👄',
  },
  {
    id: 'thamires-santos',
    author: 'Thamires Santos',
    rating: 5,
    avatar: '/images/reviews/thamires-santos.webp',
    text: 'Maravilhosa, uma diferença enorme em meu rosto 😍',
  },
  {
    id: 'maria',
    author: 'Maria',
    rating: 5,
    avatar: '/images/reviews/maria.webp',
    text: 'Minha experiência é sempre maravilhosa. Todos os procedimentos que eu faço com a Dra. Marcela Fontes são espetaculares.',
  },
  {
    id: 'leonardo-loureiro',
    author: 'Leonardo Loureiro',
    rating: 5,
    avatar: '/images/reviews/leonardo-loureiro.webp',
    text: 'Dra. Marcela é uma excelente profissional na área da estética e saúde corporal. Já fiz diversos procedimentos com ela e fico muito feliz em ser paciente. Indico a quem precisa de procedimentos estéticos ou corporais. Ela é nota 1000.',
  },
];
