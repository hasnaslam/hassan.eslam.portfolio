import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import '../styles/services.css';
import { useLang } from '../i18n.jsx';

const Services = () => {
  const { t } = useLang();
  const v = t.services;

  return (
    <>
      <section className="services-section section" id="services">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="section-title-wrap text-center"
          >
            <h2 className="section-title">{v.title}</h2>
            <span className="section-subtitle">{v.sub}</span>
          </motion.div>

          <div className="services-grid">
            {v.items.map(([title, desc, tags], index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
                className="service-card glass-panel"
              >
                <span className="service-number" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3 className="service-title">{title}</h3>
                <p className="service-desc">{desc}</p>
                {tags && (
                  <div className="service-tags">
                    {tags.map((tag) => (
                      <span key={tag} className="service-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="objective-section section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="objective-content glass-panel"
          >
            <Quote size={38} className="quote-icon" aria-hidden="true" />
            <h2 className="objective-title">{v.objTitle}</h2>
            <p className="objective-text">{v.obj}</p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Services;
