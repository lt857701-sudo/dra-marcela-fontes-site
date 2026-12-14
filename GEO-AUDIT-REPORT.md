# GEO Audit Report: Dra. Marcela Fontes | Estética Avançada

**Data da auditoria:** 14 de dezembro de 2026
**URL auditada:** https://dramarcelafontes.vercel.app (staging de produção; domínio final planejado: https://marcelafontes.com.br)
**Tipo de negócio:** Local Business / Serviços de saúde e estética (clínica de estética avançada)
**Páginas analisadas:** 11 rotas públicas + robots.txt, sitemap.xml, llms.txt, headers HTTP e busca externa de marca
**Método:** skill `geo-audit` (zubair-trabzada/geo-seo-claude), coleta de HTML bruto sem execução de JavaScript, inspeção do código-fonte e verificação do build local

> **Escopo:** conforme solicitado, domínio/DNS ficaram fora desta análise. Todos os números abaixo comparam o site **como estava publicado** com o estado **após as correções aplicadas nesta rodada** (build local validado, ainda não publicado).

---

## Executive Summary

**GEO Score publicado: 26/100 (Critical)**
**GEO Score projetado após as correções desta rodada: 51/100 (Poor, limítrofe com Fair)**

O site tem boa base editorial (voz sóbria, avisos de resultado individual, CRBM visível, títulos e descrições únicos), mas estava **invisível para buscadores de IA**: o HTML entregue ao servidor tinha **6 palavras, nenhum `<h1>` e nenhum JSON-LD** em todas as 11 rotas. GPTBot, ClaudeBot, PerplexityBot, CCBot e Bingbot não executam JavaScript e, portanto, liam uma página vazia. Além disso, `/procedimentos-faciais/` e `/procedimentos-corporais/` estavam no sitemap com canonical apontando para `/procedimentos/`, não havia `llms.txt` e a marca quase não tem presença externa indexável.

Correções aplicadas nesta rodada: camada de conteúdo estático por rota (H1, seções, FAQs, NAP e links internos), grafo JSON-LD completo por rota (negócio, pessoa, WebSite, WebPage/MedicalWebPage, MedicalProcedure, BreadcrumbList e FAQPage), `llms.txt`, robots.txt com crawlers de IA explícitos e separação real das páginas de procedimentos faciais e corporais.

### Score Breakdown

| Categoria | Peso | Publicado (antes) | Ponderado | Projetado (depois) | Ponderado |
|---|---|---|---|---|---|
| AI Citability | 25% | 18/100 | 4,5 | 58/100 | 14,5 |
| Brand Authority | 20% | 22/100 | 4,4 | 22/100 | 4,4 |
| Content E-E-A-T | 20% | 46/100 | 9,2 | 48/100 | 9,6 |
| Technical GEO | 15% | 30/100 | 4,5 | 68/100 | 10,2 |
| Schema & Structured Data | 10% | 12/100 | 1,2 | 78/100 | 7,8 |
| Platform Optimization | 10% | 24/100 | 2,4 | 40/100 | 4,0 |
| **GEO Score** | | | **26/100** | | **51/100** |

> Brand Authority e E-E-A-T quase não mudam nesta rodada porque dependem de ações **fora do site** (perfis, diretórios, conteúdo com autoria, credenciais reais).

---

## Critical Issues (Fix Immediately)

### C1. Nenhum conteúdo indexável no HTML bruto (SPA sem SSR/prerender)
- **Evidência (site publicado):** todas as rotas retornavam ~7,9 KB de HTML com **6 palavras visíveis** (apenas o preloader), **sem `<h1>`**, **sem JSON-LD** e `<div id="root"></div>` vazio. Ex.: `/`, `/procedimentos/botox/`, `/contato/`.
- **Impacto:** é o critério de Critical da skill ("No indexable content — JavaScript-rendered only with no SSR"). Crawlers de IA não citam o que não conseguem ler. O Google renderiza JS, mas com atraso e sem garantia; Bing e os LLMs dependem do HTML.
- **Status:** **corrigido em código (não publicado ainda).** O build agora grava, em cada rota, um bloco `<noscript>` com H1, lead, seções, FAQs, NAP e links internos (120–460 palavras por página) e o JSON-LD correspondente.
- **Limite da correção:** `<noscript>` resolve a maioria dos parsers, mas não é SSR de verdade. Se algum crawler descartar `<noscript>`, a página continua vazia. **Recomendação definitiva:** prerender real (SSG/SSR) na próxima migração do projeto (o projeto vai para o GitHub e terá novo deploy — é o momento ideal).

