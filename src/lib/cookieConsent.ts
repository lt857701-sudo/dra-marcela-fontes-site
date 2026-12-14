export const COOKIE_CONSENT_STORAGE_KEY = 'dmf.cookieConsent.v1';
export const COOKIE_CONSENT_CHANGED_EVENT = 'dmf:cookie-consent-changed';
export const COOKIE_PREFERENCES_OPEN_EVENT = 'dmf:open-cookie-preferences';

export interface CookieConsentState {
  readonly version: 1;
  readonly functional: boolean;
  readonly analytics: false;
  readonly marketing: false;
  readonly savedAt: string;
}

export function readCookieConsent(): CookieConsentState | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<CookieConsentState> | null;
    if (!parsed || parsed.version !== 1) return null;

    return {
      version: 1,
      functional: parsed.functional === true,
      analytics: false,
      marketing: false,
      savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveCookieConsent(functional: boolean): CookieConsentState {
  const state: CookieConsentState = {
    version: 1,
    functional,
    analytics: false,
    marketing: false,
    savedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Navegador com armazenamento bloqueado: a escolha vale apenas para esta sessão.
  }

  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_CHANGED_EVENT, { detail: state }));
  return state;
}

export function hasFunctionalConsent(): boolean {
  return readCookieConsent()?.functional === true;
}

export function openCookiePreferences(): void {
  window.dispatchEvent(new Event(COOKIE_PREFERENCES_OPEN_EVENT));
}
