// Games that have a rules guide at /games/<slug>/. Kept apart from guides.js so the
// home page can link to the guides without loading their text. Slugs match game ids
// in games.jsx.
export const GUIDE_SLUGS = ['perudo'];

export function guidePage(slug) {
  return `games/${slug}/`;
}
