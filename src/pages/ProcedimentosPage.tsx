import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ActionButton } from '../components/Buttons';
import { PageHead } from '../components/PageHead';
import { ProcedureCollage } from '../components/ProcedureCollage';
import { ScrollReveal } from '../components/ScrollReveal';
import { BODY_PROCEDURES, FACIAL_PROCEDURES } from '../data/procedures';
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteConfig';
import { getRouteSchemas } from '../seo/schema';

export interface ProcedimentosPageProps {
  readonly initialFocus?: 'faciais' | 'corporais';
}

export function ProcedimentosPage({ initialFocus }: Readonly<ProcedimentosPageProps>) {
  const { pathname, hash } = useLocation();
  const routeKey = pathname.replace(/^\/+|\/+$/g, '');

  const pageCopy =
    initialFocus === 'faciais'
      ? {
          eyebrow: 'Procedimentos faciais',
          h1: 'Procedimentos faciais em Duque de Caxias',
          lead: 'Botox, Full Face, bioestimuladores de colágeno e rinomodelação avaliados de forma individual, considerando anatomia, proporções, qualidade da pele e expectativas.',
          title: 'Procedimentos Faciais em Duque de Caxias',
          description:
            'Botox, Full Face, bioestimuladores de colágeno e rinomodelação em Santa Cruz da Serra, Duque de Caxias. Avaliação individual dos procedimentos faciais.',
          breadcrumb: 'Procedimentos Faciais',
        }
      : initialFocus === 'corporais'
        ? {
            eyebrow: 'Procedimentos corporais',
            h1: 'Procedimentos corporais em Duque de Caxias',
            lead: 'Tratamentos corporais, harmonização íntima feminina e depilação a laser masculina e feminina definidos a partir da queixa e das condições individuais.',
            title: 'Procedimentos Corporais em Duque de Caxias',
            description:
              'Tratamentos corporais, harmonização íntima feminina e depilação a laser masculina e feminina em Santa Cruz da Serra, Duque de Caxias.',
            breadcrumb: 'Procedimentos Corporais',
          }
        : {
            eyebrow: 'Portfólio de tratamentos',
            h1: 'Procedimentos estéticos em Duque de Caxias',
            lead: 'Cada procedimento é apresentado com possibilidades, cuidados e necessidade de avaliação presencial em Santa Cruz da Serra.',
            title: 'Procedimentos Estéticos em Duque de Caxias',
            description:
              'Conheça os procedimentos faciais, corporais e depilação a laser da Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias.',
            breadcrumb: '',
          };

  useEffect(() => {
    const targetId = initialFocus || (hash ? hash.replace('#', '') : '');
    if (targetId === 'faciais' || targetId === 'corporais') {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [initialFocus, hash]);

  return (
    <>
      <PageHead
        title={pageCopy.title}
        description={pageCopy.description}
        schemas={getRouteSchemas(routeKey)}
      />

      {/* Introdução */}
      <section className="surface-hero-editorial pt-10 pb-12 lg:pt-14 lg:pb-16 border-b border-[#D6A27E]/45">
        <div className="editorial-container">
          <Breadcrumbs
            items={
              pageCopy.breadcrumb
                ? [
                    { label: 'Início', to: '/' },
                    { label: 'Procedimentos', to: '/procedimentos/' },
                    { label: pageCopy.breadcrumb },
                  ]
                : [{ label: 'Início', to: '/' }, { label: 'Procedimentos' }]
            }
          />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mt-4">
            <div className="max-w-[680px]">
              <p className="eyebrow text-[#5C341F]">{pageCopy.eyebrow}</p>
              <h1 className="mt-3 h1-editorial text-[#42261B]">{pageCopy.h1}</h1>
              <p className="mt-5 font-sans text-[17px] leading-[1.65] text-[#5C341F] max-w-[56ch]">
                {pageCopy.lead}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <ActionButton variant="secondary-light" to="/procedimentos/#faciais">
                Faciais ({String(FACIAL_PROCEDURES.length).padStart(2, '0')})
              </ActionButton>
              <ActionButton variant="secondary-light" to="/procedimentos/#corporais">
                Corporais ({String(BODY_PROCEDURES.length).padStart(2, '0')})
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      {/* Procedimentos — faciais e corporais na mesma seção, sem linha de separação */}
      <section className="surface-cream-deep-ambient section-py">
        <div className="editorial-container">
          <div id="faciais" className="scroll-mt-24">
            <ScrollReveal>
              <div className="max-w-[640px] mb-10">
                <p className="eyebrow text-[#5C341F]">Categoria 01</p>
                <h2 className="mt-2 font-serif font-medium text-[36px] lg:text-[44px] leading-[1.08] text-[#42261B]">
                  Procedimentos Faciais
                </h2>
                <p className="mt-3 font-sans text-[16px] leading-[1.7] text-[#5C341F]">
                  Os procedimentos faciais consideram proporções, movimentos, qualidade da pele,
                  histórico e expectativas individuais.
                </p>
              </div>
            </ScrollReveal>

            <ProcedureCollage
              procedures={FACIAL_PROCEDURES}
              columnsClassName="columns-1 sm:columns-2 xl:columns-3"
            />
          </div>

          <div id="corporais" className="mt-16 lg:mt-24 scroll-mt-24">
            <ScrollReveal>
              <div className="max-w-[640px] mb-10">
                <p className="eyebrow text-[#5C341F]">Categoria 02</p>
                <h2 className="mt-2 font-serif font-medium text-[36px] lg:text-[44px] leading-[1.08] text-[#42261B]">
                  Procedimentos Corporais
                </h2>
                <p className="mt-3 font-sans text-[16px] leading-[1.7] text-[#5C341F]">
                  A estética corporal começa pela compreensão da queixa. A avaliação define quais
                  opções podem ser consideradas para cada pessoa.
                </p>
              </div>
            </ScrollReveal>

            <ProcedureCollage
              procedures={BODY_PROCEDURES}
              columnsClassName="columns-1 sm:columns-2 xl:columns-3"
            />

            <ScrollReveal>
              <div className="mt-12 p-8 lg:p-10 rounded-[16px] card-editorial-surface flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-[620px]">
                  <p className="eyebrow text-[#5C341F]">Avaliação individual</p>
                  <h3 className="mt-2 h3-editorial text-[#42261B]">
                    Não sabe qual procedimento é indicado?
                  </h3>
                  <p className="mt-3 font-sans text-[15px] leading-[1.65] text-[#5C341F]">
                    Durante a consulta, a Dra. Marcela escuta suas queixas e explica quais caminhos
                    fazem sentido para o seu caso, sem indicações padronizadas.
                  </p>
                </div>
                <ActionButton
                  variant="primary-light"
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.plan)}
                  external
                  showArrow
                  fullWidthMobile
                >
                  Agendar avaliação personalizada
                </ActionButton>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="surface-cream-deep-ambient text-[#42261B] border-t border-[#D6A27E]/45 section-py">
        <div className="editorial-container">
          <ScrollReveal className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[540px]">
              <h2 className="h2-editorial text-[#42261B]">
                Pronta para conversar sobre o seu plano?
              </h2>
              <p className="mt-3 font-sans text-[16px] leading-[1.7] text-[#5C341F]">
                Envie uma mensagem pelo WhatsApp e informe qual procedimento deseja avaliar.
              </p>
            </div>
            <ActionButton
              variant="primary-light"
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              external
              showArrow
              fullWidthMobile
            >
              Escolher um procedimento para avaliar
            </ActionButton>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
