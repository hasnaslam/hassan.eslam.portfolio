import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLang } from '../i18n.jsx';

const sectionIds = ['about', 'skills', 'projects', 'services', 'contact'];

const Nav = () => {
  const { t, toggle } = useLang();
  const n = t.nav;
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    [n.about, '#about', 'about'],
    [n.skills, '#skills', 'skills'],
    [n.projects, '#projects', 'projects'],
    [n.services, '#services', 'services'],
    [n.contact, '#contact', 'contact'],
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers = sectionIds
      .map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        const obs = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActive(id);
          },
          { rootMargin: '-40% 0px -50% 0px' }
        );
        obs.observe(el);
        return obs;
      })
      .filter(Boolean);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#hero" className="site-nav-brand">
        <span className="brand-dot" aria-hidden="true"></span>
        <span>
          {t.hero.first} <span className="text-gradient-blue">{t.hero.last}</span>
        </span>
      </a>

      <nav className={`site-nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
        <ul>
          {links.map(([label, href, id]) => (
            <li key={href}>
              <a
                href={href}
                onClick={handleLinkClick}
                className={active === id ? 'is-active' : ''}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="site-nav-actions">
        <button
          type="button"
          className="lang-toggle"
          onClick={toggle}
          aria-label={n.toggleLabel}
        >
          {n.toggle}
        </button>
        <a href="#contact" className="nav-hire-btn">
          {n.hire}
        </a>
        <button
          type="button"
          className="nav-mobile-toggle"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? n.menuClose : n.menuOpen}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
};

export default Nav;
