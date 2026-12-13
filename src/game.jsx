import React, { useEffect, useRef, useState } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ArrowLeft, ChevronDown, X } from 'lucide-react';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import AmbientLights from './components/AmbientLights.jsx';
import StoreButton from './components/StoreButton.jsx';
import InAppGuideModal from './components/InAppGuideModal.jsx';
import { SUPPORT_EMAIL } from './contact.js';
import { GUIDES, GUIDE_UI, guideContent, guidePage } from './content/guides.js';
import { HOME_COPY } from './content/home.js';
import { getInitialLang, getLanguageHref, getLocalizedPath } from './i18n.js';
import { APP_STORE_URL, ITMS_APP_STORE_URL, isInAppBrowser } from './utils/inAppBrowser.js';
import './nunito-font.css';
import './index.css';

const slugFromPath = () => {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(/\/games\/([a-z0-9-]+)\/?$/);
  return match && GUIDES[match[1]] ? match[1] : null;
};

const Blocks = ({ blocks }) => blocks.map((block, index) => {
  if (block.ol) return <ol key={index}>{block.ol.map((item) => <li key={item}>{item}</li>)}</ol>;
  if (block.ul) return <ul key={index}>{block.ul.map((item) => <li key={item}>{item}</li>)}</ul>;
  if (block.example) return <p key={index} className="guide-example">{block.example}</p>;
  return <p key={index}>{block.p}</p>;
});

const Section = ({ section }) => (
  <article id={section.id} className="privacy-card">
    <h2>{section.title}</h2>
    <Blocks blocks={section.blocks} />
  </article>
);

const Shot = ({ base, shot, alt, eager = false }) => (
  <picture>
    <source srcSet={`${base}${shot}.webp`} type="image/webp" />
    <img
      src={`${base}${shot}.jpg`}
      alt={alt}
      width="480"
      height="1041"
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
    />
  </picture>
);

// Phone-only download bar: shows once the hero button has scrolled away and hides
// again when the closing call to action comes into view.
function useStickyBar(heroRef, endRef) {
  const [heroGone, setHeroGone] = useState(false);
  const [endReached, setEndReached] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const above = entry.boundingClientRect.top < 0;
        if (entry.target === heroRef.current) setHeroGone(!entry.isIntersecting && above);
        if (entry.target === endRef.current) setEndReached(entry.isIntersecting || above);
      });
    });
    if (heroRef.current) observer.observe(heroRef.current);
    if (endRef.current) observer.observe(endRef.current);
    return () => observer.disconnect();
  }, [heroRef, endRef]);

  return heroGone && !endReached;
}

