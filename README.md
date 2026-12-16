# Site Institucional — Dra. Marcela Fontes | Estética Avançada

Site institucional desenvolvido com React, TypeScript, Tailwind CSS e React Router seguindo integralmente o Design System (*Luxury Beauty Editorial*), o wireframe aprovado e a copy institucional.

---

## 1. Estrutura de pastas do projeto

```text
├── DESIGN.md                        # Especificação visual e tokens do Design System
├── MEDIA-GUIDE.md                   # Guia de imagens e pastas em /public/images/
├── PENDENCIAS.md                    # Checklist de validações finais antes da publicação
├── vercel.json                      # Configuração de cache, trailing slash e 404 real (Vercel)
├── index.html                       # Entrada HTML com meta tags SEO, OpenGraph e fontes
├── package.json
├── deploy/                          # Arquivos para hospedagens alternativas (Apache/Netlify), fora do build da Vercel
├── public/
│   ├── 404.html                     # Página 404 estática personalizada (status 404 real)
│   ├── favicon.svg                  # Ícone vetorial da marca
│   ├── manifest.webmanifest         # Manifesto PWA básico
│   ├── robots.txt                   # Diretivas de rastreamento para buscadores
│   ├── sitemap.xml                  # Mapa completo das 16 URLs canônicas
│   └── images/
│       ├── brand/                   # Marca e imagem OpenGraph (`logo-dra-marcela-fontes.svg`, `og-cover.png`)
│       ├── clinic/                  # Fotografias do consultório
│       ├── doctor/                  # Retratos oficiais da Dra. Marcela Fontes
│       ├── procedures/              # Fotografias individuais por procedimento
│       └── results/                 # Registros autorizados de antes e depois
└── src/
    ├── App.tsx                      # Wrapper raiz da aplicação
    ├── index.css                    # Tokens globais Tailwind CSS v4 e classes editoriais
    ├── main.tsx                     # Ponto de montagem React
    ├── assets/                      # Recursos estáticos versionados e tokens da marca
    │   └── brand/
    │       ├── dra-marcela-monogram.svg
    │       └── palette.json
    ├── components/                  # Componentes reutilizáveis de UI e SEO
    ├── data/                        # Conteúdo, catálogo de procedimentos, mídia e configurações
    ├── hooks/                       # Hooks customizados (`useResolvedMedia`, `useScrollElevated`, `useWhatsAppContactForm`)
    ├── layouts/                     # Shell global (`SiteLayout.tsx`)
    ├── pages/                       # Todas as páginas (Home, Quem Somos, Procedimentos, 404, etc.)
    ├── routes/                      # Mapa centralizado de rotas (`AppRoutes.tsx`)
    └── types/                       # Exportação central de interfaces TypeScript
```

---

## 2. Como executar localmente após o download

```bash
npm install
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

## 3. Como gerar o build de produção

```bash
npm run build
```

Os arquivos otimizados para hospedagem estática são gerados na pasta `/dist`, incluindo `robots.txt`, `sitemap.xml`, `404.html` e todas as pastas de `/public/images/`. O build também cria um `index.html` próprio para cada rota pública, para que o host responda 200 nas rotas válidas e 404 real nos caminhos desconhecidos.

Para testar o build localmente:

```bash
npm run preview
```

---

## 4. Onde editar textos, links e pendências

- **Dados da clínica, WhatsApp, endereço e flags `pendingValidation`:** `src/data/siteConfig.ts`
- **Textos da Home e FAQ principal:** `src/data/homeContent.ts`
- **Catálogo e páginas dos 7 procedimentos:** `src/data/procedures.ts`
- **Registro central de fotografias:** `src/data/media.ts` (detalhes em `MEDIA-GUIDE.md`)

---

## 5. Publicação (Deploy)

- **Vercel:** pronta via `vercel.json` na raiz.
- **Netlify / Cloudflare Pages:** usar `deploy/netlify/_redirects` junto com o conteúdo de `dist/` (a Vercel não publica esse arquivo).
- **Hostinger / cPanel / Apache:** enviar o conteúdo de `dist/` para `public_html/` e copiar `deploy/apache/.htaccess` para o mesmo diretório (a Vercel não publica esse arquivo).
- Domínio canônico configurado: `https://marcelafontes.com.br` (`SITE_CONFIG.siteUrl`, canonical, OG, `public/sitemap.xml` e `public/robots.txt`). Falta apenas apontar o DNS e adicionar o domínio na Vercel.