---

## High Priority Issues

### H1. Ausência de `llms.txt` (404)
- **Status:** corrigido. Criado `public/llms.txt` com fatos verificáveis (CRBM 05632, endereço, WhatsApp, área atendida), links para todas as páginas e procedimentos, FAQ e instruções de citação para LLMs.

### H2. Zero JSON-LD no HTML inicial
- **Status:** corrigido. Grafo por rota:
  - Global/home: `HealthAndBeautyBusiness`, `Person`, `WebSite`, `FAQPage`
  - Páginas institucionais: `WebPage`, `BreadcrumbList`, `HealthAndBeautyBusiness` (contato), `Person` (quem somos)
  - Procedimentos: `MedicalWebPage`, `MedicalProcedure`, `BreadcrumbList`, `FAQPage`
- O runtime (`PageHead`) passou a usar a mesma fonte (`src/seo/schema.ts`), evitando duplicação.

### H3. Conflito sitemap × canonical em procedimentos faciais/corporais
- **Evidência:** `/procedimentos-faciais/` e `/procedimentos-corporais/` estavam no `sitemap.xml`, mas com `<title>`/description idênticos a `/procedimentos/` e canonical apontando para `/procedimentos/`. O Google recebia sinal contraditório.
- **Status:** corrigido. As duas rotas agora têm H1, lead, título, descrição, breadcrumb, FAQ e canonical próprios, e deixam de ser duplicatas.

### H4. Sem presença de marca fora do Instagram
- **Evidência:** busca por `"Dra. Marcela Fontes" estética Santa Cruz da Serra` só retorna perfis LinkedIn homônimos e concorrentes; não há diretórios, imprensa, YouTube, Reddit ou Wikipedia. O Instagram `@dra.marcelafontes` existe e é o único ativo forte (bio: "Biomédica Esteta | CRBM 05632", "Santa Cruz da Serra-RJ | Pinheiros-SP").
- **Status:** não corrigível por código. Ver plano de 30 dias.

### H5. Credenciais e sinais de E-E-A-T pendentes
- **Evidência:** `SITE_CONFIG.pendingValidation` marca `academicCredentials.verified = false`, `hours.verified = false`, `googleReviews.verified = false`. A página Quem Somos não cita formação, titulação, tempo de atuação nem publicações. Não há autor/data nas páginas de conteúdo. A bio do Instagram cita "11 anos" e "Pinheiros-SP", dados que não aparecem no site.
- **Status:** pendente de validação com a cliente (não inventar).

---

## Medium Priority Issues

### M1. Leads e blocos de resposta curtos
- Páginas de procedimento têm bons H2 em forma de pergunta ("O que é Botox?"), mas respostas de 1–2 frases (30–45 palavras). FAQs têm respostas de 15–35 palavras, abaixo do ideal de 40–60 para extração por IA.
- Ausência de tabelas comparativas (ex.: Botox × preenchimento; Full Face × preenchimento; sessões e cuidados por procedimento) — o formato mais citado por AI Overviews e Perplexity.
- **Status:** recomendação de conteúdo (não alterado para não inventar dados clínicos).

### M2. Sem `AggregateRating` nem `Review` no schema
- O site exibe 4,9 e 42 avaliações do Google, mas `googleReviews.verified = false`. Incluir `AggregateRating` sem conferência viola as políticas do Google e pode gerar penalidade. Mantido fora de propósito.
- **Status:** habilitar somente após validação da ficha oficial.

### M3. `openingHours` ausente
- Horários não confirmados. O site informa "atendimento com hora marcada". Incluir `openingHoursSpecification` só depois de validar.

