import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Printer,
  X,
  Mail,
  Phone,
  Globe,
  Layers,
  Palette,
  Focus,
  CheckCircle,
  Target,
  Briefcase,
} from 'lucide-react';
import '../styles/modal.css';
import { useLang } from '../i18n.jsx';

const ResumeModal = ({ isOpen, onClose }) => {
  const { t } = useLang();
  const m = t.modal;
  const h = t.hero;

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.classList.add('lenis-stopped');
    } else {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('lenis-stopped');
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('lenis-stopped');
    };
  }, [isOpen]);

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, filter: 'blur(8px)' },
    visible: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      filter: 'blur(8px)',
      transition: { duration: 0.25 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay resume-print-root">
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <div className="modal-scroll-container" onClick={onClose}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={m.label}
              className="modal-content glass-panel"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close interactive"
                onClick={onClose}
                aria-label={m.close}
              >
                <X size={22} />
              </button>

              <div className="modal-body">
                <div className="modal-header">
                  <div className="modal-portrait-wrapper">
                    <img src="img/profile.webp" alt={t.about.alt} className="modal-portrait" />
                    <div className="portrait-scanner" aria-hidden="true"></div>
                  </div>
                  <div className="modal-title-area">
                    <h1 className="modal-name">
                      {h.first.toUpperCase()}{' '}
                      <span className="text-gradient-blue">{h.last.toUpperCase()}</span>
                    </h1>
                    <p className="modal-role text-gradient">{m.role}</p>
                  </div>
                </div>

                <div className="modal-grid">
                  <div className="modal-col">
                    <div className="modal-card">
                      <h3 className="modal-card-title">
                        <Focus size={18} />
                        <span>{m.who}</span>
                      </h3>
                      <p className="modal-text">{m.whoText}</p>
                    </div>

                    <div className="modal-card">
                      <h3 className="modal-card-title">
                        <Briefcase size={18} />
                        <span>{m.expTitle}</span>
                      </h3>
                      <div className="modal-exp-list">
                        {m.expItems.map((item) => (
                          <div key={item.role} className="modal-exp-item">
                            <div className="modal-exp-head">
                              <strong>{item.role}</strong>
                              <span>{item.period}</span>
                            </div>
                            <p className="modal-text">{item.org}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="modal-card">
                      <h3 className="modal-card-title">
                        <Layers size={18} />
                        <span>{m.tools}</span>
                      </h3>
                      <div className="tools-grid">
                        <div className="tool-badge" title="Adobe Photoshop">Ps</div>
                        <div className="tool-badge ai" title="Adobe Illustrator">Ai</div>
                        <div className="tool-badge ae" title="Adobe After Effects">Ae</div>
                        <div className="tool-badge pr" title="Adobe Premiere Pro">Pr</div>
                        <div className="tool-item">AI Tools</div>
                      </div>
                    </div>
                  </div>

                  <div className="modal-col">
                    <div className="modal-card">
                      <h3 className="modal-card-title">
                        <Palette size={18} />
                        <span>{m.skills}</span>
                      </h3>
                      <ul className="modal-list">
                        {m.skillList.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="modal-card">
                      <h3 className="modal-card-title">
                        <Target size={18} />
                        <span>{m.style}</span>
                      </h3>
                      <ul className="modal-list-grid">
                        {m.styleList.map((x) => (
                          <li key={x}>
                            <CheckCircle size={14} className="style-check-icon" />
                            <span>{x}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="modal-card">
                      <h3 className="modal-card-title">
                        <Mail size={18} />
                        <span>{m.contact}</span>
                      </h3>
                      <div className="modal-contact-links">
                        <a href="mailto:hasneslamhasn@gmail.com" className="modal-link">
                          <Mail size={14} />
                          <span>hasneslamhasn@gmail.com</span>
                        </a>
                        <a href="tel:+201033879807" className="modal-link">
                          <Phone size={14} />
                          <span>+20 103 387 9807</span>
                        </a>
                        <a
                          href="https://www.behance.net/HassanEslam70"
                          target="_blank"
                          rel="noreferrer"
                          className="modal-link"
                        >
                          <Globe size={14} />
                          <span>behance.net/HassanEslam70</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm interactive"
                    onClick={() => window.print()}
                  >
                    <Printer size={17} />
                    <span>{m.print}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm interactive"
                    onClick={onClose}
                  >
                    {m.close}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
