import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteConfig';
import { useScrollElevated } from '../hooks/useScrollElevated';
import { BrandMark } from './BrandMark';
import { ActionButton } from './Buttons';

function isRouteActive(pathname: string, target: string): boolean {
  if (target === '/') {
    return pathname === '/' || pathname === '';
  }
  return pathname.startsWith(target.replace(/\/$/, ''));
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isElevated = useScrollElevated(12);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const drawer = drawerRef.current;
    if (!drawer) return;

    const background = Array.from(document.querySelectorAll<HTMLElement>('main, footer'));
    background.forEach((element) => element.setAttribute('inert', ''));

    const getFocusable = () =>
      Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

    getFocusable()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      background.forEach((element) => element.removeAttribute('inert'));
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 bg-[#F3E1CE] border-b transition-colors duration-200 ${
        isElevated ? 'border-[#D6A27E]/70' : 'border-[#D6A27E]/35'
      }`}
    >
      <div className="editorial-container h-[68px] lg:h-[88px] flex items-center justify-between gap-6">
        <Link
          to="/"
          aria-label={`${SITE_CONFIG.brandName} - Ir para a página inicial`}
          className="shrink-0 py-1.5"
        >
          <BrandMark variant="light" size="header" />
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7"
        >
          {SITE_CONFIG.navItems.map((item) => {
            const active = isRouteActive(pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`relative py-2.5 font-sans text-[13px] font-medium leading-[1.4] tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  active
                    ? 'text-[#42261B] font-semibold'
                    : 'text-[#5C341F] hover:text-[#42261B]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C47849]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <ActionButton
            variant="primary-light"
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            external
          >
            Agendar avaliação
          </ActionButton>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[8px] border border-[#D6A27E]/55 text-[#42261B] hover:bg-[#F3E1CE]/70 active:translate-y-px transition-colors duration-150 cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          ref={drawerRef}
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#F3E1CE] border-t border-[#D6A27E]/40 border-b border-[#D6A27E]/55"
        >
          <nav
            aria-label="Navegação mobile"
            className="editorial-container py-5 flex flex-col"
          >
            {SITE_CONFIG.navItems.map((item) => {
              const active = isRouteActive(pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between min-h-[48px] py-3 border-b border-[#D6A27E]/35 font-sans text-[15px] transition-colors duration-150 ${
                    active ? 'text-[#42261B] font-semibold' : 'text-[#5C341F]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="w-2 h-2 rounded-full bg-[#C47849]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}

            <div className="pt-5 pb-2">
              <ActionButton
                variant="primary-light"
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                external
                fullWidthMobile
                showArrow
              >
                Agendar avaliação
              </ActionButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
