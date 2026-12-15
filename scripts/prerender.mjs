import { execFileSync } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import {
  GUIDE_INDEX_META,
  GUIDE_INDEX_PAGE,
  HOME_META,
  LOCALES,
  PRIVACY_META,
  buildJsonLd,
  buildLlmsText,
  buildSitemap,
  guideMeta,
  guideOgImage,
  pageUrl,
} from '../src/seo.js';
import { GUIDE_SLUGS, guidePage } from '../src/content/guides.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');

// Source files whose changes count as a content change for each page's sitemap <lastmod>.
const PAGE_SOURCES = {
  home: ['index.html', 'src/AppGlass.jsx', 'src/content/home.js', 'src/content/games.jsx', 'src/seo.js', 'public/screenshot'],
  privacy: ['privacy.html', 'src/privacy.jsx', 'src/content/privacy.js', 'src/seo.js'],
  guides: ['game.html', 'src/guideIndex.jsx', 'src/content/guideIndex.js', 'src/content/guideUi.js', 'src/content/guides', 'src/styles/guide.css', 'src/seo.js'],
};
const guideSources = (slug) => [
  'game.html',
  'src/game.jsx',
  `src/content/guides/${slug}.js`,
  'src/content/guideUi.js',
  'src/styles/guide.css',
  `public/screenshot/guides/${slug}`,
  `public/og/guides/${slug}-en.jpg`,
  `public/og/guides/${slug}-zh.jpg`,
  `public/og/guides/${slug}-zh-Hant.jpg`,
  `public/og/guides/${slug}-ja.jpg`,
];

// Site path of a page without its locale prefix: '', 'privacy.html', 'games/' or 'games/<slug>/'.
function pagePath(page, slug) {
  if (page === 'privacy') return 'privacy.html';
  if (page === 'guides') return GUIDE_INDEX_PAGE;
  if (page === 'guide') return guidePage(slug);
  return '';
}

function pageMeta(page, lang, slug) {
  if (page === 'guide') return guideMeta(slug, lang);
  if (page === 'guides') return GUIDE_INDEX_META[lang];
  return (page === 'privacy' ? PRIVACY_META : HOME_META)[lang];
}

// Date of the last commit touching these paths. Needs full git history (the deploy
// workflow checks out with fetch-depth: 0); falls back to the build date.
function lastChanged(paths, fallback) {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...paths], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : fallback;
  } catch {
    return fallback;
  }
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;');
}

function replaceTag(html, pattern, value) {
  if (!pattern.test(html)) {
    throw new Error(`Missing head slot: ${pattern}`);
  }
  return html.replace(pattern, value);
}

// Rewrites the template's hreflang block for this page's URLs.
function replaceAlternates(html, path) {
  const links = [
    ...LOCALES.map((item) => `<link rel="alternate" hreflang="${item.hreflang}" href="${pageUrl(path, item.code)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(path, 'en')}" />`,
  ];
  return replaceTag(
    html,
    /<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>(?:\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>)*/,
    links.join('\n    '),
  );
}

// og:locale:alternate lists every locale except this page's own.
function replaceLocaleAlternates(html, lang) {
  const tags = LOCALES
    .filter((item) => item.code !== lang)
    .map((item) => `<meta property="og:locale:alternate" content="${item.ogLocale}" />`);
  return replaceTag(
    html,
    /<meta property="og:locale:alternate" content="[^"]*" \/>(?:\s*<meta property="og:locale:alternate" content="[^"]*" \/>)*/,
    tags.join('\n    '),
  );
}

