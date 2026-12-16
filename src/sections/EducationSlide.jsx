import { Award, Calendar, GraduationCap } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { educationData } from '../data/portfolioData';

export default function EducationSlide() {
  return (
    <section
      id="education"
      className="scroll-mt-16 border-t border-[#393126]/60 bg-[#141414] py-20 sm:py-28"
      aria-label="Education"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideHeader
          badge="My journey"
          title="Academic Education"
          subtitle="Consistent academic foundation across engineering, higher secondary science, and secondary schooling."
        />

        {/* Alternating Center-Axis Timeline */}
        <div className="relative mx-auto max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-[#D4AF70] via-[#393126] to-transparent sm:left-1/2 sm:-translate-x-1/2"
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
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 left-3.5 h-3.5 w-3.5 rounded-full border-2 border-[#0B0B0B] bg-[#D4AF70] ring-4 ring-[#393126]/60 sm:top-8 ${
                      isLeft ? 'sm:left-auto sm:-right-[7px]' : 'sm:-left-[7px]'
                    }`}
                  />

                  <SectionCard>
                    <div className="mb-3 flex flex-wrap items-center gap-2.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#393126] bg-[#141414] text-[#D4AF70]">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#393126] bg-[#141414] px-3 py-1 text-xs font-medium text-[#E8C98A]">
                        <Calendar className="h-3 w-3 text-[#D4AF70]" />
                        {edu.period}
                      </span>
                      <span className="rounded-full border border-[#D4AF70]/50 bg-[#141414] px-2.5 py-0.5 text-[11px] font-semibold text-[#D4AF70]">
                        {edu.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug text-[#F5F1E8]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#B8B4AD]">{edu.degree}</p>

                    <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF70]/40 bg-[#141414] px-3.5 py-1 text-xs font-semibold text-[#E8C98A]">
                      <Award className="h-3.5 w-3.5 text-[#D4AF70]" />
                      <span>{edu.score}</span>
                    </div>
                  </SectionCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
