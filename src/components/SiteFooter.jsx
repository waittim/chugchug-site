import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';

// Each language is listed in its own name and script, so a reader can find theirs
// whatever page they are on. `tag` is the BCP 47 tag for lang and hreflang.
const LANGUAGES = [
  { code: 'en', label: 'English', tag: 'en' },
  { code: 'zh', label: '简体中文', tag: 'zh-Hans' },
  { code: 'zh-Hant', label: '繁體中文', tag: 'zh-Hant' },
  { code: 'ja', label: '日本語', tag: 'ja' },
];

// A <details> disclosure: it opens and its links work before the page hydrates.
// Once hydrated, a click outside or Escape closes it.
const LanguageMenu = ({ lang, languageHref, label }) => {
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const current = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];

  useEffect(() => {
    if (!open) return undefined;
    const menu = menuRef.current;
    const close = () => {
      menu.open = false;
    };
    const onPointerDown = (event) => {
      if (!menu.contains(event.target)) close();
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      close();
      menu.querySelector('summary').focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <nav className="language-nav" aria-label={label}>
      <details
        ref={menuRef}
        className="language-menu"
        onToggle={(event) => setOpen(event.currentTarget.open)}
      >
        <summary className="language-menu__button">
          <Globe className="language-menu__globe" size={16} strokeWidth={2} aria-hidden="true" />
          <span className="visually-hidden">{label}: </span>
          <span lang={current.tag}>{current.label}</span>
          <ChevronDown className="language-menu__chevron" size={14} strokeWidth={2.25} aria-hidden="true" />
        </summary>
        <ul className="language-menu__list">
          {LANGUAGES.map(({ code, label: name, tag }) => {
            const active = code === current.code;
            return (
              <li key={code}>
                <a
                  href={languageHref(code)}
                  lang={tag}
                  hrefLang={tag}
                  aria-current={active ? 'page' : undefined}
                  className={active ? 'is-active' : undefined}
                  onClick={(event) => {
                    try {
                      localStorage.setItem('preferred_lang', code);
                    } catch (_) {
                      // Storage blocked: ask the redirect script to keep English via the query.
                      if (code === 'en') {
                        event.preventDefault();
                        window.location.href = `${languageHref(code)}?lang=en`;
                      }
                    }
                  }}
                >
                  <span>{name}</span>
                  {active ? <Check size={16} strokeWidth={2.25} aria-hidden="true" /> : null}
                </a>
              </li>
            );
          })}
        </ul>
      </details>
    </nav>
  );
};

const SiteFooter = ({
  lang,
  brand,
  links,
  languageHref,
  copyright = '© 2026 CHUGCHUG APP',
  footerLabel = 'Footer',
  languageLabel = 'Language',
}) => (
  <footer className="unified-footer">
    <div className="unified-footer__brand">
      <div className="brand-mark">{brand}</div>
      <p className="unified-footer__copy">{copyright}</p>
    </div>

    <nav className="unified-footer__links" aria-label={footerLabel}>
      {links.map(({ href, label }) => (
        <a href={href} key={`${href}-${label}`}>{label}</a>
      ))}
    </nav>

    <LanguageMenu lang={lang} languageHref={languageHref} label={languageLabel} />
  </footer>
);

export default SiteFooter;
