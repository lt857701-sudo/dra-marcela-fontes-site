import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {PROCEDURES} from './src/data/procedures.ts';
import {ROUTE_SEO, type RouteSeo} from './src/data/routeSeo.ts';
import {SITE_CONFIG} from './src/data/siteConfig.ts';
import {buildCrawlHtml, getCrawlContent} from './src/seo/routeContent.ts';
import {getRouteSchemas} from './src/seo/schema.ts';

const ROOT = import.meta.dirname;

function escapeAttribute(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function setMetaTag(
  html: string,
  attribute: 'name' | 'property',
  key: string,
  value: string,
): string {
  const tag = `<meta ${attribute}="${key}" content="${escapeAttribute(value)}" />`;
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*\\/>`);
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `    ${tag}\n  </head>`);
}

function applyRouteSeo(html: string, route: string, seo: RouteSeo): string {
  const canonicalPath = seo.canonicalPath ?? `/${route.replace(/^\/|\/$/g, '')}/`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${canonicalPath}`;
  let output = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttribute(seo.title)}</title>`);

  output = setMetaTag(output, 'name', 'description', seo.description);
  output = setMetaTag(output, 'property', 'og:title', seo.title);
  output = setMetaTag(output, 'property', 'og:description', seo.description);
  output = setMetaTag(output, 'property', 'og:url', canonicalUrl);
  output = setMetaTag(output, 'name', 'twitter:title', seo.title);
  output = setMetaTag(output, 'name', 'twitter:description', seo.description);
  output = setMetaTag(output, 'name', 'robots', seo.robots ?? 'index, follow');
  output = output.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${escapeAttribute(canonicalUrl)}" />`,
  );

  return output;
}

/**
 * Injeta no HTML da rota o que crawlers sem JavaScript precisam enxergar:
 *
 * 1. JSON-LD (schema.org) no <head>, igual ao que o <PageHead> injeta no
 *    navegador. Usamos o atributo data-editorial-schema para que o React
 *    substitua os nós estáticos pelos de runtime sem duplicar o grafo.
 * 2. Um bloco <noscript> com o conteúdo semântico da página (H1, seções,
 *    perguntas frequentes, NAP e links internos). Ele não altera a
 *    experiência de quem tem JavaScript, mas é lido por GPTBot, ClaudeBot,
 *    PerplexityBot, CCBot, Bingbot e por qualquer parser que ignore scripts.
 */
function applyCrawlLayer(html: string, route: string): string {
  let output = html;

  const schemas = getRouteSchemas(route);
  if (schemas.length > 0) {
    const jsonLd = schemas
      .map(
        (schema) =>
          `    <script type="application/ld+json" data-editorial-schema="true">${JSON.stringify(
            schema,
          ).replace(/</g, '\\u003c')}</script>`,
      )
      .join('\n');
    output = output.replace('</head>', `${jsonLd}\n  </head>`);
  }

  const content = getCrawlContent(route);
  if (content) {
    const crawlBlock = `    <noscript>\n${buildCrawlHtml(content)}\n    </noscript>\n`;
    output = output.replace('    <div id="root"></div>', `${crawlBlock}    <div id="root"></div>`);
  }

  return output;
}

// Rotas públicas que recebem uma entrada HTML própria no build.
// Isso permite que o host responda 200 para rotas válidas e 404 real
// para qualquer caminho desconhecido, sem depender de rewrite SPA.
const STATIC_ROUTES = [
  'quem-somos',
  'procedimentos',
  'procedimentos-faciais',
  'procedimentos-corporais',
  'resultados',
  'depoimentos',
  'contato',
  'politica-de-privacidade',
  '404',
  ...PROCEDURES.map((procedure) => `procedimentos/${procedure.slug}`),
  ...PROCEDURES.map((procedure) => procedure.legacyAliasPath.replace(/^\/|\/$/g, '')),
  'preenchimento-facial-em-duque-de-caxias',
  'procedimentos/preenchimento-facial',
];

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(ROOT, 'dist');
          const srcAssets = path.resolve(ROOT, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Gera uma cópia de index.html para cada rota pública. O hosting estático
      // serve essas entradas com status 200 e deixa os caminhos desconhecidos
      // caírem no 404.html real (status 404).
      {
        name: 'emit-static-route-entries',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(ROOT, 'dist');
          const indexFile = path.join(distDir, 'index.html');
          if (!fs.existsSync(indexFile)) {
            return;
          }
          const sourceHtml = fs.readFileSync(indexFile, 'utf8');
          const routesWithoutSeo: string[] = [];

          // A raiz (index.html) também recebe a camada de conteúdo e o JSON-LD.
          // O restante do <head> da home já está correto no próprio index.html.
          const rootHtml = applyCrawlLayer(sourceHtml, '/');
          fs.writeFileSync(indexFile, rootHtml);

          for (const route of new Set(STATIC_ROUTES)) {
            const seo = ROUTE_SEO[route];
            if (!seo) {
              routesWithoutSeo.push(route);
            }
            const baseHtml = seo ? applyRouteSeo(sourceHtml, route, seo) : sourceHtml;
            const html = applyCrawlLayer(baseHtml, route);
            const targetDir = path.join(distDir, route);
            fs.mkdirSync(targetDir, {recursive: true});
            fs.writeFileSync(path.join(targetDir, 'index.html'), html);
          }

          if (routesWithoutSeo.length > 0) {
            console.warn(
              `[emit-static-route-entries] Rotas sem SEO estático: ${routesWithoutSeo.join(', ')}`,
            );
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': ROOT,
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (!id.includes('node_modules')) {
              return undefined;
            }
            if (id.includes('gsap')) {
              return 'gsap';
            }
            if (id.includes('swiper')) {
              return 'swiper';
            }
            if (id.includes('lucide-react')) {
              return 'icons';
            }
            if (id.includes('react')) {
              return 'react';
            }
            return 'vendor';
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch:
        process.env.DISABLE_HMR === 'true'
          ? null
          : { ignored: ['**/.agents/**', '**/.aistudio/**', '**/.archive/**', '**/node_modules/**', '**/.git/**'] },
    },
  };
});
