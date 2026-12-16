import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import SlideControls from './components/SlideControls';
import { slidesMeta } from './data/portfolioData';
import AboutSlide from './sections/AboutSlide';
import AchievementsSlide from './sections/AchievementsSlide';
import ContactSlide from './sections/ContactSlide';
import EducationSlide from './sections/EducationSlide';
import ExperienceSlide from './sections/ExperienceSlide';
import HeroSlide from './sections/HeroSlide';
import ProjectsSlide from './sections/ProjectsSlide';
import SkillsSlide from './sections/SkillsSlide';

function getInitialSlideIndex() {
  if (typeof window === 'undefined') return 0;
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const found = slidesMeta.findIndex((s) => s.id === hash);
  return found >= 0 ? found : 0;
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState(getInitialSlideIndex);
  const [viewMode, setViewMode] = useState('slides');
  const slideRefs = useRef([]);
  const touchStartRef = useRef({ x: 0, y: 0 });

  const goToSlide = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(slidesMeta.length - 1, index));
      if (viewMode === 'scroll') {
        const targetId = slidesMeta[clamped].id;
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
      setActiveSlide(clamped);
      const targetRef = slideRefs.current[clamped];
      if (targetRef) {
        targetRef.scrollTo({ top: 0, behavior: 'auto' });
      }
      const nextHash = `#${slidesMeta[clamped].id}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    },
    [viewMode]
  );

  const handlePrev = useCallback(() => {
    goToSlide(activeSlide - 1);
  }, [activeSlide, goToSlide]);

  const handleNext = useCallback(() => {
    goToSlide(activeSlide + 1);
  }, [activeSlide, goToSlide]);

  useEffect(() => {
    if (viewMode !== 'slides') return undefined;
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToSlide(activeSlide + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToSlide(activeSlide - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSlide, goToSlide, viewMode]);

  const handleTouchStart = (e) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e) => {
    if (viewMode !== 'slides') return;
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStartRef.current.x;
    const deltaY = touch.clientY - touchStartRef.current.y;
    if (Math.abs(deltaX) > 65 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
      if (deltaX < 0) {
        goToSlide(activeSlide + 1);
      } else {
        goToSlide(activeSlide - 1);
      }
    }
  };

  const toggleViewMode = () => {
    setViewMode((prev) => (prev === 'slides' ? 'scroll' : 'slides'));
  };

  const slideComponents = [
    <HeroSlide key="home" onGoToSlide={goToSlide} />,
    <AboutSlide key="about" />,
    <SkillsSlide key="skills" />,
    <ProjectsSlide key="projects" />,
    <ExperienceSlide key="experience" />,
    <EducationSlide key="education" />,
    <AchievementsSlide key="achievements" />,
    <ContactSlide key="contact" onSelectSlide={goToSlide} />,
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar
        activeSlide={activeSlide}
        onSelectSlide={goToSlide}
        viewMode={viewMode}
        onToggleViewMode={toggleViewMode}
      />

      {viewMode === 'slides' ? (
        <>
          <main
            className="relative flex-1 overflow-hidden bg-gradient-to-b from-white via-white to-orange-50/30"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex h-[calc(100dvh-4rem-3.75rem)] w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {slideComponents.map((SlideComponent, index) => (
                <div
                  key={slidesMeta[index].id}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  aria-hidden={index !== activeSlide}
                  className="slide-scroll h-full w-full shrink-0 overflow-y-auto px-4 sm:px-6 lg:px-8"
                >
                  {SlideComponent}
                </div>
              ))}
            </div>
          </main>

          <SlideControls
            activeSlide={activeSlide}
            onPrev={handlePrev}
            onNext={handleNext}
            onSelectSlide={goToSlide}
          />
        </>
      ) : (
        <main className="flex-1 divide-y divide-orange-100 bg-gradient-to-b from-white via-white to-orange-50/30 px-4 sm:px-6 lg:px-8">
          {slideComponents}
        </main>
      )}
    </div>
  );
}
