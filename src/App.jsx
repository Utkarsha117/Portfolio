import { useCallback, useEffect, useRef, useState } from 'react';
import CinematicScrollController from './components/CinematicScrollController';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import PersistentMechanicalWorld from './components/PersistentMechanicalWorld';
import { navSections } from './data/portfolioData';
import AboutSlide from './sections/AboutSlide';
import AchievementsSlide from './sections/AchievementsSlide';
import ContactSlide from './sections/ContactSlide';
import EducationSlide from './sections/EducationSlide';
import ExperienceSlide from './sections/ExperienceSlide';
import HeroSlide from './sections/HeroSlide';
import ProjectsSlide from './sections/ProjectsSlide';
import SkillsSlide from './sections/SkillsSlide';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const mainRef = useRef(null);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
      if (window.location.hash !== `#${sectionId}`) {
        window.history.replaceState(null, '', `#${sectionId}`);
      }
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.01,
      }
    );

    navSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative isolate min-h-screen bg-[#0B0B0B] text-[#F5F1E8]">
      <PersistentMechanicalWorld />

      <div className="portfolio-page-content relative z-10 flex min-h-screen flex-col">
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main ref={mainRef} className="flex-1">
          <CinematicScrollController rootRef={mainRef} />
          <HeroSlide onNavigate={scrollToSection} />
          <AboutSlide />
          <SkillsSlide />
          <ProjectsSlide />
          <div id="journey" className="scroll-mt-20">
            <ExperienceSlide />
            <EducationSlide />
            <AchievementsSlide />
          </div>
          <ContactSlide />
        </main>

        <Footer onNavigate={scrollToSection} />
      </div>
    </div>
  );
}
