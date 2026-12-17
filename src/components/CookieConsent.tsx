import { Cookie } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  COOKIE_CONSENT_CHANGED_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
  COOKIE_PREFERENCES_OPEN_EVENT,
  readCookieConsent,
  saveCookieConsent,
} from '../lib/cookieConsent';

const PRIMARY_BUTTON =
  'inline-flex flex-1 lg:flex-none items-center justify-center min-h-[44px] px-5 rounded-full bg-[#42261B] text-[#FAF4EC] text-[13px] font-semibold hover:bg-[#5C341F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42261B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3E1CE] transition-colors duration-150';

const SECONDARY_BUTTON =
  'inline-flex flex-1 lg:flex-none items-center justify-center min-h-[44px] px-5 rounded-full border border-[#42261B]/35 text-[#42261B] text-[13px] font-semibold hover:border-[#42261B]/70 hover:bg-[#EAD0B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42261B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3E1CE] transition-colors duration-150';

export function CookieConsent() {
  // Inicia fechado no servidor e no primeiro render do cliente para evitar
  // divergência de hidratação; o localStorage é conferido após montar.
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    setIsOpen(readCookieConsent() === null);

    const handleOpenPreferences = () => {
      setIsOpen(true);
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === COOKIE_CONSENT_STORAGE_KEY) {
        setIsOpen(readCookieConsent() === null);
      }
    };

    const handleConsentChange = () => setIsOpen(false);

    window.addEventListener(COOKIE_PREFERENCES_OPEN_EVENT, handleOpenPreferences);
    window.addEventListener(COOKIE_CONSENT_CHANGED_EVENT, handleConsentChange);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener(COOKIE_PREFERENCES_OPEN_EVENT, handleOpenPreferences);
      window.removeEventListener(COOKIE_CONSENT_CHANGED_EVENT, handleConsentChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-x-0 bottom-[calc(16px+env(safe-area-inset-bottom,0px))] lg:bottom-5 z-40 px-3 sm:px-5 pointer-events-none">
      <div
        role="region"
        aria-labelledby="cookie-consent-title"
        aria-describedby="cookie-consent-description"
        className="pointer-events-auto mx-auto w-full max-w-[1120px] rounded-[14px] border border-[#D6A27E] bg-[#F3E1CE] px-4 py-3.5 sm:px-5 shadow-[0_20px_60px_-24px_rgba(66,38,27,0.45)]"
      >
        <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:gap-8">
          <div className="flex min-w-0 flex-1 items-start gap-2.5 lg:items-center">
            <Cookie
              className="mt-0.5 h-4 w-4 shrink-0 text-[#5C341F] lg:mt-0"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2
                id="cookie-consent-title"
                className="text-[14px] font-medium leading-[1.3] text-[#42261B]"
              >
                Este site usa cookies?
              </h2>
              <p
                id="cookie-consent-description"
                className="mt-0.5 text-[12.5px] leading-[1.5] text-[#5C341F]"
              >
                Só o necessário para funcionar e, com sua autorização, o mapa do Google.{' '}
                <Link
                  to="/politica-de-privacidade/"
                  className="underline decoration-[#C47849]/60 underline-offset-2 hover:text-[#42261B] hover:decoration-[#C47849] transition-colors duration-150"
                >
                  Política de privacidade
                </Link>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => saveCookieConsent(false)}
              className={SECONDARY_BUTTON}
            >
              Apenas essenciais
            </button>
            <button
              type="button"
              onClick={() => saveCookieConsent(true)}
              className={PRIMARY_BUTTON}
            >
              Aceitar todos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