### M4. Entidade "Dra. Marcela Fontes" ambígua
- Nome genérico com homônimos fortes no LinkedIn. Falta um identificador forte e consistente (CRBM 05632 + endereço + Instagram) repetido em diretórios, Google Business Profile e site. O schema já inclui `identifier: CRBM 05632`, mas sinal externo é fraco.

---

## Low Priority Issues

- **L1.** `preenchimento-facial-em-duque-de-caxias/` e `/procedimentos/preenchimento-facial/` apontam canonical para `/procedimentos/full-face/` com `noindex` — correto para alias, mas o redirect HTTP 308 no `vercel.json` é preferível para consolidar de vez.
- **L2.** Sitemap com `lastmod` fixo em 2026-12-14 para todas as URLs; atualizar por página quando houver mudanças reais.
- **L3.** Sem `og:image` específico por procedimento (todas as rotas usam `og-cover.png`).
- **L4.** Sem `llms-full.txt` (opcional; o `llms.txt` cobre o essencial).
- **L5.** Imagens já são WebP e têm `alt` no código; validar `alt` descritivo nas imagens de resultados (depende de revisão visual).

---

## Category Deep Dives

### AI Citability (18 → 58/100)
- **Antes:** HTML bruto = 0 conteúdo citável. Nenhum trecho podia ser extraído por GPTBot/ClaudeBot/PerplexityBot.
- **Depois:** cada rota tem 120–460 palavras em HTML semântico, com H1 único, H2/H3 em forma de pergunta, respostas diretas, NAP completo e links internos. Isso já é citável por parsers de HTML.
- **Ainda falta:** parágrafos de resposta com 40–60 palavras, tabelas comparativas, definições no início de cada seção ("X é…") e dados originais (ex.: tempo médio de atendimento, protocolo de retorno) que a cliente precisaria validar.

### Brand Authority (22/100)
- **Presente:** Instagram ativo e coerente com o site (nome, CRBM 05632, localização). Ficha no Google com 4,9/42 (segundo dados do próprio site, ainda não validados).
- **Ausente:** diretórios de saúde/estética (Doctoralia, infoisinfo, páginas amarelas locais), menções em imprensa ou blogs, YouTube, Reddit, Wikipedia/Wikidata. A busca externa não associa o nome à clínica.
- **Ação:** reivindicar e padronizar NAP em 10–15 diretórios locais; publicar o link do site na bio do Instagram; criar Wikidata/Knowledge Panel via Google Business Profile; pedir avaliações com menção ao procedimento.

### Content E-E-A-T (46 → 48/100)
- **Pontos fortes:** profissional nomeada, CRBM visível, avisos de resultado individual e de necessidade de avaliação presencial, política de privacidade, endereço completo.
- **Lacunas:** bio sem formação/titulação (dado pendente), sem autoria/data nas páginas, sem referências ou fontes, horários não confirmados, sem "última revisão" visível.
- **Ação:** validar credenciais e horários com a cliente; adicionar "Revisado por Dra. Marcela Fontes — CRBM 05632 — [data]" nas páginas de procedimento; publicar 2–3 artigos de orientação (ex.: "Quem pode fazer botox?", "Cuidados após depilação a laser") com autoria.

### Technical GEO (30 → 68/100)
- **Já estava bom:** HTTPS, HSTS, `nosniff`, `Referrer-Policy`, brotli, cache, 404 real, `robots.txt` liberando tudo, sitemap com 16 URLs, títulos ≤ 57–65 caracteres, meta description única por rota, `lang="pt-BR"`, headers `geo.*`.
- **Estava ruim:** SPA sem conteúdo no HTML, sem llms.txt, canonical conflitante, sem JSON-LD estático.
- **Depois:** HTML inicial com 120–460 palavras por rota, JSON-LD em todas as rotas indexáveis, `llms.txt`, robots com grupos explícitos para 15 crawlers de IA, canonical próprio para faciais/corporais.
- **Resta:** prerender real (SSG) para não depender de `<noscript>`; verificar resposta HTTP e cache do domínio final.

