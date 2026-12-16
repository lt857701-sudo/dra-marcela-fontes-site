import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCEDURES } from '../data/procedures';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  CONTACT_MESSAGE_MAX_LENGTH,
  CONTACT_NAME_MAX_LENGTH,
  useWhatsAppContactForm,
} from '../hooks/useWhatsAppContactForm';
import { FlowButton } from './ui/flow-button';

export function ContactForm() {
  const {
    name,
    phone,
    procedure,
    message,
    errors,
    readyUrl,
    externalLinkRef,
    updateName,
    updatePhone,
    updateProcedure,
    updateMessage,
    handleSubmit,
  } = useWhatsAppContactForm();

  return (
    <div className="bg-[#F3E1CE] border border-[#D6A27E]/60 rounded-[14px] p-6 sm:p-8 lg:p-10">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-sans font-medium text-[13px] text-[#42261B] mb-2"
          >
            Nome *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={CONTACT_NAME_MAX_LENGTH}
            value={name}
            onChange={(e) => updateName(e.target.value)}
            placeholder="Seu nome completo"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="w-full min-h-[50px] px-4 rounded-[8px] bg-[#FAF4EC] border border-[#D6A27E] text-[#42261B] placeholder:text-[#5C341F]/55 font-sans text-[15px] transition-colors duration-150 focus:border-[#C47849] focus:outline-none"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#42261B]"
            >
              <AlertCircle className="w-3.5 h-3.5 text-[#C47849] shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block font-sans font-medium text-[13px] text-[#42261B] mb-2"
          >
            WhatsApp *
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => updatePhone(e.target.value)}
            placeholder="(21) 99999-9999"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className="w-full min-h-[50px] px-4 rounded-[8px] bg-[#FAF4EC] border border-[#D6A27E] text-[#42261B] placeholder:text-[#5C341F]/55 font-sans text-[15px] transition-colors duration-150 focus:border-[#C47849] focus:outline-none"
          />
          {errors.phone && (
            <p
              id="contact-phone-error"
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#42261B]"
            >
              <AlertCircle className="w-3.5 h-3.5 text-[#C47849] shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-procedure"
            className="block font-sans font-medium text-[13px] text-[#42261B] mb-2"
          >
            Procedimento de interesse *
          </label>
          <select
            id="contact-procedure"
            name="procedure"
            value={procedure}
            onChange={(e) => updateProcedure(e.target.value)}
            aria-invalid={Boolean(errors.procedure)}
            aria-describedby={errors.procedure ? 'contact-procedure-error' : undefined}
            className="w-full min-h-[50px] px-4 rounded-[8px] bg-[#FAF4EC] border border-[#D6A27E] text-[#42261B] font-sans text-[15px] transition-colors duration-150 focus:border-[#C47849] focus:outline-none"
          >
            <option value="">Selecione um procedimento</option>
            {PROCEDURES.map((proc) => (
              <option key={proc.slug} value={proc.shortName}>
                {proc.shortName}
              </option>
            ))}
            <option value="Avaliação personalizada (não tenho certeza)">
              Ainda não sei — quero avaliação personalizada
            </option>
          </select>
          {errors.procedure && (
            <p
              id="contact-procedure-error"
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#42261B]"
            >
              <AlertCircle className="w-3.5 h-3.5 text-[#C47849] shrink-0" aria-hidden="true" />
              <span>{errors.procedure}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-sans font-medium text-[13px] text-[#42261B] mb-2"
          >
            Mensagem *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            maxLength={CONTACT_MESSAGE_MAX_LENGTH}
            value={message}
            onChange={(e) => updateMessage(e.target.value)}
            placeholder="Conte o que você gostaria de avaliar ou sua dúvida principal."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'contact-message-error' : undefined}
            className="w-full min-h-[120px] p-4 rounded-[8px] bg-[#FAF4EC] border border-[#D6A27E] text-[#42261B] placeholder:text-[#5C341F]/55 font-sans text-[15px] leading-[1.6] transition-colors duration-150 focus:border-[#C47849] focus:outline-none resize-y"
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#42261B]"
            >
              <AlertCircle className="w-3.5 h-3.5 text-[#C47849] shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <div className="pt-1 flex flex-col gap-3">
          <FlowButton type="submit" fullWidthMobile>
            Enviar pelo WhatsApp
          </FlowButton>

          <p className="font-sans text-[12px] leading-[1.55] text-[#5C341F]">
            Sem envio para servidor externo: ao clicar, sua mensagem pronta abre diretamente no
            WhatsApp oficial ({SITE_CONFIG.whatsappDisplay}).
          </p>
        </div>

        {readyUrl && (
          <div
            role="status"
            className="mt-1 p-4 rounded-[8px] bg-[#FAF4EC] border border-[#D6A27E] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5 text-[13px] text-[#42261B]">
              <CheckCircle2
                className="w-4 h-4 text-[#C47849] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                Mensagem preparada com seus dados. Caso não tenha aberto automaticamente, clique ao
                lado.
              </span>
            </div>
            <a
              href={readyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-[#42261B] px-4 py-2 text-[13px] font-semibold text-[#42261B] hover:bg-[#42261B] hover:text-[#FAF4EC] transition-colors whitespace-nowrap"
            >
              <span>Abrir WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        )}

        {/* Hidden anchor for non-window.open programmatic handoff */}
        <a
          ref={externalLinkRef}
          href={readyUrl || '#'}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="hidden"
        />
      </form>
    </div>
  );
}
