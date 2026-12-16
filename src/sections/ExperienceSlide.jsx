import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSlide() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-7xl py-6 sm:py-10"
      aria-label="Experience"
    >
      <SlideHeader
        badge="Internship Experience"
        title="Applied Learning & Industry Exposure"
        subtitle="Hands-on experience exploring artificial intelligence tools and task-driven engineering."
      />

      <div className="relative pl-6 sm:pl-8">
        {/* Vertical orange timeline line */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2 w-0.5 bg-gradient-to-b from-orange-500 via-orange-300 to-orange-100 sm:left-3"
        />

        <div className="space-y-6">
          {experienceData.map((item) => (
            <div key={item.organization} className="relative">
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute top-6 -left-6 flex h-5 w-5 items-center justify-center rounded-full border-4 border-white bg-orange-500 shadow-sm sm:-left-7"
              />

              <SectionCard variant="white" className="max-w-4xl">
                <div className="flex flex-col justify-between gap-4 border-b border-orange-100 pb-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/20">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-orange-600">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                      <Calendar className="h-3.5 w-3.5 text-orange-500" />
                      {item.duration}
                    </span>
                    <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
                      {item.type}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
