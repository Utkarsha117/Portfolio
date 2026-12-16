import { Award, Calendar, GraduationCap } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { educationData } from '../data/portfolioData';

export default function EducationSlide() {
  return (
    <section
      id="education"
      className="relative mx-auto w-full max-w-7xl scroll-mt-20 py-8 sm:py-12"
      aria-label="Education"
    >
      <SlideHeader
        badge="My journey"
        title="Academic Education"
        subtitle="Consistent academic excellence across engineering, higher secondary science, and secondary schooling."
      />

      {/* Alternating Center-Axis Timeline */}
      <div className="relative mx-auto max-w-4xl">
        {/* Vertical Orange Gradient Spine */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-5 w-0.5 bg-gradient-to-b from-orange-500 via-amber-400 to-orange-100 sm:left-1/2 sm:-translate-x-1/2"
        />

        <div className="space-y-8 sm:space-y-10">
          {educationData.map((edu, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={edu.institution}
                className={`relative pl-14 sm:w-1/2 sm:pl-0 ${
                  isLeft ? 'sm:pr-12' : 'sm:ml-auto sm:pl-12'
                }`}
              >
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-3.5 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 ring-4 ring-orange-200 sm:top-8 ${
                    isLeft ? 'sm:left-auto sm:-right-[7px]' : 'sm:-left-[7px]'
                  }`}
                />

                <SectionCard variant={index === 0 ? 'orange' : 'white'}>
                  <div className="mb-3 flex flex-wrap items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/15 text-orange-600">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700">
                      <Calendar className="h-3 w-3 text-orange-500" />
                      {edu.period}
                    </span>
                    <span className="rounded-full bg-orange-500 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {edu.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug text-slate-900">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-600">{edu.degree}</p>

                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-300/60 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    <Award className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{edu.score}</span>
                  </div>
                </SectionCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
