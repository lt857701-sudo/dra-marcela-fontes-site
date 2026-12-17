import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const siteUrl = 'https://marcelafontes.com.br';

function findIndexFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'src') continue;
      findIndexFiles(full, out);
    } else if (entry.name === 'index.html') {
      out.push(full);
    }
  }
  return out;
}

const routes = new Map();
for (const file of findIndexFiles(distDir)) {
  const relDir = path.relative(distDir, path.dirname(file)).split(path.sep).join('/');
  const route = relDir === '' ? '/' : `/${relDir}/`;
  const html = fs.readFileSync(file, 'utf8');
  const robots = (html.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/i) || [])[1] || '';
  const canonical = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i) || [])[1] || '';
  routes.set(route, { file, html, robots, canonical });
}

const sitemapPath = path.join(distDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) throw new Error('dist/sitemap.xml ausente');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const sitemapLocs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (new Set(sitemapLocs).size !== sitemapLocs.length) throw new Error('sitemap.xml contém URLs duplicadas');

const locPaths = new Set();
for (const loc of sitemapLocs) {
  if (!loc.startsWith(siteUrl)) throw new Error(`URL fora do domínio no sitemap: ${loc}`);
  const pathname = new URL(loc).pathname;
  locPaths.add(pathname);
  const route = routes.get(pathname);
  if (!route) throw new Error(`URL do sitemap sem rota gerada no build: ${loc}`);
  if (/noindex/i.test(route.robots)) throw new Error(`URL noindex listada no sitemap: ${loc}`);
  if (route.canonical !== loc) throw new Error(`canonical diferente da URL do sitemap: ${loc}`);
}

const missingFromSitemap = [];
for (const [route, data] of routes) {
  if (/noindex/i.test(data.robots)) continue;
  const expectedCanonical = `${siteUrl}${route}`;
  if (data.canonical !== expectedCanonical) continue; // alias com canonical para outra rota
  if (!locPaths.has(route)) missingFromSitemap.push(route);
}
if (missingFromSitemap.length) {
  throw new Error(`Rotas indexáveis ausentes no sitemap.xml: ${missingFromSitemap.join(', ')}`);
}

const llmsPath = path.join(distDir, 'llms.txt');
if (!fs.existsSync(llmsPath)) throw new Error('dist/llms.txt ausente');
const llms = fs.readFileSync(llmsPath, 'utf8');
const llmsUrls = [...llms.matchAll(/https:\/\/marcelafontes\.com\.br[^\s)]*/g)].map((m) => m[0]);
const brokenLlms = llmsUrls
  .map((u) => new URL(u).pathname)
  .filter((p) => !routes.has(p));
if (brokenLlms.length) {
  throw new Error(`Links internos do llms.txt sem rota no build: ${[...new Set(brokenLlms)].join(', ')}`);
}

console.log(
  `[validate-seo] ok: ${routes.size} rotas geradas, ${sitemapLocs.length} no sitemap, ${new Set(llmsUrls.map((u) => new URL(u).pathname)).size} links do llms.txt verificados`,
);
