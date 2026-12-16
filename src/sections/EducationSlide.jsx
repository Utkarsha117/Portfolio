import { Award, GraduationCap } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { educationData } from '../data/portfolioData';

export default function EducationSlide() {
  return (
    <section
      id="education"
      className="mx-auto w-full max-w-7xl py-6 sm:py-10"
      aria-label="Education"
    >
      <SlideHeader
        badge="Education"
        title="Academic Background & Milestones"
        subtitle="Consistent academic performance across engineering, science higher secondary, and secondary schooling."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {educationData.map((edu, index) => (
          <SectionCard
            key={edu.institution}
            variant={index === 0 ? 'orange' : 'white'}
            className="flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/20">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-bold text-orange-600">
                  {edu.period}
                </span>
              </div>

              <span className="mt-4 inline-block rounded-md bg-orange-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-orange-700">
                {edu.badge}
              </span>

              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
                {edu.institution}
              </h3>

              <p className="mt-2 text-sm font-medium text-slate-600">{edu.degree}</p>
            </div>

            <div className="mt-6 flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-3">
              <Award className="h-4 w-4 shrink-0 text-orange-500" />
              <span className="text-sm font-bold text-slate-900">{edu.score}</span>
            </div>
          </SectionCard>
        ))}
      </div>
    </section>
  );
}
