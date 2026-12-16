import { Briefcase, Calendar } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSlide() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-[#34435A] bg-[#101827] py-20 sm:py-24"
      aria-label="Experience"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="04 · Journey — Experience"
            title="Internship"
            highlightWord="Experience"
            subtitle="Practical industry exposure applying artificial intelligence tools through guided engineering tasks."
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-[#34435A] sm:left-3"
          />

          <div className="space-y-6">
            {experienceData.map((item) => (
              <Reveal key={item.organization}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[1.28rem] h-2.5 w-2.5 rounded-full border-2 border-[#101827] bg-[#A7BCE0] sm:-left-[2.05rem]"
                  />

                  <SectionCard className="max-w-4xl">
                    <div className="flex flex-col justify-between gap-4 border-b border-[#34435A] pb-5 sm:flex-row sm:items-center">
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#34435A] bg-[#172235] text-[#A7BCE0]">
                          <Briefcase className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="font-heading text-xl font-semibold text-[#F1F4F8]">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-[#A7BCE0]">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-md border border-[#34435A] bg-[#172235] px-3 py-1 text-xs font-medium text-[#B8C2D1]">
                          <Calendar className="h-3.5 w-3.5 text-[#718BAF]" />
                          {item.duration}
                        </span>
                        <span className="rounded-md border border-[#718BAF]/50 bg-[#172235] px-3 py-1 text-xs font-medium text-[#A7BCE0]">
                          {item.type}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-[1.7] text-[#B8C2D1]"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#718BAF]" />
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
