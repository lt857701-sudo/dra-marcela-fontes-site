import { Breadcrumbs } from '../components/Breadcrumbs';
import { ActionButton } from '../components/Buttons';
import { GoogleRatingSummary, GoogleReviewCard } from '../components/GoogleReviews';
import { PageHead } from '../components/PageHead';
import { getRouteSchemas } from '../seo/schema';
import { ScrollReveal } from '../components/ScrollReveal';
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_SUMMARY } from '../data/reviews';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteConfig';

export function DepoimentosPage() {
  return (
    <>
      <PageHead
        schemas={getRouteSchemas('depoimentos')}
        title="Avaliações de Pacientes no Google | Dra. Marcela Fontes"
        description="Avaliações reais de pacientes da Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias: atendimento, ambiente e procedimentos."
      />

      <section className="surface-champagne-ambient section-py">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Depoimentos' }]} />

          <ScrollReveal>
            <div className="max-w-[720px]">
              <p className="eyebrow text-[#5C341F]">Experiências de pacientes</p>
              <h1 className="mt-3 h1-editorial text-[#42261B]">
                O que as pacientes contam sobre o atendimento
              </h1>
              <p className="mt-5 font-sans text-[16px] leading-[1.7] text-[#5C341F]">
                Reunimos avaliações publicadas na ficha da clínica no Google sobre o atendimento, o
                ambiente e os procedimentos realizados pela Dra. Marcela Fontes em Santa Cruz da
                Serra, Duque de Caxias.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal className="mt-10">
            <div className="rounded-[14px] border border-[#D6A27E]/55 bg-[#EAD0B6] p-6 lg:p-8">
              <GoogleRatingSummary
                rating={GOOGLE_REVIEWS_SUMMARY.rating}
                count={GOOGLE_REVIEWS_SUMMARY.count}
                profileUrl={GOOGLE_REVIEWS_SUMMARY.profileUrl}
                tone="light"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal className="mt-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {GOOGLE_REVIEWS.map((review) => (
                <div key={review.id} className="h-full">
                  <GoogleReviewCard review={review} surface="light" />
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="mt-9 border-t border-[#D6A27E]/50 pt-6">
            <p className="max-w-[84ch] font-sans text-[12px] leading-[1.65] text-[#5C341F]">
              Seleção de avaliações públicas reproduzidas da ficha da clínica no Google em{' '}
              {GOOGLE_REVIEWS_SUMMARY.collectedAt}. Ajustes leves de pontuação foram feitos na
              transcrição, sem alteração de sentido. A experiência e os resultados variam de pessoa
              para pessoa.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="surface-cream-deep-ambient text-[#42261B] border-t border-[#D6A27E]/45 section-py">
        <div className="editorial-container flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="h2-editorial text-[#42261B]">Agende sua avaliação presencial</h2>
            <p className="mt-2 font-sans text-[16px] text-[#5C341F]">
              Tire suas dúvidas diretamente pelo WhatsApp {SITE_CONFIG.whatsappDisplay}.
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
