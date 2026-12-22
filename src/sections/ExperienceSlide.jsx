import { Briefcase } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionBotanicalAccent from '../components/SectionBotanicalAccent';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSlide() {
  return (
    <section
      id="experience"
      className="relative isolate scroll-mt-20 border-t border-[#393126]/70 bg-[#0B0B0B] py-20 sm:py-24"
      aria-label="Experience"
    >
      <SectionBotanicalAccent variant="experience" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="04 · Journey — Experience"
            title="Internship"
            highlightWord="Timeline"
            subtitle="Applied industry learning exploring artificial intelligence tools and task-based workflows."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-gradient-to-b from-[#D4AF70] via-[#393126] to-transparent sm:left-3"
          />

          <div className="space-y-6">
            {experienceData.map((item) => (
              <Reveal key={item.organization}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[1.28rem] h-3 w-3 rounded-full border-2 border-[#0B0B0B] bg-[#D4AF70] sm:-left-[2.05rem]"
                  />

                  <SectionCard variant="surface" className="max-w-4xl sm:p-8">
                    <div className="flex flex-col justify-between gap-4 border-b border-[#393126] pb-5 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#393126] bg-[#0B0B0B] text-[#D4AF70]">
                          <Briefcase className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="font-serif-display text-2xl font-normal text-[#F5F1E8]">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-[#D4AF70]">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex self-start rounded-full border border-[#393126] bg-[#0B0B0B] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#E8C98A] sm:self-auto">
                        {item.type} · {item.duration}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-[1.7] text-[#B8B4AD]"
                        >
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#D4AF70]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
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
