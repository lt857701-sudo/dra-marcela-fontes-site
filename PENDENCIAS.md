# Relatório de Pendências Antes da Publicação Oficial

Em conformidade com as regras do PRD e da Copy, **nenhuma informação provisória, estimada ou marcada como `[validar]` foi publicada como fato confirmado** no site. Todas as áreas estruturais já estão prontas e podem ser ativadas diretamente em `src/data/siteConfig.ts` e `src/data/media.ts`.

---

## 1. Dados cadastrais e regulatórios

1. **Horários de atendimento** (`SITE_CONFIG.pendingValidation.hours`)
   - *Estado atual no site:* Exibe `"Atendimento com hora marcada"`.
   - *Ação:* Confirmar dias da semana e horários exatos com a Dra. Marcela.
2. **Registro profissional (CRBM 05632)** — *Confirmado.*
   - *Estado atual no site:* Exibido como `CRBM 05632` no card de atendimento da Home e na seção de formação em `/quem-somos/`.
3. **Formação acadêmica, especializações, cursos e habilitações por procedimento** (`SITE_CONFIG.pendingValidation.academicCredentials`)
   - *Estado atual no site:* A seção em `/quem-somos/` mantém estrutura informativa sem inventar títulos ou instituições.
4. **Protocolos e listas específicas de procedimentos**
   - Produtos/marcas utilizados em Full Face e Bioestimuladores.
   - Lista definitiva de regiões atendidas em Botox, Bioestimuladores, Corporais e Depilação a laser (e tecnologia do laser).
   - Prazo de retorno e protocolo de acompanhamento pós-atendimento.

## 2. Provas sociais e avaliações

5. **Nota 4,9 e 42 avaliações no Google** (`SITE_CONFIG.pendingValidation.googleReviews`)
   - *Estado atual no site:* Ocultados até conferência da ficha oficial do Perfil da Empresa no Google e inserção do link oficial (`officialProfileUrl`).
6. **Depoimentos nominais de pacientes** (`SITE_CONFIG.pendingValidation.testimonials`)
   - *Estado atual no site:* Estrutura pronta em `/depoimentos/` e na Seção 07 da Home, sem relatos fictícios.

## 3. Materiais fotográficos

7. **Fotografias da Dra. Marcela Fontes e procedimentos iniciais (aplicadas)**
   - As fotografias reais enviadas já estão salvas em `/public/images/doctor/` (`hero-dra-marcela-v2.webp`, `retrato-dra-marcela.webp`, `atendimento-dra-marcela.webp`) e `/public/images/procedures/` (`botox.webp`, `full-face-feminino.webp`) e vinculadas em `/src/data/media.ts`.
   - *Observação:* Confirmar com a Dra. Marcela se a foto com o frasco *Dysport* deve permanecer vinculada diretamente ao procedimento de Botox ou se haverá foto específica de aplicação.
8. **Demais imagens de procedimentos** (`/public/images/procedures/`)
   - Os 7 procedimentos usam imagens WebP em proporção natural, com texto alternativo descritivo e enquadramento preservado. Confirmar com a Dra. Marcela se são as imagens definitivas ou se haverá foto real de aplicação por procedimento.
9. **Fotografias autorizadas de resultados (Antes / Depois)** (`/public/images/results/`)
   - Espaços reservados com aviso legal de resultado individual; inserir apenas mediante autorização documentada das pacientes.
10. **Fotografia do consultório** (`/public/images/clinic/`)
    - Espaço opcional pronto para foto real do ambiente em Santa Cruz da Serra.

## 4. Domínio, jurídico e SEO técnico final

11. **Domínio definitivo e e-mail institucional**
    - O domínio canônico configurado no código é `https://marcelafontes.com.br` (`SITE_CONFIG.siteUrl`, canonical, OG, `sitemap.xml` e `robots.txt`).
    - O apex `marcelafontes.com.br` e o `www.marcelafontes.com.br` já estão adicionados ao projeto `dra.marcelafontes` na Vercel. O `www` redireciona para o apex com 301.
    - Pendente: aplicar o DNS no provedor atual (`a.auto.dns.br` / `b.auto.dns.br`). Opção 1: trocar os nameservers para `ns1.vercel-dns.com` e `ns2.vercel-dns.com`. Opção 2: manter o DNS atual e criar `A @ 216.198.79.1`, `A @ 64.29.17.1` (alternativa: `A @ 76.76.21.21`) e `CNAME www cname.vercel-dns.com`.
    - Depois do DNS, rodar `vercel domains verify marcelafontes.com.br` e confirmar o certificado SSL.
    - Enquanto o DNS não propaga, os previews em `*.vercel.app` continuam acessíveis, mas o canonical aponta para o domínio definitivo.
12. **Política de privacidade** (`/politica-de-privacidade/`)
    - Revisar o texto definitivo com responsável jurídico após definição de cookies e ferramentas de análise (Google Analytics / Tag Manager / Search Console).
13. **Schema.org de avaliações**
    - Inserir somente após confirmação pública das avaliações reais.
