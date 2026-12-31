import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ArrowLeft, ChevronDown, ListOrdered } from 'lucide-react';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import AmbientLights from './components/AmbientLights.jsx';
import StoreButton from './components/StoreButton.jsx';
import AppStoreQRCode from './components/AppStoreQRCode.jsx';
import InAppGuideModal from './components/InAppGuideModal.jsx';
import { SUPPORT_EMAIL } from './contact.js';
import { GUIDE_SLUGS, guideGameId, guidePage } from './content/guideSlugs.js';
import { GUIDE_UI } from './content/guideUi.js';
import { GAMES } from './content/games.jsx';
import { HOME_COPY } from './content/home.js';
import { getInitialLang, getLanguageHref, getLocalizedPath } from './i18n.js';
import { APP_STORE_URL, ITMS_APP_STORE_URL, isInAppBrowser } from './utils/inAppBrowser.js';
import './nunito-font.css';
import './index.css';

const DATE_LOCALE = { en: 'en-US', zh: 'zh-CN', 'zh-Hant': 'zh-TW', ja: 'ja-JP' };
// Phones skip the hero picture (the same screen is in the steps), so it never downloads there.
const BLANK_IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const DESKTOP_MEDIA = '(min-width: 761px)';

const slugFromPath = () => {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/\/games\/([a-z0-9-]+)\/?$/);
  return match && GUIDE_SLUGS.includes(match[1]) ? match[1] : null;
};

// One chunk per guide, so a page downloads only its own game's text.
const GUIDE_LOADERS = import.meta.glob('./content/guides/*.js');

const gameName = (id, lang) => {
  const game = GAMES.find((item) => item.id === id);
  return game ? game.name[lang] ?? game.name.en : id;
};

const formatDate = (iso, lang) =>
  new Intl.DateTimeFormat(DATE_LOCALE[lang] || 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));

// "大话骰规则：怎么玩…" → gold game name + rest on the first line, the question below.
// The separator stays in the text for search engines and screen readers.
const splitTitle = (title, name) => {
  const match = title.match(/^(.+?)(：|: )(.+)$/);
  const main = match ? match[1] : title;
  const accent = main.startsWith(name) ? name : '';
  return { accent, rest: main.slice(accent.length), separator: match?.[2] ?? '', sub: match?.[3] ?? '' };
};

// "用吨吨吨玩大话骰：…" → the app's name in the brand gold, the rest unchanged.
const withBrand = (text, name) => {
  const at = text.indexOf(name);
  if (at < 0) return text;
  return [text.slice(0, at), <span key="brand" className="guide-brand">{name}</span>, text.slice(at + name.length)];
};

// Jumps down to the app step that shows this screen.
const StepLink = ({ shot, label, onClick }) => shot && label && (
  <>
    {' '}
    <a href={`#step-${shot}`} onClick={onClick}>
      {label}
      <span aria-hidden="true"> ↓</span>
    </a>
  </>
);

