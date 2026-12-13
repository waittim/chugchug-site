import { APP_STORE_URL } from './utils/inAppBrowser.js';
import { GUIDES, GUIDE_SLUGS, GUIDE_UI, guideContent, guidePage } from './content/guides.js';

export const SITE_ORIGIN = 'https://chugchug.app';

export const LOCALES = [
  { code: 'en', htmlLang: 'en', prefix: '', hreflang: 'en', ogLocale: 'en_US' },
  { code: 'zh', htmlLang: 'zh-Hans', prefix: 'zh/', hreflang: 'zh-Hans', ogLocale: 'zh_CN' },
  { code: 'zh-Hant', htmlLang: 'zh-Hant', prefix: 'zh-Hant/', hreflang: 'zh-Hant', ogLocale: 'zh_TW' },
];

export const HOME_META = {
  en: {
    title: 'ChugChug - Offline Party Games App for iPhone & iPad',
    description: 'ChugChug brings 14 offline party games to iPhone and iPad, with local multiplayer for selected games and TV casting.',
    ogDescription: '14 offline party games, local multiplayer for selected games, and TV casting.',
  },
  zh: {
    title: '吨吨吨 - 聚会派对游戏 App（iPhone / iPad）',
    description: '吨吨吨（ChugChug）为 iPhone 和 iPad 提供 14 款离线聚会游戏，支持电视投屏，部分玩法支持附近联机。',
    ogDescription: '14 款离线聚会游戏，支持电视投屏，部分玩法支持附近联机。',
  },
  'zh-Hant': {
    title: 'ChugChug - 派對聚會遊戲 App（iPhone / iPad）',
    description: 'ChugChug 為 iPhone 和 iPad 提供 14 款離線派對遊戲，支援電視投放，部分玩法支援附近連線。',
    ogDescription: '14 款離線派對遊戲，支援電視投放，部分玩法支援附近連線。',
  },
};

export const PRIVACY_META = {
  en: {
    title: 'Privacy Policy - ChugChug',
    description: 'Privacy policy for ChugChug, an offline party game app. No account required. The developer does not collect data from the app.',
    ogDescription: 'Privacy policy for ChugChug, an offline party game app.',
  },
  zh: {
    title: '隐私政策 - 吨吨吨',
    description: '离线聚会游戏 App 吨吨吨（ChugChug）的隐私政策。无需账号，开发者不从 App 收集数据。',
    ogDescription: '离线聚会游戏 App 吨吨吨（ChugChug）的隐私政策。',
  },
  'zh-Hant': {
    title: '隱私政策 - ChugChug',
    description: '離線派對遊戲 App ChugChug 的隱私政策。無需帳號，開發者不會從 App 收集資料。',
    ogDescription: '離線派對遊戲 App ChugChug 的隱私政策。',
  },
};

export function guideMeta(slug, lang) {
  return guideContent(slug, lang).meta;
}

// Per-language share image made by scripts/guide-og.py.
export function guideOgImage(slug, lang) {
  return `${SITE_ORIGIN}/og/guides/${slug}-${localeByCode(lang).code}.jpg`;
}

export function localeByCode(code) {
  return LOCALES.find((item) => item.code === code) || LOCALES[0];
}

