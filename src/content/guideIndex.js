// What the /games/ index shows for each guide: its name, one-line summary, and the
// players and length facts. vite.config.js turns this into the virtual:guide-index
// module at build time, so the index page never downloads the guides' full text.

import { GUIDES, GUIDE_SLUGS, GUIDE_UI } from './guides.js';

// Facts run: players, what you need, length, then one more.
const PLAYERS = 0;
const LENGTH = 2;

export function buildGuideIndex() {
  return GUIDE_SLUGS.map((slug) => {
    const guide = GUIDES[slug];
    const entry = { slug, gameId: guide.gameId };
    for (const lang of Object.keys(GUIDE_UI)) {
      const { name, summary, facts } = guide[lang];
      if (!summary) throw new Error(`The ${slug} guide has no ${lang} summary.`);
      entry[lang] = { name, summary, facts: [facts[PLAYERS], facts[LENGTH]] };
    }
    return entry;
  });
}
