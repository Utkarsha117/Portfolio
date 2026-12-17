import { Code2, Cpu, Database, Globe, Sparkles, Wrench } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  code: Code2,
  globe: Globe,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
  sparkles: Sparkles,
};

export default function SkillsSlide() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-[#393126]/70 bg-[#0B0B0B] py-20 sm:py-28"
      aria-label="Technical Skills"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="02 · Technical Skills"
            title="Foundations &"
            highlightWord="Tooling"
            subtitle="Core programming languages, web technologies, databases, computer science principles, and areas of interest."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <Reveal key={category.title} delay={idx * 65}>
                <SectionCard variant="surface" className="h-full">
                  <div className="flex items-center justify-between border-b border-[#393126] pb-4">
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-[#D4AF70]" />
                      <h3 className="font-serif-display text-xl font-medium text-[#F5F1E8]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-medium text-[#B8B4AD]/70">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-[#393126] bg-[#0B0B0B] px-3 py-1 text-xs text-[#F5F1E8]/90 transition-colors hover:border-[#D4AF70]/60 hover:text-[#E8C98A]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SectionCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
