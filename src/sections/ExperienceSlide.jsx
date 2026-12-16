import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { experienceData } from '../data/portfolioData';

export default function ExperienceSlide() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t border-[#30291F] bg-[#0B0B0B] py-20 sm:py-28"
      aria-label="Experience"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SlideHeader
          badge="Experience"
          title="Internship"
          subtitle="Hands-on industry exposure applying artificial intelligence tools through guided engineering tasks."
        />

        <div className="space-y-6">
          {experienceData.map((item) => (
            <SectionCard key={item.organization} surface="secondary">
              <div className="flex flex-col justify-between gap-3 border-b border-[#30291F] pb-5 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F1E8]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#D4AF70]">
                    {item.organization}
                  </p>
                </div>

                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#A9A49B]">
                  {item.type} · {item.duration}
                </p>
              </div>

              <ul className="mt-5 space-y-2.5">
                {item.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-[1.7] text-[#A9A49B]"
                  >
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#D4AF70]" />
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
