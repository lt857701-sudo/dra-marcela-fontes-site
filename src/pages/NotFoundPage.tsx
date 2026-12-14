import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ActionButton } from '../components/Buttons';
import { PageHead } from '../components/PageHead';
import { PROCEDURES, getProcedurePath } from '../data/procedures';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteConfig';

const FEATURED_SHORTCUTS = PROCEDURES.slice(0, 6);

export function NotFoundPage() {
  return (
    <>
      <PageHead
        title="Página não encontrada (404) | Dra. Marcela Fontes"
        description="O endereço acessado não foi encontrado. Volte para a página inicial, explore os procedimentos ou fale pelo WhatsApp da Dra. Marcela Fontes."
        robots="noindex, follow"
        canonicalPath="/404/"
      />

      <section className="surface-champagne-ambient section-py border-b border-[#D6A27E]/45">
        <div className="editorial-container">
          <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Página não encontrada' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mt-4">
            <div className="lg:col-span-7">
              <p className="eyebrow text-[#5C341F]">Erro 404 · Endereço indisponível</p>
              <p
                className="mt-3 font-serif font-medium text-[64px] lg:text-[88px] leading-[0.95] tracking-[-0.03em] text-[#D6A27E] tabular-nums select-none"
                aria-hidden="true"
              >
                404
              </p>
              <h1 className="mt-3 h1-editorial text-[#42261B] max-w-[16ch]">
                Esta página não foi encontrada
              </h1>
              <p className="mt-5 font-sans text-[16px] leading-[1.7] text-[#5C341F] max-w-[52ch]">
                O link pode ter sido digitado incorretamente ou o conteúdo foi movido para uma nova
                rota. Escolha abaixo para onde deseja seguir ou fale diretamente com a equipe da{' '}
                {SITE_CONFIG.brandName}.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <ActionButton variant="primary-light" to="/" showArrow fullWidthMobile>
                  Ir para a página inicial
                </ActionButton>
                <ActionButton
                  variant="secondary-light"
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  external
                  fullWidthMobile
                >
                  Falar pelo WhatsApp
                </ActionButton>
              </div>

              <p className="mt-6 flex items-center gap-2 font-sans text-[12px] leading-[1.55] text-[#5C341F]">
                <MapPin className="w-3.5 h-3.5 text-[#C47849] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  {SITE_CONFIG.address.streetFull} · {SITE_CONFIG.address.neighborhood},{' '}
                  {SITE_CONFIG.address.city}/{SITE_CONFIG.address.state}
                </span>
              </p>
            </div>

            <div className="lg:col-span-5">
              <aside
                aria-label="Atalhos principais do site"
                className="bg-[#EAD0B6] border border-[#D6A27E]/60 rounded-[14px] p-6 lg:p-8"
              >
                <p className="eyebrow text-[#5C341F]">Acesso rápido</p>
                <h2 className="mt-2 h3-editorial text-[#42261B]">Procedimentos e páginas</h2>

                <ul className="mt-5 border-t border-[#D6A27E]/50">
                  {FEATURED_SHORTCUTS.map((proc) => (
                    <li key={proc.slug}>
                      <Link
                        to={getProcedurePath(proc.slug)}
                        className="group flex items-center justify-between gap-4 py-3.5 border-b border-[#D6A27E]/45 font-sans text-[14px] font-medium text-[#42261B] hover:text-[#5C341F] transition-colors"
                      >
                        <span>{proc.shortName}</span>
                        <ArrowRight
                          className="w-4 h-4 text-[#C47849] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to="/procedimentos/"
                      className="group flex items-center justify-between gap-4 py-3.5 border-b border-[#D6A27E]/45 font-sans text-[14px] font-semibold text-[#5C341F] underline decoration-[#C47849]/60 underline-offset-4 hover:text-[#42261B] hover:decoration-[#C47849] transition-colors"
                    >
                      <span>Ver todos os procedimentos</span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contato/"
                      className="group flex items-center justify-between gap-4 pt-3.5 font-sans text-[14px] font-medium text-[#42261B] hover:text-[#5C341F] transition-colors"
                    >
                      <span>Contato e localização</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#C47849] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
