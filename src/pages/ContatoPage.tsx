import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ClinicMap } from '../components/ClinicMap';
import { ContactForm } from '../components/ContactForm';
import { PageHead } from '../components/PageHead';
import { getRouteSchemas } from '../seo/schema';
import { ScrollReveal } from '../components/ScrollReveal';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteConfig';

export function ContatoPage() {
  return (
    <>
      <PageHead
        schemas={getRouteSchemas('contato')}
        title="Contato e Localização | Dra. Marcela Fontes"
        description="Entre em contato com a Dra. Marcela Fontes e agende sua avaliação em Santa Cruz da Serra, Duque de Caxias. WhatsApp (21) 97506-3169."
      />

      <section className="surface-hero-editorial section-py">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Contato' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mt-4">
            <div className="lg:col-span-5">
              <p className="eyebrow text-[#5C341F]">Atendimento</p>
              <h1 className="mt-3 h1-editorial text-[#42261B]">Agende sua avaliação</h1>
              <p className="mt-4 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[44ch]">
                Conte qual procedimento deseja conhecer ou envie uma mensagem diretamente pelo
                WhatsApp.
              </p>

              <div className="mt-8 border-t border-[#D6A27E]/50">
                <div className="py-4 border-b border-[#D6A27E]/50 flex items-start gap-3">
                  <MessageCircle
                    className="w-4 h-4 text-[#C47849] mt-1 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="eyebrow text-[#5C341F]">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-sans font-medium text-[15px] text-[#42261B] hover:text-[#5C341F] underline-offset-4 hover:underline"
                    >
                      {SITE_CONFIG.whatsappDisplay}
                    </a>
                  </div>
                </div>

                <div className="py-4 border-b border-[#D6A27E]/50 flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#C47849] mt-1 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="eyebrow text-[#5C341F]">Endereço</p>
                    <p className="mt-1 font-sans text-[15px] leading-[1.6] text-[#42261B]">
                      {SITE_CONFIG.address.streetFull}
                      <br />
                      {SITE_CONFIG.address.neighborhood}, {SITE_CONFIG.address.city}/
                      {SITE_CONFIG.address.state} · CEP {SITE_CONFIG.address.cep}
                    </p>
                    <a
                      href={SITE_CONFIG.address.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-2 inline-flex items-center gap-1 font-sans font-medium text-[13px] text-[#5C341F] hover:text-[#42261B] underline-offset-4 hover:underline transition-colors duration-150"
                    >
                      <span>Abrir no Google Maps</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-[#C47849] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                <div className="py-4 border-b border-[#D6A27E]/50">
                  <p className="eyebrow text-[#5C341F]">Horários</p>
                  <p className="mt-1 font-sans text-[15px] text-[#42261B]">
                    {SITE_CONFIG.pendingValidation.hours.verified
                      ? SITE_CONFIG.pendingValidation.hours.confirmedValue
                      : SITE_CONFIG.pendingValidation.hours.publicFallback}
                  </p>
                </div>

                <div className="py-4 border-b border-[#D6A27E]/50">
                  <p className="eyebrow text-[#5C341F]">Instagram</p>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-1 inline-flex items-center gap-1 font-sans font-medium text-[15px] text-[#42261B] hover:text-[#5C341F] underline-offset-4 hover:underline transition-colors duration-150"
                  >
                    <span>{SITE_CONFIG.instagramHandle}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#C47849] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              <ScrollReveal className="mt-8">
                <ClinicMap heightClass="h-[260px]" />
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal>
                <ContactForm />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
