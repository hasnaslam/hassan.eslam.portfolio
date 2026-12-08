import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import '../styles/projects.css';
import { useLang } from '../i18n.jsx';
import { projectsData } from '../data/projects.js';
import ProjectModal from './ProjectModal.jsx';

const filterKeys = ['all', 'branding', 'social', 'motion'];

const Projects = () => {
  const { t } = useLang();
  const p = t.projects;
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);

  const enrichedProjects = useMemo(
    () =>
      projectsData.map((base) => ({
        ...base,
        ...p.items[base.id],
      })),
    [p.items]
  );

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? enrichedProjects
        : enrichedProjects.filter((item) => item.filterKey === activeFilter),
    [activeFilter, enrichedProjects]
  );

  const counts = useMemo(() => {
    const map = { all: enrichedProjects.length, branding: 0, social: 0, motion: 0 };
    for (const item of enrichedProjects) {
      map[item.filterKey] = (map[item.filterKey] || 0) + 1;
    }
    return map;
  }, [enrichedProjects]);

  const selectedIndex = filteredProjects.findIndex((item) => item.id === selectedId);
  const selectedProject = selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  return (
    <section className="projects-section section" id="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="section-title-wrap text-center"
        >
          <h2 className="section-title">{p.title}</h2>
          <span className="section-subtitle">{p.sub}</span>
        </motion.div>

        <div className="projects-filter-bar" role="tablist" aria-label={p.title}>
          {filterKeys.map((key) => {
            const active = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(key)}
                className={`filter-pill interactive ${active ? 'is-active' : ''}`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="filter-pill-label">{p.filters[key]}</span>
                <span className="filter-pill-count">{counts[key]}</span>
              </button>
            );
          })}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(index, 5) * 0.04 }}
              className="project-card glass-panel interactive"
            >
              <button
                type="button"
                className="project-card-trigger"
                onClick={() => setSelectedId(project.id)}
                aria-label={`${project.title} - ${p.view}`}
              >
                <div className="project-image-wrapper">
                  <img
                    src={project.image}
                    alt={`${project.title} (${project.category}) ${p.cover}`}
                    className="project-img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="project-year-badge">{project.year}</span>
                  <div className="project-overlay">
                    <div className="project-view-btn">
                      <Eye size={16} />
                      <span>{p.view}</span>
                    </div>
                  </div>
                </div>

                <div className="project-content">
                  <div className="project-meta-row">
                    <span className="project-category">{project.category}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tools-row">
                    {project.tools.map((tool) => (
                      <span key={tool} className="project-tool-tag">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </button>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="project-external-link interactive"
                aria-label={`${project.title} - ${p.openBehance}`}
                title={p.openBehance}
              >
                <ExternalLink size={16} />
              </a>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedId(null)}
        onPrev={
          filteredProjects.length > 1
            ? () => {
                const prevIdx =
                  (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length;
                setSelectedId(filteredProjects[prevIdx].id);
              }
            : null
        }
        onNext={
          filteredProjects.length > 1
            ? () => {
                const nextIdx = (selectedIndex + 1) % filteredProjects.length;
                setSelectedId(filteredProjects[nextIdx].id);
              }
            : null
        }
      />
    </section>
  );
};

export default Projects;
