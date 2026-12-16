import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSlide() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-7xl scroll-mt-20 py-8 sm:py-12"
      aria-label="Experience"
    >
      <SlideHeader
        badge="Where I've worked"
        title="Internship Experience"
        subtitle="Hands-on industry exposure applying AI tools through guided, task-based engineering activities."
      />

      <div className="mx-auto max-w-4xl space-y-6">
        {experienceData.map((item) => (
          <SectionCard key={item.organization} variant="orange" className="sm:p-9">
            <div className="flex flex-col justify-between gap-4 border-b border-orange-200/80 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25">
                  <Briefcase className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {item.organization}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-orange-600">
                    {item.role}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3.5 py-1 text-xs font-semibold text-orange-700">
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
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        ))}
      </div>
    </section>
  );
}
