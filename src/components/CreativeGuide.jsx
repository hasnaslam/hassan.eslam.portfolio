import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Lightbulb, X, ArrowRight } from 'lucide-react';
import '../styles/guide.css';
import { useLang } from '../i18n.jsx';

const trackedSections = ['hero', 'about', 'skills', 'projects', 'services', 'contact'];

const sectionAnchorY = {
  hero: 0,
  about: -14,
  skills: -8,
  projects: -18,
  services: -10,
  contact: 0,
};

const angles = [
  { key: 'left', src: 'img/hassan-3d-left.webp' },
  { key: 'front', src: 'img/hassan-3d-front.webp' },
  { key: 'right', src: 'img/hassan-3d-right.webp' },
];

const CreativeGuide = () => {
  const { t, lang } = useLang();
  const g = t.guide;
  const [activeSection, setActiveSection] = useState('hero');
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [cursorAngle, setCursorAngle] = useState(null);
  const [typedText, setTypedText] = useState('');

  // 3D medallion perspective tilt springs
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 170, damping: 20 });
  const tiltY = useSpring(rawTiltY, { stiffness: 170, damping: 20 });

  const currentInfo = g.sections[activeSection] || g.sections.hero;

  // Detect active section on scroll
  useEffect(() => {
    const observers = trackedSections
      .map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        const obs = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActiveSection(id);
          },
          { rootMargin: '-35% 0px -45% 0px' }
        );
        obs.observe(el);
        return obs;
      })
      .filter(Boolean);

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Typewriter reveal inside the thought bubble
  useEffect(() => {
    const full = currentInfo.text;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setTypedText(full);
      return;
    }

    setTypedText('');
    let i = 0;
    const timer = setInterval(() => {
      i += 2;
      if (i >= full.length) {
        setTypedText(full);
        clearInterval(timer);
      } else {
        setTypedText(full.slice(0, i));
      }
    }, 20);

    return () => clearInterval(timer);
  }, [activeSection, lang, currentInfo.text]);

  // Cursor-driven 3D angle switching & subtle perspective tilt
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      rawTiltY.set(nx * 13);
      rawTiltX.set(-ny * 9);

      if (nx < -0.25) setCursorAngle('left');
      else if (nx > 0.25) setCursorAngle('right');
      else setCursorAngle('front');
    };

    const onLeave = () => {
      setCursorAngle(null);
      rawTiltX.set(0);
      rawTiltY.set(0);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawTiltX, rawTiltY]);

  // Choose active angle: direct hover -> front; else cursor zone; else section/direction default
  const sectionDefaultAngle =
    activeSection === 'hero' || activeSection === 'contact'
      ? 'front'
      : lang === 'ar'
      ? 'right'
      : 'left';

  const activeAngle = isHovered ? 'front' : cursorAngle || sectionDefaultAngle;

  return (
    <motion.aside
      className="creative-guide-dock"
      aria-label={g.badge}
      animate={{ y: sectionAnchorY[activeSection] || 0 }}
      transition={{ type: 'spring', stiffness: 90, damping: 18 }}
    >
      <AnimatePresence>
        {isBubbleOpen && (
          <motion.div
            key="idea-bubble"
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="guide-thought-wrap"
          >
            <div className="guide-idea-card">
              <div className="guide-idea-header">
                <span className="guide-idea-chip">
                  <Lightbulb size={13} className="guide-bulb-icon" />
                  <span>{currentInfo.label}</span>
                </span>
                <button
                  type="button"
                  className="guide-close-btn interactive"
                  onClick={() => setIsBubbleOpen(false)}
                  aria-label={g.minimize}
                >
                  <X size={14} />
                </button>
              </div>

              <p className="guide-idea-text" aria-live="polite">
                {typedText}
                {typedText.length < currentInfo.text.length && (
                  <span className="guide-caret" aria-hidden="true">|</span>
                )}
              </p>

              <a href={currentInfo.target} className="guide-idea-cta interactive">
                <span>{currentInfo.cta}</span>
                <ArrowRight size={13} className="rtl-flip" />
              </a>
            </div>

            <div className="guide-thought-dots" aria-hidden="true">
              <span className="guide-dot-lg"></span>
              <span className="guide-dot-sm"></span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="guide-head-btn interactive"
        onClick={() => setIsBubbleOpen((o) => !o)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label={isBubbleOpen ? g.minimize : g.expand}
        aria-expanded={isBubbleOpen}
        whileTap={{ scale: 0.94 }}
      >
        <motion.div
          className="guide-head-float"
          animate={{
            y: [0, -7, 0],
            rotateZ: [-0.8, 0.8, -0.8],
          }}
          transition={{
            duration: 4.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <motion.div
            className="guide-head-3d"
            style={{
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="guide-head-glow" aria-hidden="true"></div>

            <div className={`guide-avatar-medallion ${isHovered ? 'is-hovered' : ''}`}>
              {angles.map(({ key, src }) => (
                <img
                  key={key}
                  src={src}
                  alt={key === 'front' ? `${t.hero.first} ${t.hero.last}` : ''}
                  aria-hidden={key !== 'front'}
                  className={`guide-avatar-img ${activeAngle === key ? 'is-visible' : ''}`}
                  width="108"
                  height="108"
                  decoding="async"
                />
              ))}
            </div>

            <span className="guide-spark-badge" aria-hidden="true">
              <Lightbulb size={12} />
            </span>
          </motion.div>
        </motion.div>
      </motion.button>
    </motion.aside>
  );
};

export default CreativeGuide;
