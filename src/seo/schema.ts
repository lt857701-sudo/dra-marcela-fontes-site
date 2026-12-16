import { PROCEDURES, getProcedurePath } from '../data/procedures.ts';
import { ROUTE_SEO } from '../data/routeSeo.ts';
import { SITE_CONFIG } from '../data/siteConfig.ts';
import { getCrawlContent, normalizeRoute } from './routeContent.ts';

/**
 * Schema.org JSON-LD por rota.
 *
 * Fonte única de verdade: o build grava este JSON-LD no HTML de cada rota e as
 * páginas também o injetam em runtime via <PageHead>. Assim crawlers com e sem
 * JavaScript recebem o mesmo grafo, sem duplicação.
 */

type SchemaNode = Record<string, unknown>;

const BUSINESS_ID = `${SITE_CONFIG.siteUrl}/#business`;
const PERSON_ID = `${SITE_CONFIG.siteUrl}/#dra-marcela-fontes`;
const WEBSITE_ID = `${SITE_CONFIG.siteUrl}/#website`;

const TELEPHONE = '+55-21-97506-3169';

function businessNode(): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    '@id': BUSINESS_ID,
    name: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.brandSubtitle}`,
    alternateName: SITE_CONFIG.brandName,
    description:
      'Clínica de estética avançada da biomédica esteta Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias/RJ. Procedimentos faciais, corporais e depilação a laser.',
    url: `${SITE_CONFIG.siteUrl}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_CONFIG.siteUrl}/icons/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_CONFIG.siteUrl}/images/brand/og-cover.png`,
    telephone: TELEPHONE,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetFull,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.cep,
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.address.coordinates.lat,
      longitude: SITE_CONFIG.address.coordinates.lng,
    },
    hasMap: SITE_CONFIG.address.googleMapsUrl,
    sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.address.googleMapsUrl],
    openingHoursSpecification: SITE_CONFIG.pendingValidation.hours.schedule.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
    employee: { '@id': PERSON_ID },
    areaServed: {
      '@type': 'City',
      name: 'Duque de Caxias',
    },
  };
}

function personNode(): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_CONFIG.brandName,
    jobTitle: SITE_CONFIG.profession,
    identifier: SITE_CONFIG.pendingValidation.crbm.candidateValue,
    hasCredential: SITE_CONFIG.pendingValidation.academicCredentials.verified
      ? SITE_CONFIG.pendingValidation.academicCredentials.items
          .filter((item) => item.label !== 'Registro profissional')
          .map((item) => ({
            '@type': 'EducationalOccupationalCredential',
            name: item.value,
            credentialCategory: item.label,
          }))
      : undefined,
    worksFor: { '@id': BUSINESS_ID },
    workLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: SITE_CONFIG.address.streetFull,
        addressLocality: SITE_CONFIG.address.city,
        addressRegion: SITE_CONFIG.address.state,
        postalCode: SITE_CONFIG.address.cep,
        addressCountry: 'BR',
      },
    },
    sameAs: [SITE_CONFIG.instagramUrl],
  };
}

function websiteNode(): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_CONFIG.siteUrl}/`,
    name: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.brandSubtitle}`,
    inLanguage: 'pt-BR',
    publisher: { '@id': BUSINESS_ID },
  };
}

interface BreadcrumbItem {
  readonly label: string;
  readonly href: string;
}

function breadcrumbNode(items: readonly BreadcrumbItem[]): SchemaNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: `${SITE_CONFIG.siteUrl}${item.href}`,
    })),
  };
}

function webPageNode(
  route: string,
  type: 'WebPage' | 'MedicalWebPage',
  breadcrumb: readonly BreadcrumbItem[],
): SchemaNode | undefined {
  const seo = ROUTE_SEO[normalizeRoute(route)];
  if (!seo) return undefined;

  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${SITE_CONFIG.siteUrl}${breadcrumb[breadcrumb.length - 1].href}#webpage`,
    url: `${SITE_CONFIG.siteUrl}${breadcrumb[breadcrumb.length - 1].href}`,
    name: seo.title,
    description: seo.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    ...(type === 'MedicalWebPage' ? { lastReviewed: '2026-12-14' } : {}),
  };
}