function applyDocument(template, { page, lang, slug, body, jsonLd }) {
  const meta = pageMeta(page, lang, slug);
  const locale = LOCALES.find((item) => item.code === lang);
  const url = pageUrl(pagePath(page, slug), lang);
  let html = template;
  const pageAttr = `data-page="${page}"`;
  html = replaceTag(
    html,
    /<html lang="[^"]*" data-lang="[^"]*"( data-page="[^"]*")?>/,
    `<html lang="${locale.htmlLang}" data-lang="${lang}" ${pageAttr}>`,
  );
  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${escapeAttr(meta.title)}</title>`);
  html = replaceTag(
    html,
    /(<meta\s+name="description"\s+content=")[^"]*(")/,
    `$1${escapeAttr(meta.description)}$2`,
  );
  html = replaceTag(
    html,
    /(<meta property="og:title" content=")[^"]*(")/,
    `$1${escapeAttr(meta.title)}$2`,
  );
  html = replaceTag(
    html,
    /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
    `$1${escapeAttr(meta.ogDescription)}$2`,
  );
  html = replaceTag(
    html,
    /(<meta property="og:url" content=")[^"]*(")/,
    `$1${escapeAttr(url)}$2`,
  );
  html = replaceTag(
    html,
    /(<meta property="og:locale" content=")[^"]*(")/,
    `$1${locale.ogLocale}$2`,
  );
  html = replaceTag(
    html,
    /(<meta name="twitter:title" content=")[^"]*(")/,
    `$1${escapeAttr(meta.title)}$2`,
  );
  html = replaceTag(
    html,
    /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
    `$1${escapeAttr(meta.ogDescription)}$2`,
  );
  html = replaceTag(
    html,
    /(<link rel="canonical" href=")[^"]*(")/,
    `$1${escapeAttr(url)}$2`,
  );
  const json = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
  html = replaceTag(
    html,
    /<script type="application\/ld\+json" id="structured-data">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="structured-data">${json}</script>`,
  );
  html = replaceAlternates(html, pagePath(page, slug));
  html = replaceLocaleAlternates(html, lang);
  // The index shares the guide template, but it is a list, not an article.
  if (page === 'guides') {
    html = replaceTag(html, /(<meta property="og:type" content=")[^"]*(")/, '$1website$2');
  }
  if (page === 'guide') {
    const image = guideOgImage(slug, lang);
    html = replaceTag(html, /(<meta property="og:image" content=")[^"]*(")/, `$1${image}$2`);
    html = replaceTag(html, /(<meta name="twitter:image" content=")[^"]*(")/, `$1${image}$2`);
  }
  html = replaceTag(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  return html;
}

function outputPath(page, lang, slug) {
  const locale = LOCALES.find((item) => item.code === lang);
  const directory = resolve(dist, locale.prefix);
  if (page === 'guide') return resolve(directory, 'games', slug, 'index.html');
  if (page === 'guides') return resolve(directory, 'games', 'index.html');
  const filename = page === 'privacy' ? 'privacy.html' : 'index.html';
  return resolve(directory, filename);
}

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { render, gameCatalog } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const homeTemplate = await readFile(resolve(dist, 'index.html'), 'utf8');
  const privacyTemplate = await readFile(resolve(dist, 'privacy.html'), 'utf8');
  const guideTemplate = await readFile(resolve(dist, 'game.html'), 'utf8');
  const catalogs = {};

  for (const locale of LOCALES) {
    catalogs[locale.code] = gameCatalog(locale.code);
    for (const page of ['home', 'privacy']) {
      const body = render(page, locale.code);
      const html = applyDocument(page === 'privacy' ? privacyTemplate : homeTemplate, {
        page,
        lang: locale.code,
        body,
        jsonLd: buildJsonLd({
          page,
          lang: locale.code,
          games: catalogs[locale.code],
        }),
      });
      const file = outputPath(page, locale.code);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, html);
    }
    const indexHtml = applyDocument(guideTemplate, {
      page: 'guides',
      lang: locale.code,
      body: render('guides', locale.code),
      jsonLd: buildJsonLd({ page: 'guides', lang: locale.code }),
    });
    const indexFile = outputPath('guides', locale.code);
    await mkdir(dirname(indexFile), { recursive: true });
    await writeFile(indexFile, indexHtml);
    for (const slug of GUIDE_SLUGS) {
      const html = applyDocument(guideTemplate, {
        page: 'guide',
        lang: locale.code,
        slug,
        body: render('guide', locale.code, slug),
        jsonLd: buildJsonLd({ page: 'guide', lang: locale.code, slug }),
      });
      const file = outputPath('guide', locale.code, slug);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, html);
    }
  }
  // The bare template is only an input; the pages live at /games/ and /games/<slug>/.
  await rm(resolve(dist, 'game.html'));

  const today = new Date().toISOString().slice(0, 10);
  const lastmod = {
    home: lastChanged(PAGE_SOURCES.home, today),
    privacy: lastChanged(PAGE_SOURCES.privacy, today),
    [GUIDE_INDEX_PAGE]: lastChanged(PAGE_SOURCES.guides, today),
  };
  for (const slug of GUIDE_SLUGS) {
    lastmod[guidePage(slug)] = lastChanged(guideSources(slug), today);
  }
  await writeFile(resolve(dist, 'sitemap.xml'), buildSitemap(lastmod));
  await writeFile(resolve(dist, 'llms.txt'), buildLlmsText(catalogs));
  console.log(`Prerendered home, privacy, the rules index and ${GUIDE_SLUGS.length} guide page(s) for ${LOCALES.map((item) => item.code).join(', ')}.`);
} finally {
  await vite.close();
}
