// Long-form game guides served at /games/<slug>/ (and /zh/…, /zh-Hant/…).
// Plain data, so the prerender script can import it in Node. Each guide lives in
// guides/<slug>.js; the browser loads only the one it shows (see game.jsx).
//
// A guide: { updated, gameId, alternateNames, shotDir, heroShot, landscape?, en, zh, 'zh-Hant' }.
// `landscape` marks games whose app UI runs sideways; their screenshots are 1041×480.
// Per language: name, meta, h1, lead, hook, facts, sections, app, faq, cta.
// Section blocks: { p }, { ol: [] }, { ul: [] }, { example, shot? } (shot links to that app step).
// App: { id, title, intro, steps, note } or, for a game with two ways to play,
// { id, title, intro, groups: [{ title, intro?, steps }], note }.
// App steps reference screenshots in public/screenshot/guides/<slug>/<dir>/<shot>.{webp,jpg},
// captured from the app's own UI-test fixtures.

import { GUIDE_SLUGS, guideGameId, guidePage } from './guideSlugs.js';
import { GUIDE_UI } from './guideUi.js';
import undercover from './guides/undercover.js';
import perudo from './guides/perudo.js';
import truthOrDare from './guides/truth-or-dare.js';
import kingsGame from './guides/kings-game.js';

export { GUIDE_SLUGS, GUIDE_UI, guidePage };

export const GUIDES = {
  undercover,
  perudo,
  'truth-or-dare': truthOrDare,
  'kings-game': kingsGame,
};

// The home page links guides from guideSlugs.js without loading their text: keep both lists equal.
const missing = GUIDE_SLUGS.filter((slug) => !GUIDES[slug]);
const unlisted = Object.keys(GUIDES).filter((slug) => !GUIDE_SLUGS.includes(slug));
const mismatched = GUIDE_SLUGS.filter((slug) => GUIDES[slug] && GUIDES[slug].gameId !== guideGameId(slug));
if (missing.length || unlisted.length || mismatched.length) {
  throw new Error(
    `guideSlugs.js and guides.js disagree: missing ${missing}, unlisted ${unlisted}, wrong gameId ${mismatched}`,
  );
}

export function guideContent(slug, lang) {
  const guide = GUIDES[slug];
  if (!guide) return null;
  return guide[lang] || guide.en;
}
