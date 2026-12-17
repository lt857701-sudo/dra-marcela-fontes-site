import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ActionButton } from '../components/Buttons';
import { EditorialMediaFrame } from '../components/EditorialMediaFrame';
import { FaqAccordion } from '../components/FaqAccordion';
import { PageHead } from '../components/PageHead';
import { ProcedureRowList } from '../components/ProcedureRowList';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  getProcedureBySlug,
  type ProcedureData,
} from '../data/procedures';
import {
  CONTENT_LAST_UPDATED_LABEL,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '../data/siteConfig';
import { getRouteSchemas } from '../seo/schema';
import { NotFoundPage } from './NotFoundPage';

export interface ProcedimentoDetailPageProps {
  readonly explicitSlug?: string;
}

export function ProcedimentoDetailPage({ explicitSlug }: Readonly<ProcedimentoDetailPageProps>) {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const slug = explicitSlug || routeSlug;
  const procedure = getProcedureBySlug(slug);

  if (!procedure) {
    return <NotFoundPage />;
  }

  const relatedProcedures = procedure.relatedSlugs
    .map((relSlug) => getProcedureBySlug(relSlug))
    .filter((item): item is ProcedureData => Boolean(item));

  const categoryAnchor =
    procedure.category === 'faciais' ? '/procedimentos/#faciais' : '/procedimentos/#corporais';

  const indexLinks = [
    ...procedure.sections.map((sec) => ({ id: sec.id, label: sec.heading })),
    { id: 'resultados-procedimento', label: 'Resultados' },
    { id: 'faq-procedimento', label: 'Perguntas frequentes' },
  ];

  const isIntimateProcedure = procedure.slug === 'harmonizacao-intima-feminina';

  return (
    <>
      <PageHead
        title={procedure.seoTitle}
        description={procedure.seoDescription}
        schemas={getRouteSchemas(`procedimentos/${procedure.slug}`)}
      />

      {/* Hero da página de procedimento (2 colunas: conteúdo + painel de agendamento Champagne) */}
      <section className="surface-hero-editorial pt-10 pb-12 lg:pt-14 lg:pb-16 border-b border-[#D6A27E]/45">
        <div className="editorial-container">
          <Breadcrumbs
            items={[
              { label: 'Início', to: '/' },
              { label: procedure.categoryLabel, to: categoryAnchor },
              { label: procedure.breadcrumbLabel },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-4">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#5C341F]">{procedure.categoryLabel}</p>
              <h1 className="mt-3 h1-editorial text-[#42261B]">{procedure.h1}</h1>
              <p className="mt-4 font-sans font-medium text-[18px] leading-[1.55] text-[#42261B] max-w-[46ch]">
                {procedure.subtitle}
              </p>
              <p className="mt-4 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[56ch]">
                {procedure.introText}
              </p>
              <p className="mt-3 font-sans text-[12px] leading-[1.5] text-[#5C341F]">
                Última atualização do conteúdo: {CONTENT_LAST_UPDATED_LABEL}
              </p>
            </div>

            <div className="lg:col-span-5">
              <aside
                aria-label="Agendamento do procedimento"
                className="bg-[#F3E1CE] border border-[#D6A27E]/60 rounded-[14px] p-6 lg:p-8"
              >
                <p className="eyebrow text-[#5C341F]">Agendamento</p>
                <h2 className="mt-2 h3-editorial text-[#42261B]">
                  {procedure.ctaHeroLabel}
                </h2>
                <p className="mt-3 font-sans text-[14px] leading-[1.6] text-[#5C341F]">
                  WhatsApp {SITE_CONFIG.whatsappDisplay}
                  <br />
                  {SITE_CONFIG.address.streetFull} · {SITE_CONFIG.address.neighborhood}
                </p>
                <div className="mt-6">
                  <ActionButton
                    variant="primary-light"
                    href={buildWhatsAppUrl(procedure.whatsappContextMessage)}
                    external
                    showArrow
                    fullWidthMobile
                  >
                    Falar pelo WhatsApp
                  </ActionButton>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* Corpo com índice lateral + conteúdo principal */}
      <section className="surface-champagne-ambient section-py">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Índice da página */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="pb-6 lg:pb-0 border-b lg:border-b-0 border-[#D6A27E]/45">
                <p className="eyebrow text-[#5C341F] mb-3">Nesta página</p>
                <nav aria-label="Índice do procedimento">
                  <ul className="flex flex-wrap lg:flex-col gap-x-5 gap-y-2.5 text-[14px]">
                    {indexLinks.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="inline-flex items-center gap-2 py-0.5 font-sans text-[#5C341F] hover:text-[#42261B] transition-colors"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#C47849] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            {/* Conteúdo principal */}
            <div className="lg:col-span-8 space-y-12">
              <ScrollReveal>
                <EditorialMediaFrame mediaKey={procedure.mediaKey} priority />
              </ScrollReveal>

              {procedure.sections.map((section) => (
                <ScrollReveal key={section.id}>
                  <article
                    id={section.id}
                    className="scroll-mt-28 pt-8 border-t border-[#D6A27E]/40 first:border-t-0 first:pt-0"
                  >
                    <h2 className="h2-editorial text-[#42261B]">{section.heading}</h2>
                    <div className="mt-4 space-y-4 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[64ch]">
                      {section.paragraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                </ScrollReveal>
              ))}

              {/* Autoridade da profissional */}
              <ScrollReveal>
                <div className="p-6 lg:p-8 rounded-[12px] bg-[#F3E1CE] border border-[#D6A27E]/50">
                  <p className="eyebrow text-[#5C341F]">Avaliação com a profissional</p>
                  <h2 className="mt-2 h3-editorial text-[#42261B]">Conheça a doutora</h2>
                  <p className="mt-3 font-sans text-[15px] leading-[1.7] text-[#5C341F] max-w-[60ch]">
                    {SITE_CONFIG.brandName} é {SITE_CONFIG.profession.toLowerCase()} e realiza
                    atendimento presencial em {SITE_CONFIG.address.neighborhood},{' '}
                    {SITE_CONFIG.address.city}/{SITE_CONFIG.address.state}. Cada indicação depende de
                    consulta individual e análise das suas características.
                  </p>
                  <div className="mt-4">
                    <Link
                      to="/quem-somos/"
                      className="group inline-flex items-center gap-1.5 font-sans font-semibold text-[14px] text-[#42261B] hover:text-[#5C341F] underline-offset-4 hover:underline transition-colors duration-150"
                    >
                      <span>Conhecer a Dra. Marcela Fontes</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#C47849] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>

              {/* Resultados do procedimento */}
              <ScrollReveal>
                <article
                  id="resultados-procedimento"
                  className="scroll-mt-28 pt-8 border-t border-[#D6A27E]/40"
                >
                  <h2 className="h2-editorial text-[#42261B]">
                    Resultados · {procedure.breadcrumbLabel}
                  </h2>
                  {isIntimateProcedure ? (
                    <div className="mt-5 p-6 lg:p-8 rounded-[12px] bg-[#F3E1CE] border border-[#D6A27E]/55 flex items-start gap-4">
                      <ShieldCheck
                        className="w-5 h-5 text-[#C47849] shrink-0 mt-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      <p className="font-sans text-[15px] leading-[1.7] text-[#42261B]">
                        {procedure.resultsCaption}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <EditorialMediaFrame mediaKey="resultFeatured" variant="gallery" preferCard />
                        <EditorialMediaFrame mediaKey="resultSecondaryA" variant="gallery" preferCard />
                      </div>
                      <p className="mt-4 font-sans text-[12px] leading-[1.55] text-[#5C341F]">
                        {procedure.resultsCaption}
                      </p>
                    </div>
                  )}
                </article>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ específico do procedimento */}
      <section
        id="faq-procedimento"
        className="surface-cream-deep-ambient section-py border-y border-[#D6A27E]/45 scroll-mt-24"
      >
        <div className="editorial-container">
          <ScrollReveal>
            <div className="max-w-[900px]">
              <p className="eyebrow text-[#5C341F]">Dúvidas frequentes</p>
              <h2 className="mt-3 mb-8 h2-editorial text-[#42261B]">
                Perguntas sobre {procedure.breadcrumbLabel}
              </h2>
              <FaqAccordion items={procedure.faqs} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Procedimentos relacionados (cards editoriais com foto ampla e botão interno) */}
      <section className="surface-offwhite-ambient section-py">
        <div className="editorial-container">
          <ScrollReveal>
            <p className="eyebrow text-[#5C341F]">Explore também</p>
            <h2 className="mt-3 mb-10 h2-editorial text-[#42261B]">
              Procedimentos relacionados
            </h2>
          </ScrollReveal>

          <ProcedureRowList procedures={relatedProcedures} showNumbers={false} />
        </div>
      </section>

      {/* CTA Final específico */}
      <section className="surface-cream-deep-ambient text-[#42261B] border-t border-[#D6A27E]/45 section-py">
        <div className="editorial-container flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-[560px]">
            <h2 className="h2-editorial text-[#42261B]">{procedure.ctaFinalLabel}</h2>
            <p className="mt-3 font-sans text-[16px] leading-[1.7] text-[#5C341F]">
              Atendimento em {SITE_CONFIG.address.streetFull}, {SITE_CONFIG.address.neighborhood},{' '}
              {SITE_CONFIG.address.city}/{SITE_CONFIG.address.state}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3.5">
            <ActionButton
              variant="primary-light"
              href={buildWhatsAppUrl(procedure.whatsappContextMessage)}
              external
              showArrow
              fullWidthMobile
            >
              Agendar pelo WhatsApp
            </ActionButton>
            <ActionButton variant="secondary-light" to="/procedimentos/" fullWidthMobile>
              Todos os procedimentos
            </ActionButton>
          </div>
        </div>
      </section>
    </>
  );
}
