import { Breadcrumbs } from '../components/Breadcrumbs';
import { ActionButton } from '../components/Buttons';
import { EditorialMediaFrame } from '../components/EditorialMediaFrame';
import { PageHead } from '../components/PageHead';
import { ScrollReveal } from '../components/ScrollReveal';
import { PROCEDURES, getProcedurePath } from '../data/procedures';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteConfig';
import { Link } from 'react-router-dom';
import { getRouteSchemas } from '../seo/schema';

const WORK_STEPS = [
  {
    number: '1',
    title: 'Escuta',
    description: 'Queixas e expectativas apresentadas sem pressa durante a consulta.',
  },
  {
    number: '2',
    title: 'Explicação',
    description: 'Possibilidades, limites e cuidados explicados com clareza antes de decidir.',
  },
  {
    number: '3',
    title: 'Indicação',
    description: 'O procedimento somente é realizado quando houver indicação e entendimento das etapas.',
  },
];

export function QuemSomosPage() {
  return (
    <>
      <PageHead
        title="Dra. Marcela Fontes | Biomédica Esteta em Duque de Caxias"
        description="Conheça a Dra. Marcela Fontes, biomédica esteta em Santa Cruz da Serra, Duque de Caxias. Veja sua abordagem e procedimentos."
        schemas={getRouteSchemas('quem-somos')}
      />

      {/* Apresentação */}
      <section className="surface-hero-editorial section-py">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Quem Somos' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mt-4">
            <div className="lg:col-span-5">
              <EditorialMediaFrame
                mediaKey="doctorAboutPage"
                priority
                className="w-full max-w-[320px] sm:max-w-[360px] mx-auto"
              />
            </div>

            <div className="lg:col-span-7 lg:pl-2">
              <p className="eyebrow text-[#5C341F]">Quem somos</p>
              <h1 className="mt-3 h1-editorial text-[#42261B]">
                Conheça a Dra. Marcela Fontes
              </h1>
              <div className="mt-5 space-y-4 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[58ch]">
                <p>
                  A Dra. Marcela Fontes é biomédica esteta e atende com procedimentos de estética
                  avançada em Santa Cruz da Serra, Duque de Caxias.
                </p>
                <p>
                  Sua proposta é oferecer uma avaliação cuidadosa antes da indicação. Cada pessoa
                  chega com uma história, uma queixa e uma expectativa diferente. Por isso, o plano
                  de tratamento é definido a partir da conversa e da análise profissional.
                </p>
              </div>

              {SITE_CONFIG.pendingValidation.crbm.verified && (
                <p className="mt-5 font-sans text-[13px] font-medium text-[#42261B]">
                  Registro profissional: {SITE_CONFIG.pendingValidation.crbm.candidateValue}
                </p>
              )}

              <div className="mt-8">
                <ActionButton
                  variant="primary-light"
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  external
                  showArrow
                  fullWidthMobile
                >
                  Agendar uma avaliação
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como a Dra. Marcela trabalha */}
      <section className="surface-cream-deep-ambient section-py border-y border-[#D6A27E]/45">
        <div className="editorial-container">
          <ScrollReveal>
            <div className="max-w-[820px]">
              <p className="eyebrow text-[#5C341F]">Método de atendimento</p>
              <h2 className="mt-3 h2-editorial text-[#42261B]">
                Como a Dra. Marcela trabalha
              </h2>
              <p className="mt-4 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[58ch]">
                A consulta começa pela escuta. Em seguida, a profissional explica o que pode ser
                tratado, quais são as limitações e quais cuidados devem ser considerados.
              </p>

              <ol className="mt-8 border-t border-[#D6A27E]/60">
                {WORK_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 py-6 border-b border-[#D6A27E]/60 items-baseline"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-4">
                      <span className="font-serif font-medium text-[28px] leading-none text-[#C47849] tabular-nums">
                        {step.number}
                      </span>
                      <span className="h3-editorial text-[#42261B]">{step.title}</span>
                    </div>
                    <p className="sm:col-span-8 font-sans text-[15px] leading-[1.65] text-[#5C341F]">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Formação e registro */}
      <section className="surface-offwhite-ambient section-py">
        <div className="editorial-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="eyebrow text-[#5C341F]">Qualificação profissional</p>
                <h2 className="mt-3 h2-editorial text-[#42261B]">Formação e registro</h2>
              </div>

              <div className="lg:col-span-8">
                {SITE_CONFIG.pendingValidation.academicCredentials.verified &&
                SITE_CONFIG.pendingValidation.academicCredentials.items.length > 0 ? (
                  <dl className="border-t border-[#D6A27E]/50">
                    {SITE_CONFIG.pendingValidation.academicCredentials.items.map((cred) => (
                      <div
                        key={cred.label}
                        className="py-5 border-b border-[#D6A27E]/50 flex flex-col sm:flex-row sm:justify-between gap-2"
                      >
                        <dt className="font-sans font-semibold text-[14px] text-[#42261B]">
                          {cred.label}
                        </dt>
                        <dd className="font-sans text-[15px] text-[#5C341F]">{cred.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <div className="border-t border-[#D6A27E]/50">
                    <div className="py-5 border-b border-[#D6A27E]/50">
                      <h3 className="item-title-editorial text-[#42261B]">Formação acadêmica</h3>
                      <p className="mt-1.5 font-sans text-[15px] leading-[1.65] text-[#5C341F]">
                        Atuação como Biomédica Esteta com atendimento presencial em Santa Cruz da
                        Serra. Os títulos detalhados de graduação e registro serão atualizados após
                        confirmação documental.
                      </p>
                    </div>
                    <div className="py-5 border-b border-[#D6A27E]/50">
                      <h3 className="item-title-editorial text-[#42261B]">
                        Especializações e cursos
                      </h3>
                      <p className="mt-1.5 font-sans text-[15px] leading-[1.65] text-[#5C341F]">
                        Capacitação contínua apresentada diretamente na consulta e em atualização
                        junto à profissional.
                      </p>
                    </div>
                    <div className="py-5 border-b border-[#D6A27E]/50">
                      <h3 className="item-title-editorial text-[#42261B]">
                        Habilitação por procedimento
                      </h3>
                      <p className="mt-1.5 font-sans text-[15px] leading-[1.65] text-[#5C341F]">
                        Cada técnica é indicada e conduzida dentro das diretrizes aplicáveis à
                        habilitação profissional.
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-12 pt-8 border-t border-[#D6A27E]/35">
                  <p className="eyebrow text-[#5C341F] mb-3">Procedimentos realizados</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-sans text-[#5C341F]">
                    {PROCEDURES.map((proc) => (
                      <Link
                        key={proc.slug}
                        to={getProcedurePath(proc.slug)}
                        className="hover:text-[#42261B] underline-offset-4 hover:underline transition-colors"
                      >
                        {proc.shortName}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Final */}
      <section className="surface-cream-deep-ambient section-py border-t border-[#D6A27E]/45">
        <div className="editorial-container flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="h2-editorial text-[#42261B]">
              Converse diretamente sobre o seu caso
            </h2>
            <p className="mt-2 font-sans text-[16px] text-[#5C341F]">
              Atendimento em {SITE_CONFIG.address.streetFull}, {SITE_CONFIG.address.neighborhood}.
            </p>
          </div>
          <ActionButton
            variant="primary-light"
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            external
            showArrow
          >
            Agendar uma avaliação
          </ActionButton>
        </div>
      </section>
    </>
  );
}
