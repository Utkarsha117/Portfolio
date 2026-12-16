import { Code2, Cpu, Database, Globe, Sparkles, Wrench } from 'lucide-react';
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
      className="scroll-mt-16 border-t border-[#30291F] bg-[#0B0B0B] py-20 sm:py-28"
      aria-label="Technical Skills"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SlideHeader
          badge="Skills"
          title="Technical Foundations & Tooling"
          subtitle="Core programming languages, web technologies, databases, computer science fundamentals, and areas of interest."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <SectionCard key={category.title} surface="secondary" className="flex flex-col">
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0 text-[#D4AF70]" />
                  <h3 className="font-display text-base font-medium text-[#F5F1E8]">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#30291F] bg-[#0B0B0B] px-2.5 py-1 text-xs text-[#A9A49B] transition-colors hover:border-[#D4AF70]/45 hover:text-[#F5F1E8]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SectionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
