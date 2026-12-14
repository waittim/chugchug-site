// Games that have a rules guide at /games/<slug>/, keyed by their game id in games.jsx.
// Kept apart from guides.js so the home page can link to the guides without loading their
// text. A slug is the name people search for ("truth-or-dare"), so it can differ from the id.
export const GUIDE_SLUG_BY_GAME = {
  undercover: 'undercover',
  perudo: 'perudo',
  truth: 'truth-or-dare',
  king: 'kings-game',
  execution: 'most-likely-to',
  charades: 'charades',
  aron36: '36-questions',
  six: 'six-out-one-pass',
  lucky: 'dice-poker',
  wavelength: 'wavelength',
  poker: 'card-drinking-games',
};

export const GUIDE_SLUGS = Object.values(GUIDE_SLUG_BY_GAME);

const GAME_BY_GUIDE_SLUG = Object.fromEntries(
  Object.entries(GUIDE_SLUG_BY_GAME).map(([gameId, slug]) => [slug, gameId]),
);

export function guideGameId(slug) {
  return GAME_BY_GUIDE_SLUG[slug];
}

export function guidePage(slug) {
  return `games/${slug}/`;
}
