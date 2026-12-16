import { GraduationCap } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { educationData } from '../data/portfolioData';

export default function EducationSlide() {
  return (
    <section
      id="education"
      className="scroll-mt-20 border-t border-[#34435A] bg-[#172235] py-20 sm:py-24"
      aria-label="Education"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="05 · Journey — Education"
            title="Academic"
            highlightWord="Timeline"
            subtitle="Consistent academic foundation across engineering, higher secondary science, and secondary schooling."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[#A7BCE0] via-[#34435A] to-transparent sm:left-3"
          />

          <div className="space-y-6">
            {educationData.map((edu, idx) => (
              <Reveal key={edu.institution} delay={idx * 80}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[1.28rem] h-2.5 w-2.5 rounded-full border-2 border-[#172235] bg-[#A7BCE0] sm:-left-[2.05rem]"
                  />

                  <SectionCard className="max-w-4xl">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#34435A] pb-4">
                      <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A7BCE0]">
                        <GraduationCap className="h-3.5 w-3.5 text-[#718BAF]" />
                        {edu.period}
                      </span>
                      <span className="rounded-md border border-[#34435A] bg-[#172235] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B8C2D1]">
                        {edu.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-heading text-lg font-semibold text-[#F1F4F8] sm:text-xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#B8C2D1]">{edu.degree}</p>

                    <p className="mt-4 text-xs font-medium tracking-wide text-[#A7BCE0]">
                      {edu.score}
                    </p>
                  </SectionCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
