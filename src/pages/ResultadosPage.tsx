import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ActionButton } from '../components/Buttons';
import { PageHead } from '../components/PageHead';
import { getRouteSchemas } from '../seo/schema';
import { ScrollReveal } from '../components/ScrollReveal';
import { Skiper49 } from '../components/ui/skiper49';
import { PROCEDURES, getProcedurePath } from '../data/procedures';
import { WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteConfig';

const RESULT_CATEGORIES = [
  { label: 'Botox', slug: 'botox' },
  { label: 'Full Face', slug: 'full-face' },
  { label: 'Bioestimuladores', slug: 'bioestimuladores-de-colageno' },
  { label: 'Rinomodelação', slug: 'rinomodelacao' },
  { label: 'Corporais', slug: 'tratamentos-corporais' },
  { label: 'Depilação a laser', slug: 'depilacao-a-laser' },
];

export function ResultadosPage() {
  return (
    <>
      <PageHead
        schemas={getRouteSchemas('resultados')}
        title="Resultados dos Procedimentos | Dra. Marcela Fontes"
        description="Resultados individuais e autorizados dos procedimentos realizados pela Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias."
      />

      <section className="surface-hero-editorial section-py">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Resultados' }]} />

          <div className="max-w-[680px]">
            <p className="eyebrow text-[#5C341F]">Acompanhamento clínico</p>
            <h1 className="mt-3 h1-editorial text-[#42261B]">Resultados dos procedimentos</h1>
            <p className="mt-5 font-sans text-[16px] leading-[1.7] text-[#5C341F]">
              Os resultados apresentados nesta página são individuais e organizados por
              procedimento. Cada resultado varia de acordo com organismo, técnica, produto,
              cuidados e acompanhamento.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#D6A27E]/45">
            <p className="eyebrow text-[#5C341F] mb-3">Procedimentos relacionados</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-[14px] text-[#5C341F]">
              {RESULT_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={getProcedurePath(cat.slug)}
                  className="hover:text-[#42261B] underline-offset-4 hover:underline transition-colors"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <Skiper49 headingLevel={2} />

            <ScrollReveal>
              <div className="mt-10 p-6 rounded-[12px] bg-[#F3E1CE] border border-[#D6A27E]/50">
                <p className="font-sans text-[13px] leading-[1.65] text-[#42261B]">
                  <strong>Aviso sobre resultados individuais:</strong> Resultado individual. As
                  imagens são publicadas somente com autorização expressa das pacientes, mantendo
                  enquadramento e iluminação comparáveis, sem filtros que alterem pele, volume ou
                  textura. Os resultados variam de pessoa para pessoa.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="surface-cream-deep-ambient text-[#42261B] border-t border-[#D6A27E]/45 section-py">
        <div className="editorial-container">
          <ScrollReveal className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-[540px]">
              <h2 className="h2-editorial text-[#42261B]">
                Entenda o que faz sentido para o seu caso
              </h2>
              <p className="mt-3 font-sans text-[16px] leading-[1.7] text-[#5C341F]">
                Durante a avaliação presencial, a Dra. Marcela analisa suas características e explica
                as expectativas realistas de cada protocolo.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <ActionButton
                variant="primary-light"
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                external
                showArrow
              >
                Agendar avaliação
              </ActionButton>
              <ActionButton variant="secondary-light" to="/procedimentos/">
                Ver {PROCEDURES.length} procedimentos
              </ActionButton>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