### Schema & Structured Data (12 → 78/100)
- **Antes:** só existia schema em runtime (home, quem somos, procedimentos), invisível para crawlers sem JS. Sem BreadcrumbList, sem MedicalProcedure, sem WebSite, sem FAQ na home.
- **Depois:** grafo completo por rota, fonte única em `src/seo/schema.ts`, injetado no `<head>` estático e reaplicado pelo `PageHead`.
- **Resta:** `AggregateRating`/`Review` (após validar avaliações), `openingHoursSpecification` (após validar horários), `sameAs` adicionais (diretórios) quando existirem.

### Platform Optimization (24 → 40/100)
- **Google AI Overviews / AI Mode:** Google renderiza JS, então já conseguia ver o conteúdo; agora vê mais rápido e com schema.
- **ChatGPT, Perplexity, Claude, Gemini (grounding via Bing/CC):** dependiam de HTML estático — eram invisíveis; agora leem o bloco estático e o `llms.txt`.
- **Bing/Copilot:** sem prerender real, ainda depende de renderização; ganho parcial.
- **Ação:** cadastrar o domínio no Bing Webmaster Tools e IndexNow, enviar sitemap ao Google Search Console, manter NAP idêntico em todos os perfis.

---

## Quick Wins (já aplicados nesta rodada)

1. **Camada de conteúdo estático por rota** em `src/seo/routeContent.ts`, injetada no build — 120–460 palavras de HTML semântico em todas as rotas indexáveis.
2. **JSON-LD completo por rota** em `src/seo/schema.ts` — negócio, pessoa, WebSite, WebPage/MedicalWebPage, MedicalProcedure, BreadcrumbList e FAQPage.
3. **`public/llms.txt`** com fatos verificáveis, links e orientação de citação para LLMs.
4. **`public/robots.txt`** com permissão explícita a GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot/User/SearchBot, PerplexityBot/User, Google-Extended, Applebot(-Extended), Bingbot, CCBot, Amazonbot, meta-externalagent e cohere-ai.
5. **Páginas de procedimentos faciais e corporais separadas** — H1, título, descrição, canonical, FAQ e breadcrumb próprios, eliminando o conflito com o sitemap.

## Quick Wins (próximos 7 dias, fora do código)

6. Validar com a cliente: horários, formação/titulação, avaliações do Google e eventual atendimento em Pinheiros-SP.
7. Atualizar a bio do Instagram com o link do site.
8. Padronizar NAP em 10 diretórios locais (Doctoralia, infoisinfo, Google Business Profile, etc.).
9. Publicar "Revisado por" e data nas páginas de procedimento.
10. Após o novo deploy: enviar sitemap no Search Console e Bing Webmaster Tools + IndexNow.

---

## 30-Day Action Plan

### Semana 1 — Publicar e validar
- [ ] Subir o projeto para o GitHub e fazer o novo deploy na Vercel.
- [ ] Confirmar no HTML público: `<h1>`, bloco estático e JSON-LD em todas as rotas.
- [ ] Validar JSON-LD no Rich Results Test e no Schema Markup Validator.
- [ ] Conferir `llms.txt`, `robots.txt` e `sitemap.xml` no domínio final.
- [ ] Enviar sitemap ao Google Search Console e Bing Webmaster Tools; ativar IndexNow.

### Semana 2 — E-E-A-T e dados validados
- [ ] Validar credenciais, horários e avaliações com a cliente e atualizar `siteConfig.ts`.
- [ ] Adicionar `openingHoursSpecification` e, se validado, `AggregateRating`.
- [ ] Publicar bloco "Revisado por Dra. Marcela Fontes — CRBM 05632 — [data]" nas páginas de procedimento.
- [ ] Atualizar bio do Instagram com o link do site.

### Semana 3 — Conteúdo citável
- [ ] Reescrever leads e respostas de FAQ para 40–60 palavras.
- [ ] Adicionar 3 tabelas comparativas (Botox × preenchimento; Full Face × preenchimento; sessões e cuidados por procedimento).
- [ ] Publicar 2 artigos de orientação com autoria e data de revisão.

### Semana 4 — Autoridade externa e prerender
- [ ] Cadastrar/atualizar NAP em 10–15 diretórios locais.
- [ ] Buscar 2–3 menções ou parcerias locais com link.
- [ ] Planejar prerender real (SSG) na próxima iteração do projeto para eliminar a dependência de `<noscript>`.
- [ ] Reexecutar esta auditoria e comparar o score.

