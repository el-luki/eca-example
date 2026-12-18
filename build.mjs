// Builds the static site into dist/. No dependencies: `node build.mjs`.
//
// - src/pages/<key>.<lang>.html  page content, with a front-matter comment on top
// - src/layout.mjs               header, footer, routes (English and Spanish URLs)
// - src/icons/*.svg              vendored Lucide and Simple Icons
// - public/                      copied to dist/ as is (css, js, fonts, art, favicon)
//
// Tokens inside page content:
//   {{link:about}}       URL of that page in the same language
//   {{icon:map-pin}}     inline SVG icon (decorative, aria-hidden)
//   {{admissions-day}}   FACTS Admissions Day link
//   {{whatsapp}}         admissions WhatsApp link

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { layout, ROUTES, ADMISSIONS_DAY, WHATSAPP } from './src/layout.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');

// Base path for hosting under a subfolder, e.g. GitHub Pages project sites:
//   BASE_PATH=/eca-example/ node build.mjs
// Default "/" builds for a site at the root of its domain (local preview, Cloudflare).
let BASE = process.env.BASE_PATH || '/';
if (!BASE.startsWith('/')) BASE = '/' + BASE;
if (!BASE.endsWith('/')) BASE += '/';
// Prefix root-relative href/src/url() paths ("/about/", not "//host" or "#x") with BASE.
const withBase = s => BASE === '/' ? s : s
  .replace(/(\s(?:href|src)=")\/(?!\/)/g, `$1${BASE}`)
  .replace(/(url\(["']?)\/(?!\/)/g, `$1${BASE}`);

const iconCache = new Map();
function icon(name) {
  if (!iconCache.has(name)) {
    const file = join(root, 'src/icons', `${name}.svg`);
    if (!existsSync(file)) throw new Error(`Unknown icon: ${name}`);
    let svg = readFileSync(file, 'utf8')
      .replace(/<!--.*?-->/gs, '')
      .replace(/<title>.*?<\/title>/s, '')
      .replace(/<svg[^>]*>/, tag => tag.replace(/\s(class|width|height|role)="[^"]*"/g, ''))
      .replace(/\n\s*/g, ' ')
      .trim();
    const brand = name.startsWith('brand-');
    svg = svg.replace('<svg', `<svg class="icon${brand ? ' icon--brand' : ''}" aria-hidden="true" focusable="false"${brand ? ' fill="currentColor"' : ''}`);
    iconCache.set(name, svg);
  }
  return iconCache.get(name);
}

function parse(file) {
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^<!--\n([\s\S]*?)\n-->\n/);
  if (!m) throw new Error(`Missing front matter: ${file}`);
  const meta = Object.fromEntries(m[1].split('\n').map(l => {
    const i = l.indexOf(':');
    return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
  }));
  return { meta, body: raw.slice(m[0].length) };
}

rmSync(out, { recursive: true, force: true });
cpSync(join(root, 'public'), out, { recursive: true });

// Cache-busting: add a short content hash to the stylesheet and script links,
// so a new deploy is never shown with an old cached CSS or JS file.
const ver = p => createHash('sha256').update(readFileSync(join(root, 'public', p))).digest('hex').slice(0, 8);
const VERSIONS = { '/assets/css/site.css': ver('assets/css/site.css'), '/assets/js/site.js': ver('assets/js/site.js') };
// "On this page": lift the hero's section list into a sidebar (laptop) / dropdown (phone)
function withToc(html) {
  const m = html.match(/\s*<nav class="panel ornament" aria-label="([^"]+)">([\s\S]*?)<\/nav>/);
  if (!m) return html;
  const label = m[1];
  const links = [...m[2].matchAll(/<a href="(#[^"]+)">([\s\S]*?)<\/a>/g)];
  html = html.replace(m[0], '');
  const cut = html.indexOf('</section>') + '</section>'.length;
  const items = links.map(([, href, text]) => `<li><a href="${href}">${text.trim()}</a></li>`).join('');
  const toc = `<nav class="toc" aria-label="${label}" data-toc>` +
    `<button class="toc__toggle" type="button" aria-expanded="false" aria-controls="toc-list" hidden><span>${label}</span>${icon('chevron-down')}</button>` +
    `<p class="toc__title" aria-hidden="true">${label}</p>` +
    `<ul class="toc__list" id="toc-list" role="list">${items}</ul></nav>`;
  return html.slice(0, cut) + `\n<div class="toc-layout">${toc}<div class="toc-layout__body">` + html.slice(cut) + `\n</div></div>`;
}

const bust = s => s.replace(/(href|src)="(\/assets\/(?:css\/site\.css|js\/site\.js))"/g, (m, a, p) => `${a}="${p}?v=${VERSIONS[p]}"`);

const pages = readdirSync(join(root, 'src/pages')).filter(f => f.endsWith('.html'));
const seen = new Set();
for (const f of pages) {
  const { meta, body } = parse(join(root, 'src/pages', f));
  const { key, lang } = meta;
  if (!ROUTES[key]) throw new Error(`No route for key "${key}" (${f})`);
  const path = ROUTES[key][lang];
  let html = body
    .replace(/\{\{link:([a-z-]+)\}\}/g, (_, k) => {
      if (!ROUTES[k]) throw new Error(`Unknown link "${k}" in ${f}`);
      return ROUTES[k][lang];
    })
    .replace(/\{\{icon:([a-z0-9-]+)\}\}/g, (_, n) => icon(n))
    .replace(/\{\{admissions-day\}\}/g, ADMISSIONS_DAY)
    .replace(/\{\{whatsapp\}\}/g, WHATSAPP);
  html = withToc(html);
  const page = layout({ lang, key, title: meta.title, description: meta.description, body: html.trimEnd(), icon });
  const dest = join(out, path, 'index.html');
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, withBase(bust(page)));
  seen.add(`${key}.${lang}`);
}

// The stylesheet loads the font by a root-relative url(), so it needs the base too.
for (const css of readdirSync(join(out, 'assets/css'))) {
  const file = join(out, 'assets/css', css);
  writeFileSync(file, withBase(readFileSync(file, 'utf8')));
}

// Every route must exist in both languages, so the language switch never 404s.
const missing = Object.keys(ROUTES).flatMap(k => ['en', 'es'].filter(l => !seen.has(`${k}.${l}`)).map(l => `${k}.${l}`));
if (missing.length) console.warn(`Pages not written yet: ${missing.join(', ')}`);
console.log(`Built ${seen.size} pages into dist/` + (BASE === '/' ? '' : ` (base ${BASE})`));
