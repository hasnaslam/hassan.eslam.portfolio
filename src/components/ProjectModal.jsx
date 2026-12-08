import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, ChevronLeft, ChevronRight, Layers, CheckCircle2, UserCheck } from 'lucide-react';
import '../styles/modal.css';
import { useLang } from '../i18n.jsx';

const ProjectModal = ({ project, onClose, onPrev, onNext }) => {
  const { t } = useLang();
  const p = t.projects;

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('lenis-stopped');

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.documentElement.classList.remove('lenis-stopped');
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <div className="modal-overlay">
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
              aria-label={project.title}
              className="modal-content project-modal-content glass-panel"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close interactive"
                onClick={onClose}
                aria-label={p.close}
              >
                <X size={22} />
              </button>

              <div className="project-modal-media">
                <img
                  src={project.image}
                  alt={`${project.title} ${p.cover}`}
                  className="project-modal-img"
                />
                <span className="project-modal-year">{project.year}</span>
              </div>

              <div className="project-modal-body">
                <span className="project-category">{project.category}</span>
                <h2 className="project-modal-title">{project.title}</h2>
                <p className="project-modal-summary">{project.summary}</p>

                <div className="project-modal-meta-grid">
                  <div className="modal-card">
                    <h3 className="modal-card-title">
                      <UserCheck size={16} />
                      <span>{p.roleLabel}</span>
                    </h3>
                    <p className="modal-text">{project.role}</p>
                  </div>

                  <div className="modal-card">
                    <h3 className="modal-card-title">
                      <Layers size={16} />
                      <span>{p.toolsLabel}</span>
                    </h3>
                    <div className="project-modal-chips">
                      {project.tools.map((tool) => (
                        <span key={tool} className="project-tool-tag">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="modal-card">
                  <h3 className="modal-card-title">
                    <CheckCircle2 size={16} />
                    <span>{p.deliverablesLabel}</span>
                  </h3>
                  <div className="project-modal-chips">
                    {project.deliverables?.map((item) => (
                      <span key={item} className="deliverable-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-modal-footer">
                  <div className="project-modal-nav">
                    {onPrev && (
                      <button
                        type="button"
                        onClick={onPrev}
                        className="btn btn-secondary btn-sm interactive"
                        aria-label={p.prev}
                      >
                        <ChevronLeft size={18} className="rtl-flip" />
                        <span>{p.prev}</span>
                      </button>
                    )}
                    {onNext && (
                      <button
                        type="button"
                        onClick={onNext}
                        className="btn btn-secondary btn-sm interactive"
                        aria-label={p.next}
                      >
                        <span>{p.next}</span>
                        <ChevronRight size={18} className="rtl-flip" />
                      </button>
                    )}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm interactive"
                  >
                    <span>{p.openBehance}</span>
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
