import React, { useRef, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FileText, ArrowRight, Sparkles } from 'lucide-react';
import '../styles/hero.css';
import { useLang } from '../i18n.jsx';

const Particles = () => {
  const reduce =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = useMemo(
    () =>
      [...Array(reduce ? 0 : 14)].map(() => ({
        s: Math.random() * 3.5 + 1.5,
        t: Math.random() * 100,
        l: Math.random() * 100,
        dy: -90 - Math.random() * 110,
        dx: Math.random() * 44 - 22,
        d: Math.random() * 10 + 10,
        de: Math.random() * 8,
      })),
    [reduce]
  );

  return (
    <div className="particles-container" aria-hidden="true">
      {items.map((p, i) => (
        <motion.div
          key={i}
          className="particle"
          style={{ width: `${p.s}px`, height: `${p.s}px`, top: `${p.t}%`, left: `${p.l}%` }}
          animate={{ y: [0, p.dy], x: p.dx, opacity: [0, 0.5, 0] }}
          transition={{ duration: p.d, repeat: Infinity, ease: 'linear', delay: p.de }}
        />
      ))}
    </div>
  );
};

const Hero = ({ onOpenResume }) => {
  const { t } = useLang();
  const h = t.hero;
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section ref={containerRef} className="hero-section section" id="hero">
      <div className="hero-grid-bg" aria-hidden="true"></div>
      <Particles />

      <motion.div style={{ y, opacity }} className="container hero-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="glass-panel hero-badge"
        >
          <span className="status-pulse" aria-hidden="true"></span>
          <span>{h.badge}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
          className="hero-greeting"
        >
          {h.hello}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, delay: 0.05, ease: 'easeOut' }}
          className="hero-title"
        >
          {h.first} <span className="text-gradient-blue">{h.last}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="hero-roles"
        >
          {h.roles.map((r, i) => (
            <React.Fragment key={r}>
              {i > 0 && <span className="dot" aria-hidden="true">•</span>}
              <span>{r}</span>
            </React.Fragment>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="hero-description"
        >
          {h.desc}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="hero-buttons"
        >
          <a href="#projects" className="btn btn-primary interactive group">
            <Sparkles size={19} className="icon-transition" />
            {h.projects}
            <ArrowRight size={19} className="icon-transition-right" />
          </a>
          <button type="button" onClick={onOpenResume} className="btn btn-secondary interactive group">
            <FileText size={19} className="icon-transition" />
            {h.resume}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="hero-highlights glass-panel"
        >
          {h.highlights.map(([val, label]) => (
            <div key={label} className="hero-highlight-item">
              <strong className="text-gradient-blue">{val}</strong>
              <span>{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="scroll-indicator"
        aria-hidden="true"
      >
        <span>{h.scroll}</span>
        <div className="scroll-line">
          <motion.div
            className="scroll-dot"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
