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
    <header className="intro-nav sticky top-0 z-50 border-b border-[#34435A]/45 bg-[#101827]/85 backdrop-blur-md">
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Refined UG Monogram */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label="Scroll to Home"
          className="intro-logo font-heading text-base font-semibold tracking-wider text-[#F1F4F8] transition-colors duration-200 hover:text-[#A7BCE0]"
        >
          {personalInfo.initials}
        </a>

        {/* Center: Slim Uppercase Navigation Links */}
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
                className={`relative py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
                  isActive
                    ? 'text-[#A7BCE0]'
                    : 'text-[#B8C2D1] hover:text-[#F1F4F8]'
                }`}
              >
                {section.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#A7BCE0] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Clean Outlined Resume Button + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={personalInfo.resumePath}
            download="Utkarsha_Ghanvat_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-[#34435A] bg-[#172235]/80 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#F1F4F8] transition-colors duration-200 hover:border-[#A7BCE0] hover:text-[#A7BCE0]"
          >
            <Download className="h-3.5 w-3.5 text-[#A7BCE0]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#34435A] bg-[#172235] text-[#F1F4F8] transition-colors hover:border-[#A7BCE0] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-[#34435A]/60 bg-[#101827]/95 px-5 py-4 backdrop-blur-md md:hidden">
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
                  className={`rounded-lg px-3.5 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'bg-[#1C2A40] text-[#A7BCE0] ring-1 ring-[#718BAF]/40'
                      : 'border border-[#34435A]/70 bg-[#172235] text-[#B8C2D1] hover:text-[#F1F4F8]'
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
