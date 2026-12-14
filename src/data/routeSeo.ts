import { PROCEDURES } from './procedures.ts';

export interface RouteSeo {
  readonly title: string;
  readonly description: string;
  readonly canonicalPath?: string;
  readonly robots?: string;
}

const PAGE_SEO: Record<string, RouteSeo> = {
  'quem-somos': {
    title: 'Dra. Marcela Fontes | Biomédica Esteta em Duque de Caxias',
    description:
      'Conheça a Dra. Marcela Fontes, biomédica esteta em Santa Cruz da Serra, Duque de Caxias. Veja sua abordagem e procedimentos.',
  },
  procedimentos: {
    title: 'Procedimentos Estéticos em Duque de Caxias',
    description:
      'Conheça os procedimentos faciais, corporais e depilação a laser da Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias.',
  },
  'procedimentos-faciais': {
    title: 'Procedimentos Faciais em Duque de Caxias',
    description:
      'Botox, Full Face, bioestimuladores de colágeno e rinomodelação em Santa Cruz da Serra, Duque de Caxias. Avaliação individual dos procedimentos faciais.',
  },
  'procedimentos-corporais': {
    title: 'Procedimentos Corporais em Duque de Caxias',
    description:
      'Tratamentos corporais, harmonização íntima feminina e depilação a laser masculina e feminina em Santa Cruz da Serra, Duque de Caxias.',
  },
  resultados: {
    title: 'Resultados dos Procedimentos | Dra. Marcela Fontes',
    description:
      'Resultados individuais e autorizados dos procedimentos realizados pela Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias.',
  },
  depoimentos: {
    title: 'Avaliações de Pacientes no Google | Dra. Marcela Fontes',
    description:
      'Avaliações reais de pacientes da Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias: atendimento, ambiente e procedimentos.',
  },
  contato: {
    title: 'Contato e Localização | Dra. Marcela Fontes',
    description:
      'Entre em contato com a Dra. Marcela Fontes e agende sua avaliação em Santa Cruz da Serra, Duque de Caxias. WhatsApp (21) 97506-3169.',
  },
  'politica-de-privacidade': {
    title: 'Política de Privacidade e Cookies | Dra. Marcela Fontes',
    description:
      'Como a Dra. Marcela Fontes trata dados pessoais e utiliza cookies e recursos de terceiros neste site institucional.',
  },
  '404': {
    title: 'Página não encontrada (404) | Dra. Marcela Fontes',
    description:
      'O endereço acessado não foi encontrado. Volte para a página inicial, explore os procedimentos ou fale pelo WhatsApp da Dra. Marcela Fontes.',
    canonicalPath: '/404/',
    robots: 'noindex, follow',
  },
};

const PROCEDURE_SEO: Record<string, RouteSeo> = Object.fromEntries(
  PROCEDURES.map((procedure) => [
    `procedimentos/${procedure.slug}`,
    {
      title: procedure.seoTitle,
      description: procedure.seoDescription,
    },
  ]),
);

const ALIAS_SEO: Record<string, RouteSeo> = {
  'preenchimento-facial-em-duque-de-caxias': {
    title: 'Full Face em Duque de Caxias | Dra. Marcela Fontes',
    description:
      'Full Face e harmonização facial em Santa Cruz da Serra, Duque de Caxias: planejamento completo para equilíbrio, contorno e proporção. Agende sua avaliação.',
    canonicalPath: '/procedimentos/full-face/',
    robots: 'noindex, follow',
  },
  'procedimentos/preenchimento-facial': {
    title: 'Full Face em Duque de Caxias | Dra. Marcela Fontes',
    description:
      'Full Face e harmonização facial em Santa Cruz da Serra, Duque de Caxias: planejamento completo para equilíbrio, contorno e proporção. Agende sua avaliação.',
    canonicalPath: '/procedimentos/full-face/',
    robots: 'noindex, follow',
  },
};

for (const procedure of PROCEDURES) {
  ALIAS_SEO[procedure.legacyAliasPath.replace(/^\/|\/$/g, '')] = {
    title: procedure.seoTitle,
    description: procedure.seoDescription,
    canonicalPath: `/procedimentos/${procedure.slug}/`,
    robots: 'noindex, follow',
  };
}

export const ROUTE_SEO: Record<string, RouteSeo> = {
  ...PAGE_SEO,
  ...PROCEDURE_SEO,
  ...ALIAS_SEO,
};
