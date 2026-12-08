import React from 'react';
import { motion } from 'framer-motion';
import '../styles/about.css';
import { useLang } from '../i18n.jsx';

const About = () => {
  const { t } = useLang();
  const a = t.about;

  return (
    <section className="about-section section" id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="section-title-wrap text-center"
        >
          <h2 className="section-title">{a.title}</h2>
          <span className="section-subtitle">{a.sub}</span>
        </motion.div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="about-image-wrapper glass-panel"
          >
            <div className="image-inner">
              <img
                src="img/profile.webp"
                alt={a.alt}
                width="600"
                height="600"
                loading="lazy"
                decoding="async"
                className="about-img"
              />
              <div className="image-overlay"></div>
            </div>
            <div className="about-location glass-panel">
              <div className="location-dot" aria-hidden="true"></div>
              <div>
                <p className="location-title">{a.locTitle}</p>
                <p className="location-text">{a.loc}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="about-content"
          >
            <h3 className="about-headline">{a.headline}</h3>
            <p className="about-text">{a.p1}</p>
            <p className="about-text">{a.p2}</p>

            <div className="about-tools-wrap">
              <span className="about-tools-label">{a.toolsTitle}</span>
              <div className="about-tools-list">
                {a.tools.map((tool) => (
                  <span key={tool} className="about-tool-chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="stats-grid">
              {a.stats.map(([value, label]) => (
                <div key={label} className="stat-card glass-panel">
                  <span className="counter-value">{value}</span>
                  <span className="stat-label">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
