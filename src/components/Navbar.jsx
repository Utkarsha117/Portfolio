import { useState } from 'react';
import { Download, Menu, X, Columns3, LayoutList } from 'lucide-react';
import { personalInfo, slidesMeta } from '../data/portfolioData';

export default function Navbar({
  activeSlide,
  onSelectSlide,
  viewMode,
  onToggleViewMode,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (index) => {
    onSelectSlide(index);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick(0)}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="Go to Home slide"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 font-display text-sm font-extrabold text-white shadow-sm shadow-orange-500/25 transition-transform duration-200 group-hover:scale-105">
            {personalInfo.initials}
          </span>
          <div className="hidden sm:block lg:hidden xl:block">
            <p className="font-display text-xs font-bold leading-tight text-slate-900 sm:text-sm">
              {personalInfo.name}
            </p>
            <p className="text-[11px] font-medium text-orange-600">
              IT Undergraduate
            </p>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {slidesMeta.map((slide, index) => {
            const isActive = viewMode === 'slides' && activeSlide === index;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleNavClick(index)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/25'
                    : 'text-slate-600 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                {slide.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleViewMode}
            title={
              viewMode === 'slides'
                ? 'Switch to All-Sections Scroll View'
                : 'Switch to Left-to-Right Slide View'
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-700 transition-colors hover:border-orange-300 hover:bg-orange-100"
          >
            {viewMode === 'slides' ? (
              <>
                <LayoutList className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">All Cards</span>
              </>
            ) : (
              <>
                <Columns3 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Slide View</span>
              </>
            )}
          </button>

          <a
            href={personalInfo.resumePath}
            download="Utkarsha_Ghanvat_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm shadow-orange-500/25 transition-all hover:bg-orange-600 active:scale-[0.98] sm:text-sm"
          >
            <Download className="h-4 w-4" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-orange-200 p-2 text-slate-700 hover:bg-orange-50 hover:text-orange-600 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-orange-100 bg-white px-4 py-3 lg:hidden">
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
            {slidesMeta.map((slide, index) => {
              const isActive = viewMode === 'slides' && activeSlide === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleNavClick(index)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'border border-orange-100 bg-orange-50/50 text-slate-700 hover:bg-orange-100 hover:text-orange-700'
                  }`}
                >
                  <span>{slide.label}</span>
                  <span
                    className={`text-[11px] font-semibold ${
                      isActive ? 'text-orange-100' : 'text-orange-500'
                    }`}
                  >
                    0{index + 1}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
