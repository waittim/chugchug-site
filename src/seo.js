import { APP_STORE_URL } from './utils/inAppBrowser.js';
import { GUIDES, GUIDE_SLUGS, GUIDE_UI, guideContent, guidePage } from './content/guides.js';
import { HOME_META, PRIVACY_META } from './pageMeta.js';

export const SITE_ORIGIN = 'https://chugchug.app';

export const LOCALES = [
  { code: 'en', htmlLang: 'en', prefix: '', hreflang: 'en', ogLocale: 'en_US' },
  { code: 'zh', htmlLang: 'zh-Hans', prefix: 'zh/', hreflang: 'zh-Hans', ogLocale: 'zh_CN' },
  { code: 'zh-Hant', htmlLang: 'zh-Hant', prefix: 'zh-Hant/', hreflang: 'zh-Hant', ogLocale: 'zh_TW' },
  { code: 'ja', htmlLang: 'ja', prefix: 'ja/', hreflang: 'ja', ogLocale: 'ja_JP' },
];

export { HOME_META, PRIVACY_META };

const GUIDE_COUNT = GUIDE_SLUGS.length;

// The /games/ index of every rules guide.
export const GUIDE_INDEX_META = {
  en: {
    title: `Party Game Rules: How to Play ${GUIDE_COUNT} Games | ChugChug`,
    description: `How to play ${GUIDE_COUNT} party games, including Undercover, Perudo, Truth or Dare and Kings Cup. Find rules, examples, tips and step-by-step instructions for ChugChug.`,
    ogDescription: `Rules, tips and examples for ${GUIDE_COUNT} party games, plus instructions for playing in ChugChug.`,
  },
  zh: {
    title: `聚会游戏规则大全：${GUIDE_COUNT} 款游戏怎么玩 | 吨吨吨`,
    description: `谁是卧底、大话骰、真心话大冒险、小姐牌等 ${GUIDE_COUNT} 款聚会游戏怎么玩？查看游戏规则、示例、技巧和常见问题，跟着截图学会用吨吨吨开局。`,
    ogDescription: `${GUIDE_COUNT} 款聚会游戏的规则、示例、技巧和常见问题，附吨吨吨操作步骤。`,
  },
  'zh-Hant': {
    title: `派對遊戲規則大全：${GUIDE_COUNT} 款遊戲怎麼玩 | ChugChug`,
    description: `誰是臥底、吹牛骰子、真心話大冒險、小姐牌等 ${GUIDE_COUNT} 款派對遊戲怎麼玩？查看遊戲規則、範例、技巧和常見問題，跟著截圖學會用 ChugChug 開始遊戲。`,
    ogDescription: `${GUIDE_COUNT} 款派對遊戲的規則、範例、技巧和常見問題，附 ChugChug 操作步驟。`,
  },
  ja: {
    title: `パーティーゲームのルール一覧：${GUIDE_COUNT}種類の遊び方 | ChugChug`,
    description: `ワードウルフ、ライアーズダイス、王様ゲーム、キングスカップなど、${GUIDE_COUNT}種類のパーティーゲームのルールとコツを紹介。ChugChugでの遊び方も画面例を使って解説します。`,
    ogDescription: `${GUIDE_COUNT}種類のパーティーゲームのルール、コツ、よくある質問とChugChugでの遊び方。`,
  },
};

export const GUIDE_INDEX_PAGE = 'games/';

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
        datePublished: guide.published ?? guide.updated,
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
          { '@type': 'ListItem', position: 2, name: ui.kicker, item: pageUrl(GUIDE_INDEX_PAGE, lang) },
          { '@type': 'ListItem', position: 3, name: content.name, item: url },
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

function buildGuideIndexJsonLd(lang, website) {
  const meta = GUIDE_INDEX_META[lang] || GUIDE_INDEX_META.en;
  const ui = GUIDE_UI[lang] || GUIDE_UI.en;
  const url = pageUrl(GUIDE_INDEX_PAGE, lang);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: meta.title,
        description: meta.description,
        url,
        inLanguage: localeByCode(lang).htmlLang,
        isPartOf: website,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: GUIDE_SLUGS.map((slug, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: guideContent(slug, lang).name,
            url: pageUrl(guidePage(slug), lang),
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.breadcrumb_home, item: pageUrl('', lang) },
          { '@type': 'ListItem', position: 2, name: ui.kicker, item: url },
        ],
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
  if (page === 'guides') return buildGuideIndexJsonLd(lang, website);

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
        sameAs: [APP_STORE_URL],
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
        name: { zh: '游戏', 'zh-Hant': '遊戲', ja: 'ゲーム' }[lang] || 'Games',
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
    `- [日本語](${pageUrl('', 'ja')}): 日本語のホームページ。`,
    `- [Privacy policy](${pageUrl('privacy.html', 'en')}): local network use for nearby play and no developer data collection from the app.`,
    `- [隐私政策](${pageUrl('privacy.html', 'zh')})`,
    `- [隱私政策](${pageUrl('privacy.html', 'zh-Hant')})`,
    `- [プライバシーポリシー](${pageUrl('privacy.html', 'ja')})`,
    '',
    '## Game rules guides',
    '',
    ...LOCALES.map((locale) => (
      `- [${(GUIDE_UI[locale.code] || GUIDE_UI.en).index_title}](${pageUrl(GUIDE_INDEX_PAGE, locale.code)}): ${GUIDE_INDEX_META[locale.code].ogDescription}`
    )),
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

// lastmod: { home, privacy, 'games/', 'games/<slug>/': 'YYYY-MM-DD' }, or one date for every page.
export function buildSitemap(lastmod) {
  const pages = ['', 'privacy.html', GUIDE_INDEX_PAGE, ...GUIDE_SLUGS.map(guidePage)];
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
