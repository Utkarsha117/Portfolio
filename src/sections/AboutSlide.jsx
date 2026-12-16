import { Code2, Cpu, Laptop, Users } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { aboutData } from '../data/portfolioData';

const highlightIcons = [Code2, Laptop, Cpu, Users];

export default function AboutSlide() {
  return (
    <section id="about" className="mx-auto w-full max-w-7xl py-6 sm:py-10" aria-label="About Me">
      <SlideHeader
        badge="About Me"
        title="Focused on Practical Engineering & Problem Solving"
        subtitle="Combining strong computer science fundamentals with real-world web and machine learning applications."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Professional Summary Card */}
        <SectionCard variant="orange" className="flex flex-col justify-between lg:col-span-5">
          <div>
            <span className="inline-block rounded-lg bg-orange-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Professional Summary
            </span>
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-[17px]">
              {aboutData.summary}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-orange-200/80 pt-5">
            <span className="rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-semibold text-orange-700">
              GCE Karad
            </span>
            <span className="rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-semibold text-orange-700">
              B.Tech. IT (2024–2028)
            </span>
            <span className="rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-semibold text-orange-700">
              Satara, Maharashtra
            </span>
          </div>
        </SectionCard>

        {/* 4 Highlight Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {aboutData.highlights.map((item, idx) => {
            const Icon = highlightIcons[idx] || Code2;
            return (
              <SectionCard key={item.title} variant="white" className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-[11px] font-semibold text-orange-600">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </SectionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
