import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLang } from '../i18n.jsx';

const Footer = () => {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#hero" className="site-nav-brand">
            <span className="brand-dot" aria-hidden="true"></span>
            <span>
              {t.hero.first} <span className="text-gradient-blue">{t.hero.last}</span>
            </span>
          </a>
          <p className="footer-tagline">{t.footer.tagline}</p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <a href="#about">{t.nav.about}</a>
          <a href="#skills">{t.nav.skills}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#services">{t.nav.services}</a>
          <a href="#contact">{t.nav.contact}</a>
        </nav>

        <div className="footer-right">
          <button
            type="button"
            onClick={scrollTop}
            className="footer-top-btn interactive"
            aria-label={t.footer.backToTop}
          >
            <ArrowUp size={16} />
            <span>{t.footer.backToTop}</span>
          </button>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} {t.footer.rights}</p>
      </div>
    </footer>
  );
};

export default Footer;
