import React, { useState, useEffect, lazy, Suspense } from 'react';
import CustomCursor from './components/CustomCursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CreativeGuide from './components/CreativeGuide';
import { useLang } from './i18n.jsx';

const ResumeModal = lazy(() => import('./components/ResumeModal'));

function App() {
  const { t } = useLang();
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [resumeLoaded, setResumeLoaded] = useState(false);

  useEffect(() => {
    if (isResumeOpen) setResumeLoaded(true);
  }, [isResumeOpen]);

  return (
    <>
      <a href="#projects" className="skip-link">{t.skip}</a>
      <div className="noise-overlay" aria-hidden="true"></div>
      <div className="bg-gradient" aria-hidden="true"></div>
      <div className="glow-orb orb-1" aria-hidden="true"></div>
      <div className="glow-orb orb-2" aria-hidden="true"></div>

      <CustomCursor />
      <Nav />

      <main id="main">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>

      <Footer />
      <CreativeGuide />

      {resumeLoaded && (
        <Suspense fallback={null}>
          <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
        </Suspense>
      )}
    </>
  );
}

export default App;