---

## Appendix: Pages Analyzed

| URL | Título (publicado) | HTML bruto antes | Depois (build local) | Schema antes | Schema depois |
|---|---|---|---|---|---|
| `/` | Estética Avançada em Santa Cruz da Serra \| Marcela Fontes | 6 palavras, sem H1, sem JSON-LD | 367 palavras, 7 H2, 4 FAQs, 13 links | nenhum | HealthAndBeautyBusiness, Person, WebSite, FAQPage |
| `/quem-somos/` | Dra. Marcela Fontes \| Biomédica Esteta em Duque de Caxias | 6 palavras | 257 palavras, 5 H2, 16 links | nenhum | HealthAndBeautyBusiness, Person, WebPage, BreadcrumbList |
| `/procedimentos/` | Procedimentos Estéticos em Duque de Caxias | 6 palavras | 219 palavras, 4 H2, 13 links | nenhum | WebPage, BreadcrumbList |
| `/procedimentos-faciais/` | Procedimentos Estéticos em Duque de Caxias (duplicado) | 6 palavras, canonical errado | 234 palavras, H1 próprio, 2 FAQs | nenhum | WebPage, BreadcrumbList, FAQPage |
| `/procedimentos-corporais/` | Procedimentos Estéticos em Duque de Caxias (duplicado) | 6 palavras, canonical errado | 217 palavras, H1 próprio, 2 FAQs | nenhum | WebPage, BreadcrumbList, FAQPage |
| `/procedimentos/botox/` | Botox em Duque de Caxias \| Dra. Marcela Fontes | 6 palavras | 463 palavras, 9 H2, 6 FAQs | nenhum | MedicalWebPage, MedicalProcedure, BreadcrumbList, FAQPage |
| `/procedimentos/depilacao-a-laser/` | Depilação a Laser em Duque de Caxias | 6 palavras | 440 palavras, 9 H2, 6 FAQs | nenhum | MedicalWebPage, MedicalProcedure, BreadcrumbList, FAQPage |
| `/resultados/` | Resultados dos Procedimentos \| Dra. Marcela Fontes | 6 palavras | 126 palavras, 4 H2, 12 links | nenhum | WebPage, BreadcrumbList |
| `/depoimentos/` | Avaliações de Pacientes no Google \| Dra. Marcela Fontes | 6 palavras | 135 palavras, 3 H2, 7 links | nenhum | WebPage, BreadcrumbList |
| `/contato/` | Contato e Localização \| Dra. Marcela Fontes | 6 palavras | 173 palavras, 4 H2, 3 FAQs | nenhum | HealthAndBeautyBusiness, WebPage, BreadcrumbList, FAQPage |
| `/politica-de-privacidade/` | Política de Privacidade e Cookies \| Dra. Marcela Fontes | 6 palavras | 160 palavras, 4 H2 | nenhum | WebPage, BreadcrumbList |
| `/404/` | Página não encontrada (404) | noindex | noindex mantido | nenhum | nenhum (correto) |

### Arquivos alterados/criados nesta rodada

- `src/seo/routeContent.ts` (novo) — conteúdo estático por rota e gerador do HTML semântico
- `src/seo/schema.ts` (novo) — grafo JSON-LD por rota (fonte única)
- `vite.config.ts` — injeção do `<noscript>` e do JSON-LD no HTML de cada rota, incluindo a home
- `src/data/routeSeo.ts` — títulos/descrições/canonical próprios para faciais e corporais
- `src/pages/ProcedimentosPage.tsx` — H1, lead, breadcrumb e schema próprios por categoria
- `src/pages/HomePage.tsx`, `QuemSomosPage.tsx`, `ProcedimentoDetailPage.tsx`, `ContatoPage.tsx`, `DepoimentosPage.tsx`, `ResultadosPage.tsx`, `PoliticaPrivacidadePage.tsx` — passam a usar `getRouteSchemas`
- `public/llms.txt` (novo)
- `public/robots.txt` — grupos explícitos para crawlers de IA
