import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';
import { navSections, personalInfo } from '../data/portfolioData';

export default function Navbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const centerLinks = navSections.filter((s) => s.id !== 'contact');
  const githubLink = personalInfo.socials.find((s) => s.label === 'GitHub');
  const linkedinLink = personalInfo.socials.find((s) => s.label === 'LinkedIn');

  const handleNavClick = (sectionId) => {
    onNavigate(sectionId);
    setMobileOpen(false);
  };

  return (
    <header className="intro-nav sticky top-0 z-50 bg-[#0B0B0B]/80 py-3.5 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Monogram UG */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Scroll to Home"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#393126] bg-[#141414]/90 font-serif-display text-sm font-medium tracking-wider text-[#F5F1E8] transition-colors hover:border-[#D4AF70] hover:text-[#E8C98A]"
        >
          {personalInfo.initials}
        </a>

        {/* Center: Slim Floating Capsule Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[#393126] bg-[#141414]/85 p-1 backdrop-blur-md md:flex"
        >
          {centerLinks.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(section.id);
                }}
                className={`rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-all duration-200 ${
                  isActive
                    ? 'bg-[#D4AF70] text-[#0B0B0B]'
                    : 'text-[#B8B4AD] hover:text-[#F5F1E8]'
                }`}
              >
                {section.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Social Icons + Champagne Gold Contact Pill */}
        <div className="flex items-center gap-2">
          {githubLink && (
            <a
              href={githubLink.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#393126] bg-[#141414]/90 text-[#B8B4AD] transition-colors hover:border-[#D4AF70] hover:text-[#E8C98A] sm:inline-flex"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          )}

          {linkedinLink && (
            <a
              href={linkedinLink.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#393126] bg-[#141414]/90 text-[#B8B4AD] transition-colors hover:border-[#D4AF70] hover:text-[#E8C98A] sm:inline-flex"
            >
              <Linkedin className="h-3.5 w-3.5" />
            </a>
          )}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF70] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0B0B] transition-colors hover:bg-[#E8C98A]"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#393126] bg-[#141414] text-[#F5F1E8] transition-colors hover:border-[#D4AF70] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mx-4 mt-3 rounded-2xl border border-[#393126] bg-[#141414]/95 p-3 backdrop-blur-md md:hidden">
          <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile navigation">
            {navSections.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(section.id);
                  }}
                  className={`rounded-xl px-3.5 py-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'bg-[#D4AF70] text-[#0B0B0B]'
                      : 'border border-[#393126] bg-[#0B0B0B] text-[#B8B4AD] hover:text-[#F5F1E8]'
                  }`}
                >
                  {section.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
