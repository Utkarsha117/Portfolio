import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSlide() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-[#393126]/60 bg-[#0B0B0B] py-20 sm:py-28"
      aria-label="Experience"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideHeader
          badge="Where I've worked"
          title="Internship Experience"
          subtitle="Hands-on industry exposure exploring applied AI tools through guided, task-based engineering activities."
        />

        <div className="mx-auto max-w-4xl space-y-6">
          {experienceData.map((item) => (
            <SectionCard key={item.organization} className="sm:p-9">
              <div className="flex flex-col justify-between gap-4 border-b border-[#393126] pb-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF70]/50 bg-[#141414] text-[#D4AF70]">
                    <Briefcase className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F5F1E8]">
                      {item.organization}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#D4AF70]">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#393126] bg-[#141414] px-3.5 py-1 text-xs font-medium text-[#E8C98A]">
                    <Calendar className="h-3.5 w-3.5 text-[#D4AF70]" />
                    {item.duration}
                  </span>
                  <span className="rounded-full border border-[#D4AF70]/50 bg-[#141414] px-3 py-1 text-xs font-semibold text-[#D4AF70]">
                    {item.type}
                  </span>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#B8B4AD] sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF70]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
