import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROCEDURES, getProcedurePath } from '../data/procedures';
import {
  CONTENT_LAST_UPDATED_LABEL,
  SITE_CONFIG,
  WHATSAPP_MESSAGES,
  buildWhatsAppUrl,
} from '../data/siteConfig';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="surface-champagne-ambient text-[#42261B] border-t border-[#D6A27E]/55">
      <div className="editorial-container py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#D6A27E]/50">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block">
              <BrandMark variant="light" size="footer" />
            </Link>
            <p className="mt-5 text-[14px] leading-[1.65] text-[#5C341F] max-w-[38ch]">
              {SITE_CONFIG.address.streetFull}
              <br />
              {SITE_CONFIG.address.neighborhood}, {SITE_CONFIG.address.city}/
              {SITE_CONFIG.address.state} · CEP {SITE_CONFIG.address.cep}
            </p>
            <p className="mt-3 text-[13px] text-[#5C341F]">
              {SITE_CONFIG.pendingValidation.hours.verified
                ? SITE_CONFIG.pendingValidation.hours.confirmedValue
                : SITE_CONFIG.pendingValidation.hours.publicFallback}
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="eyebrow text-[#5C341F] mb-4">Procedimentos</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13px]">
              {PROCEDURES.map((proc) => (
                <li key={proc.slug}>
                  <Link
                    to={getProcedurePath(proc.slug)}
                    className="text-[#5C341F] hover:text-[#42261B] transition-colors duration-150 inline-block py-1"
                  >
                    {proc.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-[#5C341F] mb-4">Atendimento e canais</p>
            <ul className="flex flex-col gap-2 text-[14px]">
              <li>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#42261B] hover:text-[#C47849] transition-colors duration-150 py-1"
                >
                  <span>WhatsApp {SITE_CONFIG.whatsappDisplay}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#C47849] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#42261B] hover:text-[#C47849] transition-colors duration-150 py-1"
                >
                  <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#C47849] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#42261B] hover:text-[#C47849] transition-colors duration-150 py-1"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#C47849] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <Link
                  to="/contato/"
                  className="text-[#42261B] hover:text-[#C47849] transition-colors duration-150 inline-block py-1"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  to="/politica-de-privacidade/"
                  className="text-[#5C341F] hover:text-[#42261B] transition-colors duration-150 inline-block py-1"
                >
                  Política de privacidade
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 text-[12px] text-[#5C341F]">
          <p>Conteúdo atualizado em {CONTENT_LAST_UPDATED_LABEL}</p>
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} · {SITE_CONFIG.brandSubtitle}
          </p>
          <p className="text-[#5C341F]">
            {SITE_CONFIG.address.neighborhood} · {SITE_CONFIG.address.city}/
            {SITE_CONFIG.address.state}
          </p>
        </div>
      </div>
    </footer>
  );
}
