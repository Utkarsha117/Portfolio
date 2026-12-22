import { GraduationCap } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionBotanicalAccent from '../components/SectionBotanicalAccent';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { educationData } from '../data/portfolioData';

export default function EducationSlide() {
  return (
    <section
      id="education"
      className="relative isolate scroll-mt-20 border-t border-[#393126]/70 bg-[#141414] py-20 sm:py-24"
      aria-label="Education"
    >
      <SectionBotanicalAccent variant="education" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="05 · Journey — Education"
            title="Academic"
            highlightWord="Chronicle"
            subtitle="Academic progression across engineering, science higher secondary, and secondary schooling."
          />
        </Reveal>

        <div className="relative mx-auto max-w-4xl">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-[#D4AF70] via-[#393126] to-transparent sm:left-1/2 sm:-translate-x-1/2"
          />

          <div className="space-y-8 sm:space-y-10">
            {educationData.map((edu, index) => {
              const isLeft = index % 2 === 0;
              return (
                <Reveal key={edu.institution} delay={index * 90}>
                  <div
                    className={`relative pl-12 sm:w-1/2 sm:pl-0 ${
                      isLeft ? 'sm:pr-12' : 'sm:ml-auto sm:pl-12'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-7 left-[10px] h-3 w-3 rounded-full border-2 border-[#141414] bg-[#D4AF70] sm:top-8 ${
                        isLeft ? 'sm:left-auto sm:-right-[6px]' : 'sm:-left-[6px]'
                      }`}
                    />

                    <SectionCard variant="dark">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#D4AF70]">
                          <GraduationCap className="h-3.5 w-3.5" />
                          {edu.period}
                        </span>
                        <span className="rounded-full border border-[#393126] bg-[#141414] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#B8B4AD]">
                          {edu.badge}
                        </span>
                      </div>

                      <h3 className="font-serif-display text-xl font-medium leading-snug text-[#F5F1E8]">
                        {edu.institution}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#B8B4AD]">{edu.degree}</p>

                      <div className="mt-4 border-t border-[#393126] pt-3">
                        <p className="text-xs font-medium tracking-wide text-[#E8C98A]">
                          {edu.score}
                        </p>
                      </div>
                    </SectionCard>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
