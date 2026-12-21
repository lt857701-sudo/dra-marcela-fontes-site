export type MediaCategory = 'doctor' | 'procedures' | 'results' | 'clinic' | 'brand';

export interface MediaAssetSlot {
  id: string;
  category: MediaCategory;
  expectedPath: string;
  /**
   * Defina `src` igual a `expectedPath` quando o arquivo real for adicionado
   * dentro da pasta `/public/images/...`. Enquanto `src` for `null`, a interface
   * renderiza um espaço editorial intencional sem erros de carregamento.
   */
  src: string | null;
  /**
   * Versão otimizada para os cards do coverflow (720px no lado menor).
   * Usada apenas onde a imagem é exibida em ~310x420; o restante do site
   * continua com o arquivo original.
   */
  srcCard?: string;
  alt: string;
  aspectClass: string;
  objectPosition?: string;
  /** 'contain' preserva o enquadramento original dentro de cards de proporção fixa. */
  fit?: 'cover' | 'contain';
  editorialLabel: string;
  caption?: string;
  slotNote: string;
}

export const MEDIA_REGISTRY: Record<string, MediaAssetSlot> = {
  doctorHero: {
    id: 'doctorHero',
    category: 'doctor',
    expectedPath: '/images/doctor/hero-dra-marcela-v2.webp',
    src: '/images/doctor/hero-dra-marcela-v2.webp',
    alt: 'Dra. Marcela Fontes em blazer preto no retrato institucional de estética avançada',
    aspectClass: 'aspect-[2/3]',
    objectPosition: '50% 0%',
    editorialLabel: 'Retrato da Dra. Marcela Fontes',
    caption: 'Dra. Marcela Fontes · Estética Avançada',
    slotNote:
      'Foto da doutora em blazer preto olhando à esquerda (contraste com Hero Off-white). Aceita .webp, .jpg ou .png.',
  },
  doctorAboutHome: {
    id: 'doctorAboutHome',
    category: 'doctor',
    expectedPath: '/images/doctor/atendimento-dra-marcela.webp',
    src: '/images/doctor/atendimento-dra-marcela.webp',
    alt: 'Dra. Marcela Fontes em atendimento, avaliando produtos estéticos',
    aspectClass: 'aspect-[2/3]',
    objectPosition: '50% 18%',
    editorialLabel: 'Atendimento em consultório',
    caption: 'Dra. Marcela Fontes · Biomédica Esteta',
    slotNote:
      'Retrato da Dra. Marcela Fontes em atendimento para a seção Biomédica esteta em Santa Cruz da Serra.',
  },
  doctorClinicalPortrait: {
    id: 'doctorClinicalPortrait',
    category: 'doctor',
    expectedPath: '/images/doctor/retrato-dra-marcela.webp',
    src: '/images/doctor/retrato-dra-marcela.webp',
    srcCard: '/images/coverflow/retrato-dra-marcela.webp',
    alt: 'Dra. Marcela Fontes com jaleco rosa e placa de identificação',
    aspectClass: 'aspect-[2/3]',
    objectPosition: '50% 0%',
    editorialLabel: 'Retrato clínico',
    caption: 'Dra. Marcela Fontes · Biomédica Esteta',
    slotNote:
      'Foto da doutora em jaleco rosa com placa de identificação. Aceita .webp, .jpg ou .png.',
  },
  doctorAboutPage: {
    id: 'doctorAboutPage',
    category: 'doctor',
    expectedPath: '/images/doctor/atendimento-dra-marcela.webp',
    src: '/images/doctor/atendimento-dra-marcela.webp',
    srcCard: '/images/coverflow/atendimento-dra-marcela.webp',
    alt: 'Dra. Marcela Fontes em consulta avaliando produtos estéticos',
    aspectClass: 'aspect-[2/3]',
    objectPosition: '50% 0%',
    editorialLabel: 'Atendimento em consultório',
    caption: 'Avaliação individualizada em Santa Cruz da Serra',
    slotNote:
      'Foto da doutora analisando os frascos em mãos em atendimento. Aceita .webp, .jpg ou .png.',
  },

  // Procedimentos Faciais
  'proc-botox': {
    id: 'proc-botox',
    category: 'procedures',
    expectedPath: '/images/procedures/botox.webp',
    src: '/images/procedures/botox.webp',
    srcCard: '/images/coverflow/botox.webp',
    alt: 'Comparativo antes e depois de aplicação de Botox em Santa Cruz da Serra',
    aspectClass: 'aspect-[454/390]',
    objectPosition: '50% 50%',
    fit: 'contain',
    editorialLabel: 'Botox',
    caption: 'Comparativo de antes e depois — resultado individual. Imagem publicada com autorização.',
    slotNote: 'Fotografia de antes e depois para o protocolo de Botox.',
  },
  'proc-bioestimuladores': {
    id: 'proc-bioestimuladores',
    category: 'procedures',
    expectedPath: '/images/procedures/bioestimuladores.webp',
    src: '/images/procedures/bioestimuladores.webp',
    alt: 'Comparativo antes e depois de bioestimuladores de colágeno para qualidade da pele',
    aspectClass: 'aspect-square',
    objectPosition: '50% 50%',
    editorialLabel: 'Bioestimuladores',
    caption: 'Comparativo de antes e depois — resultado individual. Imagem publicada com autorização.',
    slotNote: 'Fotografia de antes e depois para bioestimuladores de colágeno.',
  },
  'proc-full-face': {
    id: 'proc-full-face',
    category: 'procedures',
    expectedPath: '/images/procedures/full-face-feminino.webp',
    src: '/images/procedures/full-face-feminino.webp',
    srcCard: '/images/coverflow/full-face-feminino.webp',
    alt: 'Avaliação facial para planejamento de Full Face em Santa Cruz da Serra',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 45%',
    editorialLabel: 'Full Face',
    caption: 'Avaliação individualizada para planejamento global da face.',
    slotNote: 'Fotografia de avaliação facial para Full Face.',
  },
  'proc-rinomodelacao': {
    id: 'proc-rinomodelacao',
    category: 'procedures',
    expectedPath: '/images/procedures/rinomodelacao.webp',
    src: '/images/procedures/rinomodelacao.webp',
    srcCard: '/images/coverflow/rinomodelacao.webp',
    alt: 'Avaliação de perfil para rinomodelação em Santa Cruz da Serra',
    aspectClass: 'aspect-[3/4]',
    objectPosition: '50% 50%',
    editorialLabel: 'Rinomodelação',
    caption: 'Avaliação de perfil para planejamento de rinomodelação.',
    slotNote: 'Fotografia de perfil para avaliação de rinomodelação.',
  },

  // Procedimentos Corporais
  'proc-harmonizacao-intima': {
    id: 'proc-harmonizacao-intima',
    category: 'procedures',
    expectedPath: '/images/procedures/harmonizacao-intima.webp',
    src: '/images/procedures/harmonizacao-intima.webp',
    alt: 'Atendimento clínico reservado para harmonização íntima feminina',
    aspectClass: 'aspect-[4/5]',
    objectPosition: '50% 50%',
    editorialLabel: 'Atendimento reservado',
    caption: 'Atendimento clínico reservado e individualizado.',
    slotNote: 'Fotografia clínica discreta do atendimento reservado.',
  },
  'proc-tratamentos-corporais': {
    id: 'proc-tratamentos-corporais',
    category: 'procedures',
    expectedPath: '/images/procedures/tratamentos-corporais.webp',
    src: '/images/procedures/tratamentos-corporais.webp',
    alt: 'Comparativo antes e depois de harmonização corporal em Santa Cruz da Serra',
    aspectClass: 'aspect-square',
    objectPosition: '50% 50%',
    editorialLabel: 'Tratamentos corporais',
    caption: 'Comparativo de antes e depois — resultado individual. Imagem publicada com autorização.',
    slotNote: 'Fotografia de antes e depois para tratamentos corporais.',
  },
  'proc-depilacao-laser': {
    id: 'proc-depilacao-laser',
    category: 'procedures',
    expectedPath: '/images/procedures/depilacao-laser.webp',
    src: '/images/procedures/depilacao-laser.webp',
    srcCard: '/images/coverflow/depilacao-laser.webp',
    alt: 'Comparativo antes e depois de depilação a laser em Santa Cruz da Serra',
    aspectClass: 'aspect-[720/1133]',
    objectPosition: '50% 50%',
    editorialLabel: 'Depilação a laser',
    caption: 'Comparativo de antes e depois — resultado individual. Imagem publicada com autorização.',
    slotNote: 'Fotografia de antes e depois para depilação a laser.',
  },

  // Galeria de Resultados Autorizados (3 slots da Home)
  resultFeatured: {
    id: 'resultFeatured',
    category: 'results',
    expectedPath: '/images/results/terco-superior.webp',
    src: '/images/results/terco-superior.webp',
    srcCard: '/images/coverflow/terco-superior.webp',
    alt: 'Comparativo antes e depois de contorno de mandíbula e mento',
    aspectClass: 'aspect-[4/5]',
    objectPosition: '50% 50%',
    editorialLabel: 'Registro clínico · Contorno mandibular',
    caption: 'Comparativo de antes e depois — resultado individual. Imagem publicada com autorização.',
    slotNote: 'Imagem principal da galeria de resultados (autorização obrigatória).',
  },
  resultSecondaryA: {
    id: 'resultSecondaryA',
    category: 'results',
    expectedPath: '/images/results/equilibrio-volume-contorno.webp',
    src: '/images/results/equilibrio-volume-contorno.webp',
    srcCard: '/images/coverflow/equilibrio-volume-contorno.webp',
    alt: 'Comparativo antes e depois de equilíbrio de volume e contorno facial',
    aspectClass: 'aspect-square',
    objectPosition: '50% 50%',
    editorialLabel: 'Registro clínico · Equilíbrio de volume e contorno',
    caption: 'Comparativo de antes e depois — resultado individual. Imagem publicada com autorização.',
    slotNote: 'Segunda imagem da galeria de resultados (autorização obrigatória).',
  },
  resultSecondaryB: {
    id: 'resultSecondaryB',
    category: 'results',
    expectedPath: '/images/results/qualidade-pele-colageno.webp',
    src: '/images/results/qualidade-pele-colageno.webp',
    srcCard: '/images/coverflow/qualidade-pele-colageno.webp',
    alt: 'Comparativo antes e depois de qualidade de pele e colágeno',
    aspectClass: 'aspect-square',
    objectPosition: '50% 50%',
    editorialLabel: 'Registro clínico · Qualidade de pele e colágeno',
    caption: 'Comparativo de antes e depois — resultado individual. Imagem publicada com autorização.',
    slotNote: 'Terceira imagem da galeria de resultados (autorização obrigatória).',
  },
  clinicSpace: {
    id: 'clinicSpace',
    category: 'clinic',
    expectedPath: '/images/clinic/consultorio-santa-cruz-da-serra.webp',
    src: null,
    alt: 'Espaço de atendimento da Dra. Marcela Fontes em Santa Cruz da Serra',
    aspectClass: 'aspect-[16/10]',
    objectPosition: '50% 50%',
    editorialLabel: 'Consultório',
    caption: 'Av. Automóvel Clube, 12, Quadra 10 · Santa Cruz da Serra',
    slotNote: 'Fotografia do consultório ou sala de avaliação.',
  },
};

