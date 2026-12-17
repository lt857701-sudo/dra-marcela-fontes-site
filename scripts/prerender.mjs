import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');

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

const indexFiles = findIndexFiles(distDir).sort();
const vite = await createServer({
  root,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
  for (const file of indexFiles) {
    const relDir = path.relative(distDir, path.dirname(file)).split(path.sep).join('/');
    const route = relDir === '' ? '/' : `/${relDir}/`;
    const html = fs.readFileSync(file, 'utf8');
    const robots = (html.match(/<meta[^>]+name="robots"[^>]+content="([^"]*)"/i) || [])[1] || '';
    const canonical = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i) || [])[1] || '';
    const isAliasRedirect =
      /noindex/i.test(robots) && canonical !== '' && canonical !== `https://marcelafontes.com.br${route}`;
    if (isAliasRedirect) {
      console.log(`[prerender] alias redirecionado pela Vercel, sem pré-render: ${route}`);
      continue;
    }
    const rootPattern = /<div id="root">\s*<\/div>/;
    if (!rootPattern.test(html)) {
      throw new Error(`Elemento #root não encontrado em ${file}`);
    }
    const rendered = render(route);
    if (!rendered || rendered.length < 20) {
      // Aliases apontam para <Navigate> e são redirecionados pela Vercel; não
      // precisam de conteúdo próprio.
      console.warn(`[prerender] rota sem conteúdo renderizado (será redirecionada): ${route}`);
      continue;
    }
    fs.writeFileSync(file, html.replace(rootPattern, `<div id="root">${rendered}</div>`), 'utf8');
    console.log(`[prerender] ${route} -> ${rendered.length} bytes`);
  }
} finally {
  await vite.close();
}
