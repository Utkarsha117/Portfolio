import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navSections, personalInfo } from '../data/portfolioData';

export default function Navbar({ activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = navSections.filter((section) => section.id !== 'home');

  const handleNavClick = (sectionId) => {
    onNavigate(sectionId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#30291F] bg-[#0B0B0B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Left: Minimal Brand / Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-display text-sm font-semibold tracking-tight text-[#F5F1E8] transition-colors hover:text-[#D4AF70] sm:text-base"
        >
          {personalInfo.shortName}
          <span className="text-[#D4AF70]">.</span>
        </a>

        {/* Right: Navigation Links + Outlined Gold Resume Button */}
        <div className="hidden items-center gap-6 lg:flex">
          <nav className="flex items-center gap-5" aria-label="Primary navigation">
            {navLinks.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(section.id);
                  }}
                  className={`text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#D4AF70]'
                      : 'text-[#A9A49B] hover:text-[#F5F1E8]'
                  }`}
                >
                  {section.label}
                </a>
              );
            })}
          </nav>

          <a
            href={personalInfo.resumePath}
            download="Utkarsha_Ghanvat_Resume.pdf"
            className="rounded-md border border-[#D4AF70]/60 px-3.5 py-1.5 text-[13px] font-medium text-[#D4AF70] transition-colors duration-200 hover:bg-[#D4AF70] hover:text-[#0B0B0B]"
          >
            Resume
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href={personalInfo.resumePath}
            download="Utkarsha_Ghanvat_Resume.pdf"
            className="rounded-md border border-[#D4AF70]/60 px-3 py-1.5 text-xs font-medium text-[#D4AF70] transition-colors hover:bg-[#D4AF70] hover:text-[#0B0B0B]"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-[#30291F] p-2 text-[#F5F1E8] transition-colors hover:border-[#D4AF70]/60 hover:text-[#D4AF70]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#30291F] bg-[#0B0B0B] px-5 py-4 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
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
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#141414] text-[#D4AF70]'
                      : 'text-[#A9A49B] hover:bg-[#141414] hover:text-[#F5F1E8]'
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
