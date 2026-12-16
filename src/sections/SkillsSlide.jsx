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
      className="scroll-mt-20 border-t border-[#34435A] bg-[#101827] py-20 sm:py-28"
      aria-label="Technical Skills"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="02 · Skills"
            title="Technical Foundations &"
            highlightWord="Tooling"
            subtitle="Programming languages, web technologies, databases, computer science core concepts, and engineering tools."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <Reveal key={category.title} delay={idx * 60}>
                <SectionCard className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b border-[#34435A] pb-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34435A] bg-[#172235] text-[#A7BCE0]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-heading text-base font-semibold text-[#F1F4F8]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="text-[11px] font-medium text-[#718BAF]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#34435A] bg-[#172235] px-3 py-1.5 text-xs font-medium text-[#B8C2D1] transition-colors hover:border-[#718BAF] hover:text-[#F1F4F8]"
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
