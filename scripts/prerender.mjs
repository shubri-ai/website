// Runs after `vite build` and `vite build --ssr`: writes a static HTML file per page in src/seo.ts
// (page content, title, description, canonical, Open Graph, JSON-LD) plus dist/sitemap.xml.
// Crawlers that don't run JavaScript (most AI assistants) read these files; browsers then take over.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const { render, PAGES, SITE_URL } = await import(pathToFileURL(resolve(root, 'dist-server/entry-server.js')).href);

const template = readFileSync(resolve(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'ShubriAI',
  url: SITE_URL,
  logo: `${SITE_URL}/shubri-logo-original.png`,
  email: 'support@shubri.ai',
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
};
const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'ShubriAI', url: SITE_URL };
const chisel = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Chisel 3D',
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Android',
  description: 'Precise, offline 3D CAD for tablets and phones: constraint sketching, solid modeling and 3D print export.',
  image: `${SITE_URL}/chisel-3d-app-icon.svg`,
  publisher: { '@id': `${SITE_URL}/#organization` },
};

for (const page of PAGES) {
  if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty #root');
  const url = page.path === '/404' ? SITE_URL : `${SITE_URL}${page.path === '/' ? '/' : page.path}`;
  const head = [
    `<link rel="canonical" href="${url}" />`,
    page.noindex ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="ShubriAI" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${SITE_URL}/shubri-logo-original.png" />`,
    '<meta name="twitter:card" content="summary" />',
    jsonLd(page.path === '/' ? [organization, website, chisel] : organization),
  ].join('\n    ');

  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(page.description)}" />`)
    .replace('</head>', `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${render(page.path)}</div>`);

  const out = resolve(dist, page.file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`prerendered ${page.path} -> dist/${page.file}`);
}

const today = new Date().toISOString().slice(0, 10);
const urls = PAGES.filter((p) => !p.noindex)
  .map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');
writeFileSync(
  resolve(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log('wrote dist/sitemap.xml');
