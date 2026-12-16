import { useCallback, useEffect, useState } from 'react';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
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
    <div className="flex min-h-screen flex-col bg-[#101827] text-[#F1F4F8]">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-1">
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
  );
}
