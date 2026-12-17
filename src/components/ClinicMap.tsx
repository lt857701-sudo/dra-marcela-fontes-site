import { ArrowUpRight, MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  COOKIE_CONSENT_CHANGED_EVENT,
  hasFunctionalConsent,
  saveCookieConsent,
} from '../lib/cookieConsent';

export interface ClinicMapProps {
  readonly heightClass?: string;
}

export function ClinicMap({ heightClass = 'h-[320px] lg:h-[380px]' }: Readonly<ClinicMapProps>) {
  // Inicia desligado no servidor/cliente para hidratação estável; o
  // localStorage é conferido depois de montar.
  const [mapAllowed, setMapAllowed] = useState<boolean>(false);

  useEffect(() => {
    setMapAllowed(hasFunctionalConsent());

    const handleConsentChange = () => setMapAllowed(hasFunctionalConsent());

    window.addEventListener(COOKIE_CONSENT_CHANGED_EVENT, handleConsentChange);
    return () => window.removeEventListener(COOKIE_CONSENT_CHANGED_EVENT, handleConsentChange);
  }, []);

  return (
    <div
      className={`relative w-full ${heightClass} rounded-[12px] overflow-hidden border border-[#D6A27E]/60 bg-[#F3E1CE]`}
    >
      {mapAllowed ? (
        <iframe
          title="Mapa de localização — Dra. Marcela Fontes em Santa Cruz da Serra, Duque de Caxias"
          src={SITE_CONFIG.address.googleMapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0"
          allowFullScreen
        />
      ) : (
        <div className="h-full w-full flex flex-col items-center justify-center gap-3 p-5 text-center">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#EAD0B6] border border-[#D6A27E]/60">
            <MapPin className="w-5 h-5 text-[#C47849]" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <p className="font-serif text-[18px] leading-tight text-[#42261B]">Mapa de localização</p>
          <p className="text-[12px] leading-[1.5] text-[#5C341F] max-w-[42ch]">
            O mapa é fornecido pelo Google, que pode definir cookies ao carregá-lo. Autorize para
            exibi-lo ou abra o endereço diretamente.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => saveCookieConsent(true)}
              className="inline-flex items-center justify-center min-h-[38px] px-4 rounded-full bg-[#42261B] text-[#FAF4EC] text-[12px] font-semibold hover:bg-[#5C341F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47849] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3E1CE] transition-colors duration-150"
            >
              Carregar mapa
            </button>
            <a
              href={SITE_CONFIG.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full border border-[#42261B]/30 text-[#42261B] text-[12px] font-semibold hover:border-[#42261B]/60 hover:bg-[#EAD0B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C47849] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3E1CE] transition-colors duration-150"
            >
              <span>Abrir no Google Maps</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 text-[#C47849] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      )}

      <noscript>
        <div className="p-6 flex items-center gap-3 text-[#42261B]">
          <MapPin className="w-5 h-5 text-[#C47849] shrink-0" aria-hidden="true" />
          <span>{SITE_CONFIG.address.fullFormatted}</span>
        </div>
      </noscript>
    </div>
  );
}
