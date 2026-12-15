import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './AppGlass.jsx';
import PrivacyPage from './privacy.jsx';
import GuidePage from './game.jsx';
import GuideIndexPage from './guideIndex.jsx';
import { GAMES } from './content/games.jsx';
import { GUIDES } from './content/guides.js';

export function render(page, lang, slug) {
  if (page === 'guide') return renderToString(<GuidePage initialLang={lang} slug={slug} guide={GUIDES[slug]} />);
  if (page === 'guides') return renderToString(<GuideIndexPage initialLang={lang} />);
  const tree = page === 'privacy'
    ? <PrivacyPage initialLang={lang} />
    : <App initialLang={lang} />;
  return renderToString(tree);
}

export function gameCatalog(lang) {
  return GAMES.map((game) => ({
    name: game.name[lang] || game.name.en,
    tagline: game.tagline?.[lang] || game.tagline?.en || '',
  }));
}