function faqNode(route: string): SchemaNode | undefined {
  const content = getCrawlContent(route);
  if (!content?.faqs || content.faqs.length === 0) return undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function procedureNode(route: string): SchemaNode | undefined {
  const key = normalizeRoute(route);
  const slug = key.replace(/^procedimentos\//, '');
  const procedure = PROCEDURES.find((item) => item.slug === slug);
  if (!procedure) return undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': `${SITE_CONFIG.siteUrl}${getProcedurePath(procedure.slug)}#procedure`,
    name: procedure.h1,
    description: procedure.seoDescription,
    procedureType: 'https://schema.org/NoninvasiveProcedure',
    howPerformed: procedure.sections
      .map((section) => `${section.heading}: ${section.paragraphs.join(' ')}`)
      .join(' '),
    preparation: procedure.introText,
    followup:
      'Cuidados e acompanhamento são orientados individualmente durante a avaliação e o retorno.',
    offeredBy: { '@id': BUSINESS_ID },
    performer: { '@id': PERSON_ID },
  };
}

function routeBreadcrumb(route: string): BreadcrumbItem[] {
  const key = normalizeRoute(route);
  const home = { label: 'Início', href: '/' };

  if (key === '/') return [home];

  if (key.startsWith('procedimentos/')) {
    const slug = key.replace(/^procedimentos\//, '');
    const procedure = PROCEDURES.find((item) => item.slug === slug);
    return [
      home,
      { label: 'Procedimentos', href: '/procedimentos/' },
      { label: procedure?.breadcrumbLabel ?? slug, href: `/${key}/` },
    ];
  }

  const labels: Record<string, string> = {
    'quem-somos': 'Quem Somos',
    procedimentos: 'Procedimentos',
    'procedimentos-faciais': 'Procedimentos Faciais',
    'procedimentos-corporais': 'Procedimentos Corporais',
    resultados: 'Resultados',
    depoimentos: 'Depoimentos',
    contato: 'Contato',
    'politica-de-privacidade': 'Privacidade e Cookies',
    '404': 'Página não encontrada',
  };

  const label = labels[key];
  if (!label) return [home];

  if (key === 'procedimentos-faciais' || key === 'procedimentos-corporais') {
    return [home, { label: 'Procedimentos', href: '/procedimentos/' }, { label, href: `/${key}/` }];
  }

  return [home, { label, href: `/${key}/` }];
}

/**
 * Retorna o grafo JSON-LD de uma rota. Rotas ausentes do mapa de SEO
 * (aliases e 404) recebem apenas os nós globais quando fizer sentido.
 */
export function getRouteSchemas(route: string): SchemaNode[] {
  const key = normalizeRoute(route);
  if (key === '404') return [];

  // Rotas noindex (aliases e páginas de redirecionamento) não recebem grafo.
  if (ROUTE_SEO[key]?.robots?.includes('noindex')) return [];

  const breadcrumb = routeBreadcrumb(route);
  const isProcedure = key.startsWith('procedimentos/');
  const nodes: SchemaNode[] = [];

  if (key === '/') {
    nodes.push(businessNode(), personNode(), websiteNode());
  }

  if (key === 'quem-somos') {
    nodes.push(businessNode(), personNode());
  }

  if (key === 'contato') {
    nodes.push(businessNode());
  }

  const page = webPageNode(route, isProcedure ? 'MedicalWebPage' : 'WebPage', breadcrumb);
  if (page) nodes.push(page);

  if (isProcedure) {
    const procedure = procedureNode(route);
    if (procedure) nodes.push(procedure);
  }

  if (breadcrumb.length > 1) {
    nodes.push(breadcrumbNode(breadcrumb));
  }

  const faq = faqNode(route);
  if (faq) nodes.push(faq);

  return nodes;
}
