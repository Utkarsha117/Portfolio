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
    <header className="sticky top-0 z-50 border-b border-[#393126] bg-[#0B0B0B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Monogram & Full Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3 text-left focus:outline-none"
          aria-label="Scroll to top"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D4AF70]/50 bg-[#191713] font-display text-sm font-extrabold text-[#D4AF70] transition-colors duration-200 group-hover:border-[#E8C98A] group-hover:text-[#E8C98A]">
            {personalInfo.initials}
          </span>
          <div className="hidden sm:block lg:hidden xl:block">
            <p className="font-display text-xs font-bold leading-tight text-[#F5F1E8] sm:text-sm">
              {personalInfo.name}
            </p>
            <p className="text-[11px] font-medium text-[#D4AF70]">
              IT Undergraduate
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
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
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'border border-[#D4AF70]/45 bg-[#191713] text-[#E8C98A]'
                    : 'border border-transparent text-[#B8B4AD] hover:bg-[#191713] hover:text-[#F5F1E8]'
                }`}
              >
                {section.label}
              </a>
            );
          })}
        </nav>

        {/* Resume CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href={personalInfo.resumePath}
            download="Utkarsha_Ghanvat_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF70] to-[#E8C98A] px-4 py-2 text-xs font-bold text-[#0B0B0B] transition-all hover:opacity-90 active:scale-[0.98] sm:text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-[#393126] bg-[#191713] p-2 text-[#F5F1E8] transition-colors hover:border-[#D4AF70]/60 hover:text-[#E8C98A] lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#393126] bg-[#0B0B0B] px-4 py-4 lg:hidden">
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
            {navSections.map((section, index) => {
              const isActive = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(section.id);
                  }}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-[#D4AF70]/60 bg-[#191713] text-[#E8C98A]'
                      : 'border-[#393126] bg-[#141414] text-[#B8B4AD] hover:border-[#D4AF70]/40 hover:text-[#F5F1E8]'
                  }`}
                >
                  <span>{section.label}</span>
                  <span className="font-mono text-[11px] text-[#D4AF70]">
                    0{index + 1}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
