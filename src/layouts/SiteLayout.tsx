import type { ReactNode } from 'react';
import { CookieConsent } from '../components/CookieConsent';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

export interface SiteLayoutProps {
  readonly children: ReactNode;
}

export function SiteLayout({ children }: Readonly<SiteLayoutProps>) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3E1CE] text-[#42261B]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#42261B] focus:text-[#FAF4EC] focus:text-[13px] focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>
      <Header />
      <main id="conteudo-principal" className="flex-1">
        {children}
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
}
