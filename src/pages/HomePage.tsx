import { ArrowUpRight, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { ActionButton } from '../components/Buttons';
import { ClinicMap } from '../components/ClinicMap';
import { EditorialMediaFrame } from '../components/EditorialMediaFrame';
import { FaqAccordion } from '../components/FaqAccordion';
import { PageHead } from '../components/PageHead';
import { ProcedureCollage } from '../components/ProcedureCollage';
import {
  GoogleRatingSummary,
  GoogleReviewCard,
  ReviewStars,
} from '../components/GoogleReviews';
import { ScrollReveal } from '../components/ScrollReveal';
import { Skiper49 } from '../components/ui/skiper49';
import { HOME_CONTENT } from '../data/homeContent';
import { BODY_PROCEDURES, FACIAL_PROCEDURES } from '../data/procedures';
import { MEDIA_REGISTRY } from '../data/media';
import { GOOGLE_REVIEWS, GOOGLE_REVIEWS_SUMMARY } from '../data/reviews';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteConfig';
import { useHeroIntro } from '../hooks/useHeroIntro';
import { getRouteSchemas } from '../seo/schema';

const FEATURED_REVIEWS = GOOGLE_REVIEWS.slice(0, 3);

export function HomePage() {
  const heroRef = useHeroIntro<HTMLElement>();

  return (
    <>
      <PageHead
        title={HOME_CONTENT.seo.title}
        description={HOME_CONTENT.seo.description}
        schemas={getRouteSchemas('/')}
      />

      {/* SEÇÃO 01 — HERO (fundo claro editorial com profundidade suave em Champagne) */}
      <section
        ref={heroRef}
        className="surface-home-hero text-[#42261B] overflow-hidden"
      >
        <div className="editorial-container pt-10 lg:pt-14 pb-10 lg:pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 lg:min-h-[600px] items-center">
            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 self-end">
              <p className="eyebrow text-[#5C341F] mb-4">{HOME_CONTENT.hero.eyebrow}</p>
              <h1 data-hero="title" className="h1-editorial text-[#42261B] max-w-[17ch]">
                <span className="hidden lg:inline">{HOME_CONTENT.hero.h1Desktop}</span>
                <span className="lg:hidden">{HOME_CONTENT.hero.h1Mobile}</span>
              </h1>
              <p
                data-hero="text"
                className="mt-5 font-sans text-[17px] lg:text-[18px] leading-[1.65] text-[#5C341F] max-w-[50ch]"
              >
                <span className="hidden lg:inline">{HOME_CONTENT.hero.textDesktop}</span>
                <span className="lg:hidden">{HOME_CONTENT.hero.textMobile}</span>
              </p>
            </div>

            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2 self-start lg:pb-14">
              <div
                data-hero="cta"
                className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5"
              >
                <ActionButton
                  variant="primary-light"
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  external
                  showArrow
                  fullWidthMobile
                >
                  {HOME_CONTENT.hero.ctaPrimary}
                </ActionButton>
                <ActionButton
                  variant="secondary-light"
                  to="/procedimentos/"
                  fullWidthMobile
                >
                  {HOME_CONTENT.hero.ctaSecondary}
                </ActionButton>
              </div>
              <div data-hero="proof" className="mt-5">
                <a
                  href={GOOGLE_REVIEWS_SUMMARY.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex flex-wrap items-center gap-2 text-[13px] leading-[1.4] text-[#5C341F]"
                >
                  <ReviewStars
                    rating={Number(GOOGLE_REVIEWS_SUMMARY.rating)}
                    label={`Nota ${GOOGLE_REVIEWS_SUMMARY.rating} de 5 no Google`}
                    className="text-[#C47849]"
                  />
                  <span className="font-medium tabular-nums text-[#42261B]">
                    {GOOGLE_REVIEWS_SUMMARY.rating}
                  </span>
                  <span>· {GOOGLE_REVIEWS_SUMMARY.count} avaliações no Google</span>
                  <ArrowUpRight
                    className="hidden h-3.5 w-3.5 shrink-0 text-[#C47849] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </div>

              <p data-hero="meta" className="mt-5 flex items-center gap-2 font-sans text-[12px] leading-[1.55] text-[#5C341F]">
                <MapPin
                  className="w-3.5 h-3.5 text-[#C47849] shrink-0"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{HOME_CONTENT.hero.locationLine}</span>
              </p>
            </div>

            <div
              className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:row-span-2 flex justify-center lg:justify-end self-end lg:pb-8"
            >
              <img
                data-hero="media"
                src={MEDIA_REGISTRY.doctorHero.src || '/images/doctor/hero-dra-marcela-v2.webp'}
                srcSet="/images/doctor/hero-dra-marcela-430-v2.webp 430w, /images/doctor/hero-dra-marcela-640-v2.webp 640w, /images/doctor/hero-dra-marcela-v2.webp 860w"
                sizes="(max-width: 639px) 320px, (max-width: 1023px) 360px, 430px"
                alt={MEDIA_REGISTRY.doctorHero.alt}
                width={860}
                height={1290}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[430px] h-auto object-contain select-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 02 — PROCEDIMENTOS NA HOME */}
      <section className="surface-offwhite-ambient pt-10 lg:pt-16 pb-14 lg:pb-24">
        <div className="editorial-container">
          <div
            role="group"
            aria-label="Informações de atendimento"
            className="mb-12 flex flex-col gap-5 border-y border-[#D6A27E]/50 py-5 sm:flex-row sm:items-center sm:justify-between lg:mb-16"
          >
            <dl className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#5C341F]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[12px] leading-[1.3] text-[#5C341F]">Endereço</dt>
                  <dd className="mt-0.5 text-[13.5px] font-medium leading-[1.4] text-[#42261B]">
                    {SITE_CONFIG.address.streetShort} · {SITE_CONFIG.address.neighborhood}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#5C341F]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[12px] leading-[1.3] text-[#5C341F]">Horários</dt>
                  <dd className="mt-0.5 text-[13.5px] font-medium leading-[1.4] text-[#42261B]">
                    {SITE_CONFIG.pendingValidation.hours.verified
                      ? SITE_CONFIG.pendingValidation.hours.confirmedValue
                      : SITE_CONFIG.pendingValidation.hours.publicFallback}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#5C341F]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[12px] leading-[1.3] text-[#5C341F]">
                    {SITE_CONFIG.pendingValidation.crbm.verified ? 'Registro' : 'Atendimento'}
                  </dt>
                  <dd className="mt-0.5 text-[13.5px] font-medium leading-[1.4] text-[#42261B]">
                    {SITE_CONFIG.pendingValidation.crbm.verified
                      ? SITE_CONFIG.pendingValidation.crbm.candidateValue
                      : SITE_CONFIG.pendingValidation.crbm.publicFallback}
                  </dd>
                </div>
              </div>
            </dl>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 py-0.5 text-[13px] font-medium text-[#42261B] underline decoration-[#C47849]/60 underline-offset-4 transition-colors duration-150 hover:decoration-[#C47849]"
            >
              {SITE_CONFIG.whatsappDisplay}
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </div>

          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="eyebrow text-[#5C341F]">{HOME_CONTENT.proceduresSection.eyebrow}</p>
                <h2 className="mt-3 h2-editorial text-[#42261B]">
                  {HOME_CONTENT.proceduresSection.facialTitle}
                </h2>
                <p className="mt-3 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[46ch]">
                  {HOME_CONTENT.proceduresSection.facialIntro}
                </p>
              </div>
              <ActionButton variant="secondary-light" to="/procedimentos/#faciais" showArrow>
                Ver faciais
              </ActionButton>
            </div>
          </ScrollReveal>

          <ProcedureCollage
            procedures={FACIAL_PROCEDURES}
            columnsClassName="columns-1 sm:columns-2 xl:columns-3"
          />

          <div className="mt-16 lg:mt-24">
            <ScrollReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                  <h2 className="h2-editorial text-[#42261B]">
                    {HOME_CONTENT.proceduresSection.bodyTitle}
                  </h2>
                  <p className="mt-3 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[46ch]">
                    {HOME_CONTENT.proceduresSection.bodyIntro}
                  </p>
                </div>
                <ActionButton variant="secondary-light" to="/procedimentos/#corporais" showArrow>
                  Ver corporais
                </ActionButton>
              </div>
            </ScrollReveal>

            <ProcedureCollage
              procedures={BODY_PROCEDURES}
              columnsClassName="columns-1 sm:columns-2 xl:columns-3"
            />
          </div>
        </div>
      </section>

      {/* SEÇÃO 04 — PLANO PERSONALIZADO / ETAPAS */}
      <section className="surface-cream-deep-ambient section-py border-y border-[#D6A27E]/45">
        <div className="editorial-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="eyebrow text-[#5C341F]">{HOME_CONTENT.planSection.eyebrow}</p>
                <h2 className="mt-3 h2-editorial text-[#42261B] max-w-[16ch]">
                  {HOME_CONTENT.planSection.h2}
                </h2>
                <p className="mt-4 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[44ch]">
                  {HOME_CONTENT.planSection.paragraph}
                </p>
                <div className="mt-7">
                  <ActionButton
                    variant="primary-light"
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.plan)}
                    external
                    showArrow
                    fullWidthMobile
                  >
                    {HOME_CONTENT.planSection.cta}
                  </ActionButton>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ol className="bg-[#FAF4EC]/75 border border-[#D6A27E]/55 rounded-[14px] px-6 sm:px-8 py-2">
                  {HOME_CONTENT.planSection.steps.map((step) => (
                    <li
                      key={step.number}
                      className="flex items-baseline gap-5 py-4 lg:py-5 border-b border-[#D6A27E]/45 last:border-b-0"
                    >
                      <span className="font-serif font-medium text-[28px] leading-none text-[#C47849] tabular-nums w-7 shrink-0">
                        {step.number}
                      </span>
                      <span className="font-sans font-medium text-[16px] leading-[1.5] text-[#42261B]">
                        {step.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SEÇÃO 05 — CONHEÇA A DOUTORA */}
      <section className="surface-offwhite-ambient section-py-loose">
        <div className="editorial-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <EditorialMediaFrame
                  mediaKey="doctorAboutHome"
                  preferCard
                  className="w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[310px] mx-auto"
                />
              </div>

              <div className="lg:col-span-7 lg:pl-4">
                <p className="eyebrow text-[#5C341F]">{HOME_CONTENT.doctorSection.eyebrow}</p>
                <h2 className="mt-3 h2-editorial text-[#42261B] max-w-[18ch]">
                  {HOME_CONTENT.doctorSection.h2}
                </h2>
                <p className="mt-4 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[54ch]">
                  {HOME_CONTENT.doctorSection.paragraph}
                </p>
                <div className="mt-7">
                  <ActionButton variant="secondary-light" to="/quem-somos/" showArrow>
                    {HOME_CONTENT.doctorSection.cta}
                  </ActionButton>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SEÇÃO 06 — RESULTADOS (Carrossel Coverflow 3D com GSAP) */}
      <section className="surface-cream-deep-ambient section-py border-t border-[#D6A27E]/40 overflow-x-clip">
        <div className="editorial-container">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="eyebrow text-[#5C341F]">{HOME_CONTENT.resultsSection.eyebrow}</p>
                <h2 className="mt-3 h2-editorial text-[#42261B] max-w-[18ch]">
                  {HOME_CONTENT.resultsSection.h2}
                </h2>
              </div>
              <ActionButton variant="secondary-light" to="/resultados/" showArrow>
                {HOME_CONTENT.resultsSection.cta}
              </ActionButton>
            </div>
          </ScrollReveal>

          <Skiper49 />

          <p className="mt-6 font-sans text-[12px] leading-[1.55] text-[#5C341F]">
            {HOME_CONTENT.resultsSection.disclaimer}
          </p>
        </div>
      </section>

      {/* SEÇÃO 07 — AVALIAÇÕES NO GOOGLE */}
      <section className="surface-offwhite-ambient text-[#42261B] border-t border-[#D6A27E]/40 section-py">
        <div className="editorial-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="eyebrow text-[#5C341F]">{HOME_CONTENT.reviewsSection.eyebrow}</p>
                <h2 className="mt-3 h2-editorial text-[#42261B]">
                  {HOME_CONTENT.reviewsSection.h2}
                </h2>
              </div>

              <div className="lg:col-span-5 lg:justify-self-end">
                <GoogleRatingSummary
                  rating={GOOGLE_REVIEWS_SUMMARY.rating}
                  count={GOOGLE_REVIEWS_SUMMARY.count}
                  profileUrl={GOOGLE_REVIEWS_SUMMARY.profileUrl}
                  tone="light"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="mt-10">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {FEATURED_REVIEWS.map((review) => (
                <div key={review.id} className="h-full">
                  <GoogleReviewCard review={review} surface="cream" />
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal className="mt-8 text-center">
            <ActionButton variant="secondary-light" to="/depoimentos/" showArrow className="w-full sm:w-auto">
              {HOME_CONTENT.reviewsSection.cta}
            </ActionButton>
            <p className="mx-auto mt-3 max-w-[58ch] font-sans text-[13px] leading-[1.5] text-[#5C341F]">
              Avaliações públicas reproduzidas da ficha da clínica no Google. A experiência de cada
              paciente é individual.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SEÇÃO 08 — LOCALIZAÇÃO */}
      <section className="surface-cream-deep-ambient section-py-tight">
        <div className="editorial-container">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <ClinicMap />
              </div>

              <div className="lg:col-span-6 lg:pl-4">
                <p className="eyebrow text-[#5C341F]">Localização</p>
                <h2 className="mt-3 h2-editorial text-[#42261B]">
                  {HOME_CONTENT.locationSection.h2}
                </h2>
                <div className="mt-5 space-y-2 font-sans text-[16px] leading-[1.7] text-[#5C341F]">
                  <p className="text-[#42261B] font-medium">
                    {SITE_CONFIG.address.streetFull}
                  </p>
                  <p>
                    {SITE_CONFIG.address.neighborhood}, {SITE_CONFIG.address.city}/
                    {SITE_CONFIG.address.state} · CEP {SITE_CONFIG.address.cep}
                  </p>
                  <p>WhatsApp {SITE_CONFIG.whatsappDisplay}</p>
                  <p className="text-[14px]">
                    Horários:{' '}
                    {SITE_CONFIG.pendingValidation.hours.verified
                      ? SITE_CONFIG.pendingValidation.hours.confirmedValue
                      : SITE_CONFIG.pendingValidation.hours.publicFallback}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <ActionButton
                    variant="primary-light"
                    href={SITE_CONFIG.address.googleMapsUrl}
                    external
                    showArrow
                  >
                    {HOME_CONTENT.locationSection.cta}
                  </ActionButton>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-sans font-medium text-[14px] text-[#42261B] hover:text-[#5C341F] underline-offset-4 hover:underline transition-colors duration-150"
                  >
                    <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#C47849] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SEÇÃO 09 — PERGUNTAS FREQUENTES */}
      <section className="surface-offwhite-ambient section-py">
        <div className="editorial-container">
          <ScrollReveal>
            <div className="max-w-[900px]">
              <p className="eyebrow text-[#5C341F]">Dúvidas</p>
              <h2 className="mt-3 mb-8 h2-editorial text-[#42261B]">
                {HOME_CONTENT.faqSection.h2}
              </h2>
              <FaqAccordion items={HOME_CONTENT.faqSection.items} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SEÇÃO 10 — CTA FINAL */}
      <section className="surface-cream-deep-ambient text-[#42261B] border-t border-[#D6A27E]/45 section-py-tight">
        <div className="editorial-container">
          <ScrollReveal>
            <div className="max-w-[600px]">
              <h2 className="h2-editorial text-[#42261B]">{HOME_CONTENT.finalCta.h2}</h2>
              <p className="mt-4 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[48ch]">
                {HOME_CONTENT.finalCta.subtitle}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <ActionButton
                  variant="primary-light"
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  external
                  showArrow
                  fullWidthMobile
                >
                  {HOME_CONTENT.finalCta.ctaPrimary}
                </ActionButton>
                <ActionButton
                  variant="secondary-light"
                  to="/procedimentos/"
                  fullWidthMobile
                >
                  {HOME_CONTENT.finalCta.ctaSecondary}
                </ActionButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
