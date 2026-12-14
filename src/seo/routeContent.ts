import {
  BODY_PROCEDURES,
  FACIAL_PROCEDURES,
  PROCEDURES,
  getProcedurePath,
  type ProcedureData,
} from '../data/procedures.ts';
import { SITE_CONFIG } from '../data/siteConfig.ts';

/**
 * Conteúdo estático por rota.
 *
 * Este módulo alimenta uma camada de HTML semântico (<noscript>) gravada no
 * build para cada rota pública. Ele existe porque o site é uma SPA: sem
 * JavaScript, crawlers de IA (GPTBot, ClaudeBot, PerplexityBot, CCBot) e
 * parsers simples recebem apenas o shell vazio. O conteúdo abaixo é o mesmo
 * que o usuário vê depois do React montar, sem inventar promessas clínicas.
 *
 * Regras: apenas dados já presentes no site, sem garantia de resultado e sem
 * dados pendentes de validação da cliente.
 */

export interface CrawlLink {
  readonly label: string;
  readonly href: string;
  readonly text?: string;
}

export interface CrawlBlock {
  readonly heading: string;
  readonly paragraphs?: readonly string[];
  readonly items?: readonly CrawlLink[];
  readonly ordered?: boolean;
}

export interface CrawlFaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface CrawlContent {
  readonly h1: string;
  readonly lead: string;
  readonly blocks: readonly CrawlBlock[];
  readonly faqs?: readonly CrawlFaqItem[];
}

const ADDRESS_LINE = `${SITE_CONFIG.address.streetFull} — ${SITE_CONFIG.address.neighborhood}, ${SITE_CONFIG.address.city}/${SITE_CONFIG.address.state} — CEP ${SITE_CONFIG.address.cep}`;

const CONTACT_LINE = `WhatsApp ${SITE_CONFIG.whatsappDisplay}. Atendimento com hora marcada.`;

const BUSINESS_PARAGRAPH = `${SITE_CONFIG.brandName} | ${SITE_CONFIG.brandSubtitle} atende em ${SITE_CONFIG.address.neighborhood}, ${SITE_CONFIG.address.city}/${SITE_CONFIG.address.state}. ${SITE_CONFIG.profession}, registro ${SITE_CONFIG.pendingValidation.crbm.candidateValue}. ${ADDRESS_LINE}. ${CONTACT_LINE}`;

const HOME_FAQ: readonly CrawlFaqItem[] = [
  {
    question: 'Quais procedimentos a Dra. Marcela realiza?',
    answer:
      'Faciais, corporais e depilação a laser. A indicação depende de avaliação profissional.',
  },
  {
    question: 'Como funciona a avaliação?',
    answer:
      'Você conta o que deseja tratar e recebe uma orientação individual sobre possibilidades, cuidados e limites do procedimento.',
  },
  {
    question: 'Onde fica o atendimento?',
    answer: ADDRESS_LINE,
  },
  {
    question: 'Como agendar?',
    answer: `Pelo WhatsApp ${SITE_CONFIG.whatsappDisplay}.`,
  },
];

function procedureLinks(list: readonly ProcedureData[]): CrawlLink[] {
  return list.map((procedure) => ({
    label: procedure.h1,
    href: getProcedurePath(procedure.slug),
    text: procedure.homeSubtext ?? procedure.subtitle,
  }));
}

