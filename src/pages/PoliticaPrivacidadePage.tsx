import { Breadcrumbs } from '../components/Breadcrumbs';
import { ActionButton } from '../components/Buttons';
import { PageHead } from '../components/PageHead';
import { getRouteSchemas } from '../seo/schema';
import { ScrollReveal } from '../components/ScrollReveal';
import { SITE_CONFIG, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/siteConfig';
import { openCookiePreferences } from '../lib/cookieConsent';

const COOKIE_CATEGORIES = [
  {
    category: 'Estritamente necessários',
    service: 'Este site',
    purpose: 'Funcionamento básico, segurança e preferências de navegação.',
    cookies: 'Não utilizamos cookies próprios de autenticação ou sessão.',
  },
  {
    category: 'Funcionais',
    service: 'Google Maps (mapa incorporado)',
    purpose: 'Exibir a localização do consultório na página de contato.',
    cookies: 'O Google pode definir cookies próprios ao carregar o mapa.',
  },
  {
    category: 'Recursos de terceiros',
    service: 'Google Fonts e Fontshare',
    purpose: 'Carregar as fontes tipográficas usadas no site.',
    cookies: 'Não é utilizado por este site para rastreamento ou publicidade.',
  },
  {
    category: 'Analíticos',
    service: 'Não utilizados',
    purpose: 'Não há ferramentas de análise de audiência ativas no momento.',
    cookies: '—',
  },
  {
    category: 'Marketing',
    service: 'Não utilizados',
    purpose: 'Não há pixels de anúncios ou rastreamento de campanhas.',
    cookies: '—',
  },
];

const SECTIONS = [
  { id: 'controladora', label: 'Quem trata seus dados' },
  { id: 'dados', label: 'Dados tratados' },
  { id: 'cookies', label: 'Cookies e terceiros' },
  { id: 'base-legal', label: 'Base legal' },
  { id: 'compartilhamento', label: 'Compartilhamento' },
  { id: 'direitos', label: 'Seus direitos' },
  { id: 'gerenciar', label: 'Gerenciar cookies' },
  { id: 'seguranca', label: 'Segurança e retenção' },
  { id: 'atualizacoes', label: 'Atualizações' },
  { id: 'contato', label: 'Contato' },
];

export function PoliticaPrivacidadePage() {
  const { privacyPolicy } = SITE_CONFIG.pendingValidation;

  return (
    <>
      <PageHead
        schemas={getRouteSchemas('politica-de-privacidade')}
        title="Política de Privacidade e Cookies | Dra. Marcela Fontes"
        description="Como a Dra. Marcela Fontes trata dados pessoais e utiliza cookies e recursos de terceiros neste site institucional."
      />

      <section className="surface-champagne-ambient section-py">
        <div className="editorial-container">
          <Breadcrumbs
            items={[{ label: 'Início', to: '/' }, { label: 'Privacidade e Cookies' }]}
          />

          <div className="max-w-[800px]">
            <ScrollReveal>
            <p className="eyebrow text-[#5C341F]">Documento institucional</p>
            <h1 className="mt-3 h1-editorial text-[#42261B]">
              Política de privacidade e cookies
            </h1>
            <p className="mt-4 font-sans text-[13px] leading-[1.6] text-[#5C341F]">
              Última atualização: {privacyPolicy.lastUpdated} · Versão {privacyPolicy.version}
            </p>
            <p className="mt-6 font-sans text-[16px] leading-[1.75] text-[#5C341F]">
              Este site tem caráter exclusivamente institucional e informativo sobre os
              atendimentos da {SITE_CONFIG.brandName} ({SITE_CONFIG.brandSubtitle}) em{' '}
              {SITE_CONFIG.address.neighborhood}, {SITE_CONFIG.address.city}/
              {SITE_CONFIG.address.state}. Esta página explica quais dados são tratados, como os
              cookies são utilizados e como você pode exercer seus direitos.
            </p>
          </ScrollReveal>

            <nav
              aria-label="Índice da política"
              className="mt-8 p-6 rounded-[12px] bg-[#EAD0B6] border border-[#D6A27E]/55"
            >
              <p className="eyebrow text-[#5C341F]">Nesta página</p>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-[14px]">
                {SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[#5C341F] underline decoration-[#C47849]/50 underline-offset-4 hover:text-[#42261B] hover:decoration-[#C47849] transition-colors duration-150"
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <ScrollReveal
              className="mt-10 space-y-10 font-sans text-[16px] leading-[1.75] text-[#5C341F]"
            >
              <section aria-labelledby="controladora">
                <h2
                  id="controladora"
                  className="h3-editorial text-[#42261B] scroll-mt-28"
                >
                  Quem trata seus dados
                </h2>
                <p className="mt-3">
                  A controladora dos dados pessoais tratados neste site é{' '}
                  {SITE_CONFIG.brandName}, inscrita na categoria de {SITE_CONFIG.profession}, com
                  atendimento em {SITE_CONFIG.address.fullFormatted}. O contato para assuntos de
                  privacidade é feito pelo WhatsApp oficial {SITE_CONFIG.whatsappDisplay}.
                </p>
              </section>

              <section aria-labelledby="dados">
                <h2 id="dados" className="h3-editorial text-[#42261B] scroll-mt-28">
                  Quais dados são tratados
                </h2>
                <p className="mt-3">
                  O site não possui cadastro, login, banco de dados próprio nem área restrita. Os
                  dados informados no formulário de contato (nome, telefone e mensagem) não são
                  enviados nem armazenados em servidor deste site: eles servem apenas para montar a
                  mensagem que você escolhe encaminhar diretamente pelo WhatsApp oficial.
                </p>
                <p className="mt-3">
                  Ao navegar, o provedor de hospedagem pode registrar dados técnicos de acesso, como
                  endereço IP, data e hora, navegador e páginas visitadas, para fins de segurança e
                  funcionamento do serviço. O site não utiliza esses registros para criar perfis de
                  comportamento.
                </p>
              </section>

              <section aria-labelledby="cookies">
                <h2 id="cookies" className="h3-editorial text-[#42261B] scroll-mt-28">
                  Cookies e tecnologias de terceiros
                </h2>
                <p className="mt-3">
                  Cookies são pequenos arquivos gravados no seu navegador que podem guardar
                  preferências ou informações sobre a navegação. Este site não utiliza cookies
                  próprios de rastreamento, publicidade ou análise de audiência.
                </p>
                <p className="mt-3">
                  A escolha feita no aviso de cookies exibido na parte inferior do site é guardada no
                  armazenamento local do navegador (localStorage), e não em cookie, apenas para não
                  repetir o aviso a cada visita. Você pode revisar essa escolha quando quiser.
                </p>
                <p className="mt-3">
                  Alguns recursos incorporados de terceiros podem definir cookies ou
                  armazenamento local, conforme as políticas dos respectivos provedores:
                </p>

                <div className="mt-5 hidden md:block overflow-x-auto rounded-[12px] border border-[#D6A27E]/55">
                  <table className="w-full border-collapse text-left text-[14px]">
                    <thead className="bg-[#EAD0B6] text-[#42261B]">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Categoria
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Serviço
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Finalidade
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Cookies
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D6A27E]/40">
                      {COOKIE_CATEGORIES.map((row) => (
                        <tr key={row.category} className="align-top">
                          <th
                            scope="row"
                            className="px-4 py-3 font-semibold text-[#42261B]"
                          >
                            {row.category}
                          </th>
                          <td className="px-4 py-3">{row.service}</td>
                          <td className="px-4 py-3">{row.purpose}</td>
                          <td className="px-4 py-3">{row.cookies}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <ul className="mt-5 md:hidden space-y-3">
                  {COOKIE_CATEGORIES.map((row) => (
                    <li
                      key={row.category}
                      className="rounded-[12px] border border-[#D6A27E]/55 bg-[#EAD0B6]/70 p-4"
                    >
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[#5C341F]">
                        {row.category}
                      </p>
                      <p className="mt-2 text-[14px] font-semibold text-[#42261B]">
                        {row.service}
                      </p>
                      <dl className="mt-2 space-y-1 text-[13px] leading-[1.6]">
                        <div>
                          <dt className="inline font-semibold text-[#42261B]">Finalidade: </dt>
                          <dd className="inline">{row.purpose}</dd>
                        </div>
                        <div>
                          <dt className="inline font-semibold text-[#42261B]">Cookies: </dt>
                          <dd className="inline">{row.cookies}</dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-[14px]">
                  O mapa incorporado é fornecido pelo Google. Ao carregá-lo, o Google pode tratar
                  dados conforme a{' '}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#C47849]/60 underline-offset-4 hover:text-[#42261B]"
                  >
                    Política de Privacidade do Google
                  </a>
                  . Ao clicar em links de WhatsApp, o tratamento de dados passa a seguir a{' '}
                  <a
                    href="https://www.whatsapp.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#C47849]/60 underline-offset-4 hover:text-[#42261B]"
                  >
                    Política de Privacidade do WhatsApp
                  </a>
                  .
                </p>
              </section>

              <section aria-labelledby="base-legal">
                <h2 id="base-legal" className="h3-editorial text-[#42261B] scroll-mt-28">
                  Base legal do tratamento
                </h2>
                <p className="mt-3">
                  O tratamento de dados observa a Lei Geral de Proteção de Dados (Lei nº
                  13.709/2018). As bases legais aplicáveis podem incluir o consentimento do titular,
                  o cumprimento de obrigação legal ou regulatória, a execução de procedimentos
                  solicitados pelo titular e o legítimo interesse para segurança e funcionamento do
                  site, sempre limitados à finalidade informada.
                </p>
              </section>

              <section aria-labelledby="compartilhamento">
                <h2 id="compartilhamento" className="h3-editorial text-[#42261B] scroll-mt-28">
                  Compartilhamento com terceiros
                </h2>
                <p className="mt-3">
                  O site não vende nem comercializa dados pessoais. O compartilhamento ocorre apenas
                  com operadores necessários ao funcionamento dos serviços utilizados, como o
                  provedor de hospedagem, o Google (fontes e mapa incorporado) e o WhatsApp/Meta
                  (quando você escolhe iniciar uma conversa). Cada um trata os dados conforme suas
                  próprias políticas e contratos.
                </p>
              </section>

              <section aria-labelledby="direitos">
                <h2 id="direitos" className="h3-editorial text-[#42261B] scroll-mt-28">
                  Seus direitos como titular
                </h2>
                <p className="mt-3">
                  Nos termos do artigo 18 da LGPD, você pode solicitar a confirmação da existência de
                  tratamento, o acesso aos dados, a correção de dados incompletos ou desatualizados,
                  a anonimização, o bloqueio ou a eliminação de dados desnecessários, a portabilidade,
                  a informação sobre compartilhamentos e a revogação do consentimento, quando essa
                  for a base legal aplicável.
                </p>
                <p className="mt-3">
                  Para exercer esses direitos, entre em contato pelo WhatsApp oficial{' '}
                  {SITE_CONFIG.whatsappDisplay}. A solicitação será analisada e respondida nos prazos
                  previstos na legislação.
                </p>
              </section>

              <section aria-labelledby="gerenciar">
                <h2 id="gerenciar" className="h3-editorial text-[#42261B] scroll-mt-28">
                  Como gerenciar cookies
                </h2>
                <p className="mt-3">
                  Você pode aceitar, bloquear ou apagar cookies nas configurações do seu navegador.
                  O procedimento varia conforme o navegador utilizado (Chrome, Firefox, Safari, Edge
                  ou outros) e normalmente fica na seção de privacidade ou segurança. Também é
                  possível navegar em modo privado para limitar o armazenamento.
                </p>
                <p className="mt-3">
                  O bloqueio de recursos de terceiros pode afetar a exibição do mapa incorporado. O
                  endereço do consultório continua disponível em texto e por link direto para o
                  Google Maps.
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={openCookiePreferences}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full border border-[#42261B]/30 text-[#42261B] text-[13px] font-semibold hover:border-[#42261B]/60 hover:bg-[#EAD0B6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42261B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3E1CE] transition-colors duration-150"
                  >
                    Revisar preferências de cookies
                  </button>
                </div>
              </section>

              <section aria-labelledby="seguranca">
                <h2 id="seguranca" className="h3-editorial text-[#42261B] scroll-mt-28">
                  Segurança e retenção
                </h2>
                <p className="mt-3">
                  O site utiliza conexão segura (HTTPS) e não mantém banco de dados próprio com dados
                  de navegantes. As mensagens enviadas pelo WhatsApp permanecem no aplicativo e nos
                  serviços da Meta, sendo retidas conforme a necessidade do atendimento e as
                  obrigações legais aplicáveis. Registros técnicos do provedor de hospedagem seguem
                  os prazos definidos por esse operador.
                </p>
              </section>

              <section aria-labelledby="atualizacoes">
                <h2 id="atualizacoes" className="h3-editorial text-[#42261B] scroll-mt-28">
                  Atualizações desta política
                </h2>
                <p className="mt-3">
                  Esta política pode ser atualizada para refletir mudanças no site, nos serviços
                  utilizados ou na legislação. A versão vigente e a data de atualização são sempre
                  exibidas no início desta página. Alterações relevantes serão comunicadas de forma
                  clara neste mesmo endereço.
                </p>
                <p className="mt-3 text-[14px]">
                  A redação definitiva será revisada pelo responsável jurídico antes da publicação
                  oficial do domínio, especialmente se forem ativadas ferramentas de análise ou
                  publicidade.
                </p>
              </section>

              <section aria-labelledby="contato" className="scroll-mt-28">
                <h2 id="contato" className="h3-editorial text-[#42261B] scroll-mt-28">
                  Contato
                </h2>
                <p className="mt-3">
                  Dúvidas sobre esta política ou sobre o tratamento de dados podem ser encaminhadas
                  para {SITE_CONFIG.brandName} pelo WhatsApp oficial{' '}
                  {SITE_CONFIG.whatsappDisplay} ou pelo endereço{' '}
                  {SITE_CONFIG.address.fullFormatted}.
                </p>
              </section>

              <div className="pt-4 border-t border-[#D6A27E]/50">
                <p className="text-[14px] text-[#5C341F]">
                  Responsável pelo atendimento: {SITE_CONFIG.brandName} ·{' '}
                  {SITE_CONFIG.address.fullFormatted}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal className="mt-10">
              <ActionButton
                variant="secondary-light"
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                external
                showArrow
              >
                Falar pelo WhatsApp
              </ActionButton>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