export function pageUrl(page, code) {
  const locale = localeByCode(code);
  const suffix = page ? String(page).replace(/^\//, '') : '';
  const path = `/${locale.prefix}${suffix}`.replace(/\/{2,}/g, '/');
  return path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;
}

function buildGuideJsonLd(slug, lang, website) {
  const guide = GUIDES[slug];
  const content = guideContent(slug, lang);
  const ui = GUIDE_UI[lang] || GUIDE_UI.en;
  const locale = localeByCode(lang);
  const url = pageUrl(guidePage(slug), lang);
  const brand = { '@type': 'Organization', name: 'ChugChug', url: `${SITE_ORIGIN}/` };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: content.h1,
        name: content.meta.title,
        description: content.meta.description,
        url,
        mainEntityOfPage: url,
        inLanguage: locale.htmlLang,
        datePublished: guide.updated,
        dateModified: guide.updated,
        image: guideOgImage(slug, lang),
        author: brand,
        publisher: brand,
        about: {
          '@type': 'Game',
          name: content.name,
          alternateName: guide.alternateNames,
        },
        isPartOf: website,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.breadcrumb_home, item: pageUrl('', lang) },
          { '@type': 'ListItem', position: 2, name: content.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: content.faq.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
}

export function buildJsonLd({ page, lang, games = [], slug }) {
  const meta = (page === 'privacy' ? PRIVACY_META : HOME_META)[lang] || HOME_META.en;
  const locale = localeByCode(lang);
  const url = pageUrl(page === 'privacy' ? 'privacy.html' : '', lang);
  const website = {
    '@type': 'WebSite',
    name: 'ChugChug',
    url: `${SITE_ORIGIN}/`,
  };

  if (page === 'guide') return buildGuideJsonLd(slug, lang, website);

  if (page === 'privacy') {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: meta.title,
      description: meta.description,
      url,
      inLanguage: locale.htmlLang,
      isPartOf: website,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MobileApplication',
        name: lang === 'zh' ? '吨吨吨' : 'ChugChug',
        alternateName: ['ChugChug', '吨吨吨', '噸噸噸'],
        operatingSystem: 'iOS',
        applicationCategory: 'GameApplication',
        url,
        installUrl: APP_STORE_URL,
        downloadUrl: APP_STORE_URL,
        offers: {
          '@type': 'Offer',
          price: 0,
          priceCurrency: 'USD',
        },
        image: `${SITE_ORIGIN}/og-image.jpg`,
        description: meta.description,
        inLanguage: locale.htmlLang,
        featureList: games.map((game) => game.name),
        isPartOf: website,
      },
      {
        '@type': 'ItemList',
        name: lang === 'zh' ? '游戏' : lang === 'zh-Hant' ? '遊戲' : 'Games',
        itemListElement: games.map((game, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: game.name,
          description: game.tagline,
        })),
      },
    ],
  };
}

export function buildLlmsText(catalogs) {
  const en = catalogs.en || [];
  const lines = [
    '# ChugChug',
    '',
    `> ChugChug (吨吨吨) brings ${en.length} offline party games to iPhone and iPad, with TV casting and local multiplayer for selected games. Rules and props are built in. The app has no ads and requires no account.`,
    '',
    `App Store: ${APP_STORE_URL}`,
    '',
    'Supported multiplayer games connect nearby devices over the local network without internet access.',
    '',
    '## Pages',
    '',
    `- [English home](${pageUrl('', 'en')}): product overview, screenshots, and the game catalog.`,
    `- [简体中文](${pageUrl('', 'zh')}): 吨吨吨首页。`,
    `- [繁體中文](${pageUrl('', 'zh-Hant')}): 繁體中文首頁。`,
    `- [Privacy policy](${pageUrl('privacy.html', 'en')}): local network use for nearby play and no developer data collection from the app.`,
    `- [隐私政策](${pageUrl('privacy.html', 'zh')})`,
    `- [隱私政策](${pageUrl('privacy.html', 'zh-Hant')})`,
    '',
    '## Game rules guides',
    '',
    ...GUIDE_SLUGS.flatMap((slug) => LOCALES.map((locale) => {
      const content = guideContent(slug, locale.code);
      return `- [${content.h1}](${pageUrl(guidePage(slug), locale.code)}): ${content.meta.ogDescription}`;
    })),
    '',
    '## Games',
    '',
    ...en.map((game) => `- ${game.name}: ${game.tagline}`),
    '',
  ];
  return lines.join('\n');
}

// lastmod: { home, privacy, 'games/<slug>/': 'YYYY-MM-DD' }, or one date for every page.
export function buildSitemap(lastmod) {
  const pages = ['', 'privacy.html', ...GUIDE_SLUGS.map(guidePage)];
  const lastmodFor = (page) => {
    if (typeof lastmod === 'string') return lastmod;
    if (lastmod[page]) return lastmod[page];
    return lastmod[page === 'privacy.html' ? 'privacy' : 'home'];
  };
  const urls = pages.flatMap((page) => LOCALES.map((locale) => ({ page, locale })));
  const body = urls.map(({ page, locale }) => {
    const loc = pageUrl(page, locale.code);
    const alternates = LOCALES.map((item) => (
      `    <xhtml:link rel="alternate" hreflang="${item.hreflang}" href="${pageUrl(page, item.code)}" />`
    )).join('\n');
    const xDefault = `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(page, 'en')}" />`;
    return [
      '  <url>',
      `    <loc>${loc}</loc>`,
      `    <lastmod>${lastmodFor(page)}</lastmod>`,
      alternates,
      xDefault,
      '  </url>',
    ].join('\n');
  }).join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    body,
    '</urlset>',
    '',
  ].join('\n');
}
