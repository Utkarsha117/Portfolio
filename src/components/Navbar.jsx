import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navSections, personalInfo } from '../data/portfolioData';

export default function Navbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    onNavigate(sectionId);
    setMobileOpen(false);
  };

  return (
    <header className="intro-nav sticky top-0 z-50 border-b border-[#34435A]/30 bg-[#0B111C]/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Clean UG Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Scroll to Home"
          className="intro-logo font-heading text-lg font-semibold tracking-tight text-[#F1F4F8] transition-colors duration-200 hover:text-[#A7BCE0]"
        >
          {personalInfo.initials}
        </a>

        {/* Center: Clean Horizontal Nav Links with Active Underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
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
                className={`relative py-1 text-xs font-medium tracking-[0.06em] transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F1F4F8]'
                    : 'text-[#B8C2D1]/80 hover:text-[#F1F4F8]'
                }`}
              >
                {section.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full bg-[#A7BCE0] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Pill Outlined Resume Button + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={personalInfo.resumePath}
            download="Utkarsha_Ghanvat_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full border border-[#34435A] bg-[#101827]/80 px-4 py-1.5 text-xs font-medium text-[#F1F4F8] transition-all duration-200 hover:border-[#A7BCE0] hover:bg-[#1C2A40]"
          >
            <Download className="h-3.5 w-3.5 text-[#A7BCE0]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#34435A] bg-[#172235] text-[#F1F4F8] transition-colors hover:border-[#A7BCE0] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-[#34435A]/60 bg-[#0B111C]/95 px-5 py-4 backdrop-blur-md md:hidden">
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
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
                  className={`rounded-lg px-3.5 py-2.5 text-center text-xs font-medium tracking-[0.06em] transition-colors ${
                    isActive
                      ? 'bg-[#1C2A40] text-[#A7BCE0] ring-1 ring-[#718BAF]/40'
                      : 'border border-[#34435A]/60 bg-[#101827] text-[#B8C2D1] hover:text-[#F1F4F8]'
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
