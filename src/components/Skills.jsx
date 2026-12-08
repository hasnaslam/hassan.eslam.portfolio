import React from 'react';
import { motion } from 'framer-motion';
import { Palette, PenTool, Video, Aperture, Wand2, MonitorPlay, Zap, LayoutTemplate } from 'lucide-react';
import '../styles/skills.css';
import { useLang } from '../i18n.jsx';

const skillIcons = [Palette, LayoutTemplate, Video, MonitorPlay, Zap, PenTool, Aperture, Wand2];

const Skills = () => {
  const { t } = useLang();
  const s = t.skills;
  const skillsData = s.items.map(([title, desc], i) => ({
    icon: skillIcons[i],
    title,
    desc,
  }));

  const handleCardPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="skills-section section" id="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="section-title-wrap text-center"
        >
          <h2 className="section-title">{s.title}</h2>
          <span className="section-subtitle">{s.sub}</span>
        </motion.div>

        <div className="skills-grid">
          {skillsData.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
                onMouseMove={handleCardPointerMove}
                className="skill-card glass-panel interactive"
              >
                <div className="skill-icon-wrapper">
                  <Icon size={26} className="skill-icon" />
                </div>
                <h3 className="skill-title">{skill.title}</h3>
                <p className="skill-desc">{skill.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="workflow-block"
        >
          <div className="workflow-header text-center">
            <h3 className="workflow-title">{s.processTitle}</h3>
            <span className="section-subtitle">{s.processSub}</span>
          </div>
          <div className="workflow-grid">
            {s.process.map(([num, title, desc]) => (
              <div key={num} className="workflow-step glass-panel">
                <span className="workflow-num text-gradient-blue">{num}</span>
                <h4 className="workflow-step-title">{title}</h4>
                <p className="workflow-step-desc">{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
