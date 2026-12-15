// Games that have a rules guide at /games/<slug>/, keyed by their game id in games.jsx.
// Kept apart from guides.js so the home page can link to the guides without loading their
// text. A slug is the name people search for ("truth-or-dare"), so it can differ from the id.
// In the app's game order (games.jsx): the /games/ index and every guide's list of
// other guides follow it.
export const GUIDE_SLUG_BY_GAME = {
  undercover: 'undercover',
  poker: 'card-drinking-games',
  six: 'six-out-one-pass',
  lucky: 'dice-poker',
  perudo: 'perudo',
  truth: 'truth-or-dare',
  king: 'kings-game',
  charades: 'charades',
  execution: 'most-likely-to',
  wavelength: 'wavelength',
  aron36: '36-questions',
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
