// The /games/ index: every rules guide as one row (name, one-line summary, players and
// length), in the order of guideSlugs.js. Rendered from the guide template (game.html).

import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import GUIDE_INDEX from 'virtual:guide-index';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import AmbientLights from './components/AmbientLights.jsx';
import StoreButton from './components/StoreButton.jsx';
import AppStoreQRCode from './components/AppStoreQRCode.jsx';
import InAppGuideModal from './components/InAppGuideModal.jsx';
import { SUPPORT_EMAIL } from './contact.js';
import { guidePage } from './content/guideSlugs.js';
import { GUIDE_UI } from './content/guideUi.js';
import { HOME_COPY } from './content/home.js';
import { getInitialLang, getLanguageHref, getLocalizedPath } from './i18n.js';
import { GUIDE_INDEX_META, GUIDE_INDEX_PAGE } from './seo.js';
import { APP_STORE_URL, ITMS_APP_STORE_URL, isInAppBrowser } from './utils/inAppBrowser.js';
import './nunito-font.css';
import './index.css';

const GuideIndexPage = ({ initialLang } = {}) => {
  const [lang] = useState(() => initialLang || getInitialLang());
  const [showInAppGuide, setShowInAppGuide] = useState(false);

  const ui = GUIDE_UI[lang] || GUIDE_UI.en;
  const home = HOME_COPY[lang] ?? HOME_COPY.en;
  const meta = GUIDE_INDEX_META[lang] || GUIDE_INDEX_META.en;
  const brand = lang === 'zh' ? '吨吨吨 · ChugChug' : 'ChugChug';
  const homePath = getLocalizedPath('', lang);
  // Read as one heading: "Party game rules: How to play 11 games…".
  const separator = lang === 'en' ? ': ' : '：';

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = meta.title;
  }, [meta]);

  const handleDownload = (event) => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'app_store_click', {
        event_category: 'outbound',
        event_label: 'guide_index',
        placement: 'end',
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

      <main className="guide-main guide-index" id="guide-content">
        <header className="guide-index__hero">
          <nav className="guide-breadcrumb" aria-label={ui.a11y_breadcrumb}>
            <a href={homePath}>{ui.breadcrumb_home}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{ui.kicker}</span>
          </nav>
          <h1 className="guide-title">
            <span className="guide-title__main guide-title__accent">{ui.index_title}</span>
            <span className="guide-sr">{separator}</span>
            <span className="guide-title__sub">{ui.index_sub.replace('{n}', String(GUIDE_INDEX.length))}</span>
          </h1>
          <span className="hero-rule" aria-hidden="true" />
          <p className="guide-lead">{ui.index_lead}</p>
        </header>

        <ul className="guide-index__list">
          {GUIDE_INDEX.map((entry) => {
            const item = entry[lang] || entry.en;
            return (
              <li key={entry.slug}>
                {/* The link covers the whole row; its name is only the game's. */}
                <h2 className="guide-index__name">
                  <a href={getLocalizedPath(guidePage(entry.slug), lang)}>
                    {item.name}
                    <span className="guide-index__arrow" aria-hidden="true">→</span>
                  </a>
                </h2>
                <div className="guide-index__body">
                  <p>{item.summary}</p>
                  <dl>
                    {item.facts.map(([term, value]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            );
          })}
        </ul>

        <section className="guide-cta download-card" aria-labelledby="guide-cta-title">
          <h2 id="guide-cta-title">{home.cta_title}</h2>
          <p className="download-card__lead">{home.cta_lead}</p>
          <div className="download-actions">
            <StoreButton label={ui.store_label} lead={ui.store_lead} onClick={handleDownload} />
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
        languageHref={(code) => getLanguageHref(GUIDE_INDEX_PAGE, code)}
        links={[
          { href: homePath, label: ui.back },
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

export default GuideIndexPage;
