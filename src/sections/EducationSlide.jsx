import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { educationData } from '../data/portfolioData';

export default function EducationSlide() {
  return (
    <section
      id="education"
      className="scroll-mt-16 border-t border-[#30291F] bg-[#141414] py-20 sm:py-28"
      aria-label="Education"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SlideHeader
          badge="Education"
          title="Academic Background"
          subtitle="Academic milestones across engineering, higher secondary science, and secondary schooling."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {educationData.map((edu) => (
            <SectionCard key={edu.institution} surface="primary" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#D4AF70]">{edu.period}</span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#A9A49B]">
                    {edu.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-medium leading-snug text-[#F5F1E8]">
                  {edu.institution}
                </h3>
                <p className="mt-2 text-sm text-[#A9A49B]">{edu.degree}</p>
              </div>

              <div className="mt-6 border-t border-[#30291F] pt-4">
                <p className="text-sm font-medium text-[#F5F1E8]">{edu.score}</p>
              </div>
            </SectionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