const GuidePage = ({ initialLang, initialSlug } = {}) => {
  const [lang] = useState(() => initialLang || getInitialLang());
  const [slug] = useState(() => initialSlug || slugFromPath() || Object.keys(GUIDES)[0]);
  const [showInAppGuide, setShowInAppGuide] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [barDismissed, setBarDismissed] = useState(false);
  const heroActionsRef = useRef(null);
  const endCtaRef = useRef(null);
  const barVisible = useStickyBar(heroActionsRef, endCtaRef) && !barDismissed;

  const guide = GUIDES[slug];
  const ui = GUIDE_UI[lang] || GUIDE_UI.en;
  const content = guideContent(slug, lang);
  const brand = lang === 'zh' ? '吨吨吨 · ChugChug' : 'ChugChug';
  const appName = lang === 'zh' ? '吨吨吨' : 'ChugChug';
  const homePath = getLocalizedPath('', lang);
  const shotBase = `${import.meta.env.BASE_URL}screenshot/guides/${slug}/${guide.shotDir[lang] || 'en'}/`;
  const [firstSection, ...restSections] = content.sections;
  const contents = [firstSection, content.app, ...restSections, { id: 'faq', title: ui.faq_title }];
  const steps = content.app.steps;
  const heroStep = steps.find((step) => step.shot === guide.heroShot) || steps[steps.length - 1];

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = content.meta.title;
  }, [content]);

  // placement says which button was used: hero, steps, end or sticky.
  const downloadHandler = (placement) => (event) => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'app_store_click', {
        event_category: 'outbound',
        event_label: `guide_${slug}`,
        placement,
        link_url: APP_STORE_URL,
        language: lang,
        transport_type: 'beacon',
      });
    }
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

  return (
    <div className="privacy-shell guide-shell">
      <a href="#guide-content" className="skip-link">
        {ui.a11y_skip}
      </a>

      <AmbientLights variant="privacy" />

      <SiteHeader brand={brand} brandHref={homePath} navLabel={ui.a11y_nav} className="privacy-nav">
        <a href={homePath} className="privacy-back glass-pill" aria-label={ui.back}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span className="privacy-back__label">{ui.back}</span>
        </a>
      </SiteHeader>

      <main className="guide-main" id="guide-content">
        <header className="guide-hero">
          <div className="guide-hero__text">
            <nav className="guide-breadcrumb" aria-label={ui.a11y_breadcrumb}>
              <a href={homePath}>{ui.breadcrumb_home}</a>
              <span aria-hidden="true">/</span>
              <span>{ui.kicker}</span>
            </nav>
            <h1>{content.h1}</h1>
            <p className="guide-updated">
              {ui.updated} <time dateTime={guide.updated}>{guide.updated}</time>
            </p>
            <p className="guide-lead">{content.lead}</p>
            <div className="guide-hero__cta">
              <p className="guide-hook">
                <strong>{content.hook}</strong>{' '}
                <a href={`#${content.app.id}`}>
                  {ui.see_how}
                  <span aria-hidden="true"> ↓</span>
                </a>
              </p>
              <div className="guide-hero__actions" ref={heroActionsRef}>
                {storeButton('hero')}
                <p>{ui.free_note}</p>
              </div>
            </div>
          </div>

          <figure className="guide-hero__shot">
            <Shot base={shotBase} shot={heroStep.shot} alt={`${content.name}: ${heroStep.title}`} eager />
          </figure>

          <dl className="guide-facts" aria-label={ui.facts_label}>
            {content.facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <nav className={`guide-toc${tocOpen ? ' is-open' : ''}`} aria-label={ui.contents}>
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
                <a href={`#${item.id}`} onClick={() => setTocOpen(false)}>{item.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="guide-body">
          <Section section={firstSection} />

          <article id={content.app.id} className="privacy-card guide-app">
            <h2>{content.app.title}</h2>
            <p>{content.app.intro}</p>
            <p className="guide-steps__hint" aria-hidden="true">
              {ui.swipe_hint.replace('{n}', String(steps.length))}
            </p>
            <ol className="guide-steps">
              {steps.map((step, index) => (
                <li className="guide-step" key={step.shot}>
                  <div className="guide-step__shot">
                    <Shot base={shotBase} shot={step.shot} alt={`${content.name}: ${step.title}`} />
                  </div>
                  <div className="guide-step__copy">
                    <span className="guide-step__num" aria-hidden="true">{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="guide-note">{content.app.note}</p>
            <div className="guide-app__cta">{storeButton('steps')}</div>
          </article>

          {restSections.map((section) => <Section key={section.id} section={section} />)}

          <article id="faq" className="privacy-card guide-faq">
            <h2>{ui.faq_title}</h2>
            {content.faq.map(([question, answer]) => (
              <div className="guide-faq__item" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </article>
        </div>

        <section className="guide-cta" aria-labelledby="guide-cta-title" ref={endCtaRef}>
          <h2 id="guide-cta-title">{content.cta.title}</h2>
          <p>{content.cta.body}</p>
          {storeButton('end')}
          <p className="guide-cta__note">{ui.free_note}</p>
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
          { href: getLocalizedPath('privacy.html', lang), label: ui.footer_privacy },
          { href: `mailto:${SUPPORT_EMAIL}`, label: ui.footer_contact },
        ]}
      />

      {barVisible && (
        <aside className="guide-sticky" aria-label={ui.store_label}>
          <img src={`${import.meta.env.BASE_URL}apple-touch-icon.png`} alt="" width="40" height="40" />
          <div className="guide-sticky__text">
            <strong>{appName}</strong>
            <span>{content.sticky}</span>
          </div>
          <a href={APP_STORE_URL} className="guide-sticky__get" onClick={downloadHandler('sticky')}>
            {ui.get}
          </a>
          <button
            type="button"
            className="guide-sticky__close"
            aria-label={ui.close}
            onClick={() => setBarDismissed(true)}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </aside>
      )}

      <InAppGuideModal
        isOpen={showInAppGuide}
        onClose={() => setShowInAppGuide(false)}
        currentText={HOME_COPY[lang] ?? HOME_COPY.en}
      />
    </div>
  );
};

export default GuidePage;

if (typeof document !== 'undefined') {
  const container = document.getElementById('root');
  if (container) {
    const tree = (
      <React.StrictMode>
        <GuidePage />
      </React.StrictMode>
    );
    if (container.hasChildNodes()) hydrateRoot(container, tree);
    else createRoot(container).render(tree);
  }
}