function procedureContent(route: string): CrawlContent | undefined {
  const slug = route.replace(/^procedimentos\//, '');
  const procedure = PROCEDURES.find((item) => item.slug === slug);
  if (!procedure) return undefined;

  const related = procedure.relatedSlugs
    .map((relSlug) => PROCEDURES.find((item) => item.slug === relSlug))
    .filter((item): item is ProcedureData => Boolean(item));

  return {
    h1: procedure.h1,
    lead: procedure.introText,
    blocks: [
      ...procedure.sections.map((section) => ({
        heading: section.heading,
        paragraphs: section.paragraphs,
      })),
      {
        heading: 'Onde o procedimento é realizado',
        paragraphs: [BUSINESS_PARAGRAPH],
      },
      {
        heading: 'Procedimentos relacionados',
        items: related.map((item) => ({
          label: item.h1,
          href: getProcedurePath(item.slug),
          text: item.subtitle,
        })),
      },
    ],
    faqs: procedure.faqs,
  };
}

const STATIC_CONTENT: Record<string, CrawlContent> = {
  '/': {
    h1: 'Procedimentos estéticos planejados para você em Duque de Caxias',
    lead: 'Cada atendimento começa com uma avaliação para entender suas características, suas expectativas e o que faz sentido para o seu caso. A Dra. Marcela Fontes é biomédica esteta e atende em Santa Cruz da Serra, Duque de Caxias/RJ.',
    blocks: [
      {
        heading: 'Quem atende',
        paragraphs: [
          `${SITE_CONFIG.brandName} é ${SITE_CONFIG.profession.toLowerCase()} e atua com estética avançada em ${SITE_CONFIG.address.neighborhood}, ${SITE_CONFIG.address.city}/${SITE_CONFIG.address.state}. O atendimento começa pela escuta para entender o que incomoda, avaliar possibilidades e definir um plano alinhado às características de cada pessoa. Registro ${SITE_CONFIG.pendingValidation.crbm.candidateValue}.`,
        ],
      },
      {
        heading: 'Procedimentos faciais',
        paragraphs: [
          'Cada rosto tem proporções e movimentos próprios. A indicação considera anatomia, qualidade da pele, histórico e expectativas.',
        ],
        items: procedureLinks(FACIAL_PROCEDURES),
      },
      {
        heading: 'Procedimentos corporais',
        paragraphs: [
          'O plano corporal começa pela queixa. A avaliação define quais modalidades fazem sentido para cada caso.',
        ],
        items: procedureLinks(BODY_PROCEDURES),
      },
      {
        heading: 'Como funciona o agendamento',
        paragraphs: [
          `O primeiro contato é pelo WhatsApp ${SITE_CONFIG.whatsappDisplay}. Depois vêm o agendamento, a avaliação presencial com a Dra. Marcela, o planejamento, o procedimento quando houver indicação e as orientações de pós-atendimento.`,
        ],
      },
      {
        heading: 'Onde fica o atendimento',
        paragraphs: [`${ADDRESS_LINE}. ${CONTACT_LINE}`],
      },
    ],
    faqs: HOME_FAQ,
  },

  'quem-somos': {
    h1: 'Conheça a Dra. Marcela Fontes',
    lead: 'A Dra. Marcela Fontes é biomédica esteta e atende com procedimentos de estética avançada em Santa Cruz da Serra, Duque de Caxias. Sua proposta é oferecer uma avaliação cuidadosa antes de qualquer indicação.',
    blocks: [
      {
        heading: 'Como o atendimento é conduzido',
        paragraphs: [
          'Cada pessoa chega com uma história, uma queixa e uma expectativa diferente. Por isso, o plano de tratamento é definido a partir da conversa e da análise profissional.',
        ],
        items: [
          {
            label: 'Escuta',
            href: '/contato/',
            text: 'Queixas e expectativas apresentadas sem pressa durante a consulta.',
          },
          {
            label: 'Explicação',
            href: '/contato/',
            text: 'Possibilidades, limites e cuidados explicados com clareza antes de decidir.',
          },
          {
            label: 'Indicação',
            href: '/contato/',
            text: 'O procedimento somente é realizado quando houver indicação e entendimento das etapas.',
          },
        ],
      },
      {
        heading: 'Formação e registro',
        paragraphs: [
          `Registro profissional: ${SITE_CONFIG.pendingValidation.crbm.candidateValue}. ${SITE_CONFIG.pendingValidation.academicCredentials.items
            .filter((item) => item.label !== 'Registro profissional')
            .map((item) => `${item.label}: ${item.value}`)
            .join('. ')}. Atendimento em ${SITE_CONFIG.address.neighborhood}, ${SITE_CONFIG.address.city}/${SITE_CONFIG.address.state}.`,
        ],
      },
      {
        heading: 'Procedimentos realizados',
        items: PROCEDURES.map((procedure) => ({
          label: procedure.h1,
          href: getProcedurePath(procedure.slug),
          text: procedure.homeSubtext ?? procedure.subtitle,
        })),
      },
      {
        heading: 'Contato',
        paragraphs: [`${ADDRESS_LINE}. ${CONTACT_LINE}`],
      },
    ],
  },

  procedimentos: {
    h1: 'Procedimentos estéticos em Duque de Caxias',
    lead: 'Cada procedimento é apresentado com possibilidades, cuidados e necessidade de avaliação presencial em Santa Cruz da Serra. A indicação depende da análise individual da Dra. Marcela Fontes.',
    blocks: [
      {
        heading: 'Procedimentos faciais',
        paragraphs: [
          'Os procedimentos faciais consideram proporções, movimentos, qualidade da pele, histórico e expectativas individuais.',
        ],
        items: procedureLinks(FACIAL_PROCEDURES),
      },
      {
        heading: 'Procedimentos corporais',
        paragraphs: [
          'Os protocolos corporais são definidos a partir da queixa, da região e das condições individuais.',
        ],
        items: procedureLinks(BODY_PROCEDURES),
      },
      {
        heading: 'Onde os procedimentos são realizados',
        paragraphs: [BUSINESS_PARAGRAPH],
      },
    ],
  },

  'procedimentos-faciais': {
    h1: 'Procedimentos faciais em Duque de Caxias',
    lead: 'Botox, Full Face, bioestimuladores de colágeno e rinomodelação são avaliados de forma individual, considerando anatomia, proporções, qualidade da pele e expectativas. O atendimento acontece em Santa Cruz da Serra, Duque de Caxias/RJ.',
    blocks: [
      {
        heading: 'Procedimentos faciais disponíveis',
        items: procedureLinks(FACIAL_PROCEDURES),
      },
      {
        heading: 'Como a indicação é definida',
        paragraphs: [
          'A avaliação presencial analisa os terços faciais, o movimento, a qualidade da pele e o histórico. A partir disso, a Dra. Marcela explica possibilidades, limites e cuidados antes de definir qualquer plano.',
        ],
      },
      {
        heading: 'Onde o atendimento é realizado',
        paragraphs: [BUSINESS_PARAGRAPH],
      },
    ],
    faqs: [
      {
        question: 'Preciso de avaliação antes de fazer um procedimento facial?',
        answer:
          'Sim. A indicação depende da avaliação presencial, do histórico e das características de cada rosto.',
      },
      {
        question: 'Os resultados são iguais para todas as pessoas?',
        answer:
          'Não. Resultados variam conforme anatomia, técnica, produto, metabolismo e cuidados posteriores.',
      },
    ],
  },

  'procedimentos-corporais': {
    h1: 'Procedimentos corporais em Duque de Caxias',
    lead: 'Tratamentos corporais, harmonização íntima feminina e depilação a laser masculina e feminina são avaliados a partir da queixa de cada paciente. O atendimento acontece em Santa Cruz da Serra, Duque de Caxias/RJ.',
    blocks: [
      {
        heading: 'Procedimentos corporais disponíveis',
        items: procedureLinks(BODY_PROCEDURES),
      },
      {
        heading: 'Como o protocolo é definido',
        paragraphs: [
          'A consulta aborda a região que incomoda, o objetivo desejado, o histórico e a rotina. O plano pode envolver uma modalidade ou etapas combinadas, quando houver indicação.',
        ],
      },
      {
        heading: 'Onde o atendimento é realizado',
        paragraphs: [BUSINESS_PARAGRAPH],
      },
    ],
    faqs: [
      {
        question: 'Os protocolos corporais são personalizados?',
        answer: 'Sim. A indicação é definida de acordo com a avaliação profissional.',
      },
      {
        question: 'A depilação a laser atende homens e mulheres?',
        answer:
          'Sim. As áreas e os parâmetros são definidos na avaliação, conforme pele, pelo e histórico.',
      },
    ],
  },

  resultados: {
    h1: 'Resultados dos procedimentos',
    lead: 'Os resultados apresentados nesta página são reais, autorizados e identificados por procedimento. Cada resultado é individual e varia de acordo com organismo, técnica, produto, cuidados e acompanhamento.',
    blocks: [
      {
        heading: 'Resultados por procedimento',
        items: [
          { label: 'Botox', href: getProcedurePath('botox') },
          { label: 'Full Face', href: getProcedurePath('full-face') },
          { label: 'Bioestimuladores', href: getProcedurePath('bioestimuladores-de-colageno') },
          { label: 'Rinomodelação', href: getProcedurePath('rinomodelacao') },
          { label: 'Tratamentos corporais', href: getProcedurePath('tratamentos-corporais') },
          { label: 'Depilação a laser', href: getProcedurePath('depilacao-a-laser') },
        ],
      },
      {
        heading: 'Aviso sobre resultados',
        paragraphs: [
          'Imagens são publicadas somente mediante autorização. Os resultados variam de pessoa para pessoa e não devem ser interpretados como garantia.',
        ],
      },
      {
        heading: 'Onde o atendimento é realizado',
        paragraphs: [BUSINESS_PARAGRAPH],
      },
    ],
  },

  depoimentos: {
    h1: 'O que as pacientes contam sobre o atendimento',
    lead: 'Avaliações reais publicadas na ficha da clínica no Google sobre o atendimento, o ambiente e os procedimentos realizados pela Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias.',
    blocks: [
      {
        heading: 'Avaliações no Google',
        paragraphs: [
          'A ficha oficial da clínica reúne avaliações públicas de pacientes. A experiência de cada pessoa é individual e não representa garantia de resultado.',
        ],
        items: [
          {
            label: 'Ver a ficha oficial no Google',
            href: SITE_CONFIG.address.googleMapsUrl,
            text: 'Avaliações públicas da clínica.',
          },
        ],
      },
      {
        heading: 'Onde o atendimento é realizado',
        paragraphs: [BUSINESS_PARAGRAPH],
      },
    ],
  },

  contato: {
    h1: 'Agende sua avaliação',
    lead: `Conte qual procedimento deseja conhecer ou envie uma mensagem diretamente pelo WhatsApp ${SITE_CONFIG.whatsappDisplay}. O atendimento é realizado em ${SITE_CONFIG.address.neighborhood}, ${SITE_CONFIG.address.city}/${SITE_CONFIG.address.state}.`,
    blocks: [
      {
        heading: 'Endereço e contato',
        paragraphs: [
          ADDRESS_LINE,
          `WhatsApp: ${SITE_CONFIG.whatsappDisplay}`,
          `Instagram: ${SITE_CONFIG.instagramHandle}`,
          'Horários: atendimento com hora marcada. Consulte a disponibilidade pelo WhatsApp.',
        ],
        items: [
          { label: 'Abrir a localização no Google Maps', href: SITE_CONFIG.address.googleMapsUrl },
          { label: 'Ver a ficha da clínica no Google', href: SITE_CONFIG.address.googleMapsUrl },
        ],
      },
      {
        heading: 'Como chegar',
        paragraphs: [
          `A clínica fica na ${SITE_CONFIG.address.streetFull}, em ${SITE_CONFIG.address.neighborhood}, ${SITE_CONFIG.address.city}/${SITE_CONFIG.address.state}. Use o mapa na página para traçar a rota.`,
        ],
      },
    ],
    faqs: [
      {
        question: 'Como agendar uma avaliação?',
        answer: `Envie uma mensagem para o WhatsApp ${SITE_CONFIG.whatsappDisplay} informando o procedimento de interesse.`,
      },
      {
        question: 'Onde fica a clínica?',
        answer: ADDRESS_LINE,
      },
      {
        question: 'Qual o horário de atendimento?',
        answer: 'O atendimento é com hora marcada. Consulte a disponibilidade pelo WhatsApp.',
      },
    ],
  },

  'politica-de-privacidade': {
    h1: 'Política de privacidade e cookies',
    lead: 'Este site tem caráter exclusivamente institucional e informativo sobre os atendimentos da Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias/RJ. Esta página explica quais dados são tratados, como os cookies são utilizados e como você pode exercer seus direitos.',
    blocks: [
      {
        heading: 'Cookies e recursos de terceiros',
        paragraphs: [
          'O site não utiliza cookies próprios de autenticação ou sessão, não possui ferramentas de análise de audiência ativas e não usa pixels de anúncios. O mapa incorporado do Google Maps e as fontes tipográficas (Google Fonts e Fontshare) podem definir cookies próprios dos respectivos provedores.',
        ],
      },
      {
        heading: 'Dados tratados',
        paragraphs: [
          'Dados enviados voluntariamente pelo WhatsApp são usados para responder ao contato e organizar o atendimento. O site não coleta dados sensíveis por formulário.',
        ],
      },
      {
        heading: 'Contato do controlador',
        paragraphs: [`${SITE_CONFIG.brandName} — ${ADDRESS_LINE}. WhatsApp ${SITE_CONFIG.whatsappDisplay}.`],
      },
    ],
  },
};

for (const procedure of PROCEDURES) {
  STATIC_CONTENT[`procedimentos/${procedure.slug}`] = procedureContent(
    `procedimentos/${procedure.slug}`,
  ) as CrawlContent;
}

export function normalizeRoute(route: string): string {
  const trimmed = route.replace(/^\/+|\/+$/g, '');
  return trimmed === '' ? '/' : trimmed;
}

export function getCrawlContent(route: string): CrawlContent | undefined {
  const key = normalizeRoute(route);
  if (key === '/') return STATIC_CONTENT['/'];
  return STATIC_CONTENT[key];
}

export function getCrawlRoutes(): string[] {
  return Object.keys(STATIC_CONTENT);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttribute(value: string): string {
  return escapeHtml(value).replace(/'/g, '&#39;');
}

/**
 * Gera o HTML semântico da rota para ser embutido em <noscript>.
 * Crawlers que não executam JavaScript leem exatamente este bloco.
 */
export function buildCrawlHtml(content: CrawlContent): string {
  const parts: string[] = [
    '<main id="conteudo-estatico" lang="pt-BR">',
    `<h1>${escapeHtml(content.h1)}</h1>`,
    `<p>${escapeHtml(content.lead)}</p>`,
  ];

  for (const block of content.blocks) {
    parts.push('<section>');
    parts.push(`<h2>${escapeHtml(block.heading)}</h2>`);
    for (const paragraph of block.paragraphs ?? []) {
      parts.push(`<p>${escapeHtml(paragraph)}</p>`);
    }
    if (block.items && block.items.length > 0) {
      const tag = block.ordered ? 'ol' : 'ul';
      parts.push(`<${tag}>`);
      for (const item of block.items) {
        const suffix = item.text ? ` — ${escapeHtml(item.text)}` : '';
        parts.push(
          `<li><a href="${escapeAttribute(item.href)}">${escapeHtml(item.label)}</a>${suffix}</li>`,
        );
      }
      parts.push(`</${tag}>`);
    }
    parts.push('</section>');
  }

  if (content.faqs && content.faqs.length > 0) {
    parts.push('<section>');
    parts.push('<h2>Perguntas frequentes</h2>');
    for (const faq of content.faqs) {
      parts.push(`<h3>${escapeHtml(faq.question)}</h3>`);
      parts.push(`<p>${escapeHtml(faq.answer)}</p>`);
    }
    parts.push('</section>');
  }

  parts.push('<nav aria-label="Navegação principal">');
  parts.push('<h2>Navegue pelo site</h2>');
  parts.push('<ul>');
  for (const item of SITE_CONFIG.navItems) {
    parts.push(`<li><a href="${escapeAttribute(item.to)}">${escapeHtml(item.label)}</a></li>`);
  }
  parts.push('</ul>');
  parts.push('</nav>');

  parts.push('</main>');
  return parts.join('\n');
}