const Blocks = ({ blocks, exampleLink, onAppLink }) => blocks.map((block, index) => {
  if (block.ol) return <ol key={index}>{block.ol.map((item) => <li key={item}>{item}</li>)}</ol>;
  if (block.ul) return <ul key={index}>{block.ul.map((item) => <li key={item}>{item}</li>)}</ul>;
  if (block.h3) return <h3 key={index} className="guide-subhead">{block.h3}</h3>;
  if (block.table) {
    return (
      <table key={index} className="guide-table">
        <thead>
          <tr>{block.table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {block.table.rows.map(([label, name, text]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>
                <strong>{name}</strong> <span>{text}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (block.example) {
    return (
      <p key={index} className="guide-example">
        {block.example}
        <StepLink shot={block.shot} label={exampleLink} onClick={onAppLink} />
      </p>
    );
  }
  return (
    <p key={index}>
      {block.p}
      <StepLink shot={block.shot} label={exampleLink} onClick={onAppLink} />
    </p>
  );
});

const Section = ({ section, exampleLink, onAppLink }) => (
  <section id={section.id} className="guide-section">
    <h2>{section.title}</h2>
    <Blocks blocks={section.blocks} exampleLink={exampleLink} onAppLink={onAppLink} />
  </section>
);

// Screens are 480×1041; landscape games (the app turns its UI sideways) are 1041×480.
const Shot = ({ base, shot, alt, hero = false, landscape = false }) => (
  <picture>
    <source media={hero ? DESKTOP_MEDIA : undefined} srcSet={`${base}${shot}.webp`} type="image/webp" />
    {hero && <source media={DESKTOP_MEDIA} srcSet={`${base}${shot}.jpg`} />}
    <img
      src={hero ? BLANK_IMAGE : `${base}${shot}.jpg`}
      alt={alt}
      width={landscape ? '1041' : '480'}
      height={landscape ? '480' : '1041'}
      loading={hero ? 'eager' : 'lazy'}
      decoding="async"
      {...(hero ? { fetchpriority: 'high' } : {})}
    />
  </picture>
);

// Highlight the section being read in the contents list.
function useReadingPosition(ids, tocRef) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const toc = tocRef.current;
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean).reverse();
    let frame = 0;
    const update = () => {
      frame = 0;
      // Read just below the anchor landing point, even in short landscape windows.
      const offset = parseFloat(getComputedStyle(toc).scrollMarginTop);
      const line = offset + Math.min(72, window.innerHeight * 0.08);
      const current = sections.find((section) => section.getBoundingClientRect().top <= line);
      if (current) setActiveId(current.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids, tocRef]);

  useEffect(() => {
    // Scroll only the sticky list. Scrolling the document would undo the anchor jump.
    const toc = tocRef.current;
    const item = toc.querySelector('a[aria-current]')?.parentElement;
    if (!item || toc.scrollHeight <= toc.clientHeight || toc.contains(document.activeElement)) return;
    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;
    if (top < toc.scrollTop) toc.scrollTop = top;
    else if (bottom > toc.scrollTop + toc.clientHeight) toc.scrollTop = bottom - toc.clientHeight;
  }, [activeId, tocRef]);

  return activeId;
}

const GuidePage = ({ initialLang, slug, guide }) => {
  const [lang] = useState(() => initialLang || getInitialLang());
  const [showInAppGuide, setShowInAppGuide] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const tocRef = useRef(null);

  const ui = GUIDE_UI[lang] || GUIDE_UI.en;
  const home = HOME_COPY[lang] ?? HOME_COPY.en;
  const content = guide[lang] || guide.en;
  const otherGuides = GUIDE_SLUGS.filter((item) => item !== slug);
  const brand = lang === 'zh' ? '吨吨吨 · ChugChug' : 'ChugChug';
  const appName = lang === 'zh' ? '吨吨吨' : 'ChugChug';
  const homePath = getLocalizedPath('', lang);
  const shotBase = `${import.meta.env.BASE_URL}screenshot/guides/${slug}/${guide.shotDir[lang] || 'en'}/`;
  // A game with two ways to play (one shared phone, or one phone each) lists its steps in
  // groups; any other game has a single, untitled list.
  const stepGroups = content.app.groups || [{ steps: content.app.steps }];
  const steps = stepGroups.flatMap((group) => group.steps);
  const heroStep = steps.find((step) => step.shot === guide.heroShot) || steps[steps.length - 1];
  const title = splitTitle(content.h1, content.titleAccent ?? content.name);
  // Rules first; how to play it in the app comes after the tips, then the FAQ.
  const contents = [...content.sections, content.app, { id: 'faq', title: ui.faq_title }];
  const [contentIds] = useState(() => contents.map((item) => item.id));
  const activeId = useReadingPosition(contentIds, tocRef);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = content.meta.title;
  }, [content]);

  const track = (event, params) => {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', event, {
      event_label: `guide_${slug}`,
      language: lang,
      transport_type: 'beacon',
      ...params,
    });
  };

  // A jump from the rules down to the app steps. placement: hero, or the section's id.
  const trackAppLink = (placement) => () => track('app_intro_click', { event_category: 'navigation', placement });

  // placement says which button was used: hero or end.
  const downloadHandler = (placement) => (event) => {
    track('app_store_click', { event_category: 'outbound', placement, link_url: APP_STORE_URL });
    if (isInAppBrowser()) {
      event?.preventDefault?.();
      setShowInAppGuide(true);
      try {
        window.location.href = ITMS_APP_STORE_URL;
      } catch (_) {}
    }
  };

  const storeButton = (placement) => (
    <StoreButton label={ui.store_label} lead={ui.store_lead} onClick={downloadHandler(placement)} />
  );

  const openContents = () => {
    // The first link cannot receive focus until the collapsed list is visible.
    flushSync(() => setTocOpen(true));
    tocRef.current?.scrollIntoView({ block: 'start' });
    tocRef.current?.querySelector('a')?.focus({ preventScroll: true });
  };

  return (
    <div className="privacy-shell guide-shell">
      <a href="#guide-content" className="skip-link">
        {ui.a11y_skip}
      </a>

      <AmbientLights variant="privacy" />

      <SiteHeader brand={brand} brandHref={homePath} navLabel={ui.a11y_nav} className="privacy-nav">
        <button type="button" className="guide-toc-jump" aria-controls="guide-toc-list" onClick={openContents}>
          <ListOrdered size={17} aria-hidden="true" />
          <span>{ui.contents_short}</span>
        </button>
        <a href={homePath} className="privacy-back glass-pill" aria-label={ui.back}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span className="privacy-back__label">{ui.back}</span>
        </a>
      </SiteHeader>

      <main className={`guide-main${guide.landscape ? ' guide-main--landscape' : ''}`} id="guide-content">
        <header className="guide-hero">
          <div className="guide-hero__text">
            <nav className="guide-breadcrumb" aria-label={ui.a11y_breadcrumb}>
              <a href={homePath}>{ui.breadcrumb_home}</a>
              <span aria-hidden="true">/</span>
              <a href={getLocalizedPath('games/', lang)}>{ui.kicker}</a>
            </nav>
            <h1 className="guide-title">
              <span className="guide-title__main">
                {title.accent && <span className="guide-title__accent">{title.accent}</span>}
                {title.rest && <span>{title.rest}</span>}
              </span>
              {title.sub && (
                <>
                  <span className="guide-sr">{title.separator}</span>
                  <span className="guide-title__sub">{title.sub}</span>
                </>
              )}
            </h1>
            <span className="hero-rule" aria-hidden="true" />
            <p className="guide-lead">{content.lead}</p>
            <p className="guide-updated">
              {ui.updated} <time dateTime={guide.updated}>{formatDate(guide.updated, lang)}</time>
            </p>
            <div className="guide-hero__cta">
              <p className="guide-hook">
                <strong>{content.hook}</strong>{' '}
                <a href={`#${content.app.id}`} onClick={trackAppLink('hero')}>
                  {ui.see_how}
                  <span aria-hidden="true"> ↓</span>
                </a>
              </p>
              <div className="guide-hero__actions">
                {storeButton('hero')}
                <p>{ui.free_note}</p>
              </div>
            </div>
          </div>

          <figure className="guide-hero__shot">
            <Shot base={shotBase} shot={heroStep.shot} alt={`${content.name}: ${heroStep.title}`} hero landscape={guide.landscape} />
          </figure>
        </header>

        <section className="guide-facts" aria-labelledby="guide-facts-title">
          <h2 id="guide-facts-title" className="guide-sr">{ui.facts_label}</h2>
          <dl>
            {content.facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="guide-layout">
          <nav
            ref={tocRef}
            className={`guide-toc${tocOpen ? ' is-open' : ''}`}
            aria-label={ui.contents}
          >
            <p className="guide-toc__label">{ui.contents}</p>
            <button
              type="button"
              className="guide-toc__toggle"
              aria-expanded={tocOpen}
              aria-controls="guide-toc-list"
              onClick={() => setTocOpen((open) => !open)}
            >
              <span>{ui.contents}</span>
              <ChevronDown size={18} aria-hidden="true" />
            </button>
            <ol id="guide-toc-list">
              {contents.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={activeId === item.id ? 'location' : undefined}
                    onClick={() => setTocOpen(false)}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="guide-body">
            {content.sections.map((section) => (
              <Section
                key={section.id}
                section={section}
                exampleLink={ui.example_shot}
                onAppLink={trackAppLink(section.id)}
              />
            ))}

            <section id={content.app.id} className="guide-section guide-app">
              <h2>{withBrand(content.app.title, appName)}</h2>
              <p>{content.app.intro}</p>
              {stepGroups.map((group) => {
                // Under a group title the step titles drop a level, to keep the outline.
                const StepHeading = group.title ? 'h4' : 'h3';
                return (
                  <div className="guide-app__group" key={group.steps[0].shot}>
                    {group.title && <h3 className="guide-app__group-title">{group.title}</h3>}
                    {group.intro && <p>{group.intro}</p>}
                    <p className="guide-steps__hint" aria-hidden="true">
                      {ui.swipe_hint.replace('{n}', String(group.steps.length))}
                    </p>
                    {/* Focusable so keyboard users can scroll the swipe row on phones. */}
                    <ol className="guide-steps" tabIndex={0} aria-label={group.title || ui.steps_label}>
                      {group.steps.map((step, index) => {
                        // A sideways game can still show some upright screens (its menus).
                        const upright = guide.landscape && guide.portraitShots?.includes(step.shot);
                        return (
                        <li className={`guide-step${upright ? ' guide-step--portrait' : ''}`} id={`step-${step.shot}`} key={step.shot}>
                          <div className="guide-step__shot">
                            <Shot base={shotBase} shot={step.shot} alt={`${content.name}: ${step.title}`} landscape={guide.landscape && !upright} />
                          </div>
                          <div className="guide-step__copy">
                            <span className="guide-step__num" aria-hidden="true">{index + 1}</span>
                            <StepHeading>{step.title}</StepHeading>
                            <p>{step.body}</p>
                          </div>
                        </li>
                        );
                      })}
                    </ol>
                  </div>
                );
              })}
              <p className="guide-note">{content.app.note}</p>
            </section>

            <section id="faq" className="guide-section guide-faq">
              <h2>{ui.faq_title}</h2>
              {content.faq.map(([question, answer]) => (
                <div className="guide-faq__item" key={question}>
                  <h3>{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </section>

            {otherGuides.length > 0 && (
              <nav className="guide-section guide-more" aria-labelledby="guide-more-title">
                <h2 id="guide-more-title">{ui.more_title}</h2>
                <ul>
                  {otherGuides.map((item) => (
                    <li key={item}>
                      <a href={getLocalizedPath(guidePage(item), lang)}>
                        {gameName(guideGameId(item), lang)}
                        <span aria-hidden="true"> →</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>

        <section className="guide-cta download-card" aria-labelledby="guide-cta-title">
          <h2 id="guide-cta-title">{content.cta.title}</h2>
          <p className="download-card__lead">{content.cta.body}</p>
          <div className="download-actions">
            {storeButton('end')}
            <AppStoreQRCode label={home.qr_prompt} />
          </div>
          <ul className="download-facts">
            <li>{home.free_download}</li>
            <li>{home.feat_ios}</li>
            <li>{home.feat_ads}</li>
            <li>{home.feat_no_account}</li>
          </ul>
        </section>
      </main>

      <SiteFooter
        lang={lang}
        brand={brand}
        footerLabel={ui.a11y_footer}
        languageLabel={ui.a11y_language}
        languageHref={(code) => getLanguageHref(guidePage(slug), code)}
        links={[
          { href: homePath, label: ui.back },
          { href: getLocalizedPath('games/', lang), label: ui.footer_rules },
          { href: getLocalizedPath('privacy.html', lang), label: ui.footer_privacy },
          { href: `mailto:${SUPPORT_EMAIL}`, label: ui.footer_contact },
        ]}
      />

      <InAppGuideModal
        isOpen={showInAppGuide}
        onClose={() => setShowInAppGuide(false)}
        currentText={home}
      />
    </div>
  );
};

export default GuidePage;

const isIndexPath = () =>
  typeof window !== 'undefined' && /\/games\/?$/.test(window.location.pathname);

const mount = (container, tree) => {
  const strict = <React.StrictMode>{tree}</React.StrictMode>;
  if (container.hasChildNodes()) hydrateRoot(container, strict);
  else createRoot(container).render(strict);
};

// The same template serves the /games/ index; it loads its own chunk.
if (typeof document !== 'undefined') {
  const container = document.getElementById('root');
  const slug = slugFromPath();
  const load = slug && GUIDE_LOADERS[`./content/guides/${slug}.js`];
  if (container && load) {
    load().then(({ default: guide }) => mount(container, <GuidePage slug={slug} guide={guide} />));
  } else if (container && isIndexPath()) {
    import('./guideIndex.jsx').then(({ default: GuideIndexPage }) => mount(container, <GuideIndexPage />));
  }
}
