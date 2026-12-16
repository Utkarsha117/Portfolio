import { ChevronLeft, ChevronRight } from 'lucide-react';
import { slidesMeta } from '../data/portfolioData';

export default function SlideControls({ activeSlide, onPrev, onNext, onSelectSlide }) {
  const total = slidesMeta.length;
  const current = slidesMeta[activeSlide];

  return (
    <div className="sticky bottom-0 z-40 border-t border-orange-100 bg-white/95 backdrop-blur-md">
      {/* Top thin orange progress bar */}
      <div className="h-1 w-full bg-orange-100">
        <div
          className="h-full bg-orange-500 transition-all duration-500 ease-out"
          style={{ width: `${((activeSlide + 1) / total) * 100}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Previous Button */}
        <button
          type="button"
          onClick={onPrev}
          disabled={activeSlide === 0}
          className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-all hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Prev</span>
        </button>

        {/* Center Slide Counter + Dots */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {slidesMeta.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => onSelectSlide(idx)}
                  aria-label={`Go to ${slide.label} slide`}
                  title={slide.label}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-orange-500'
                      : 'w-2.5 bg-orange-200 hover:bg-orange-300'
                  }`}
                />
              );
            })}
          </div>
          <p className="text-[11px] font-semibold text-slate-500">
            <span className="text-orange-600">
              {String(activeSlide + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>{' '}
            · {current.label}
          </p>
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={onNext}
          disabled={activeSlide === total - 1}
          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-orange-500/25 transition-all hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 sm:text-sm"
          aria-label="Next slide"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
