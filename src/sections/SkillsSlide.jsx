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
      className="scroll-mt-16 border-t border-[#393126]/60 bg-[#0B0B0B] py-20 sm:py-28"
      aria-label="Technical Skills"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideHeader
          badge="What I work with"
          title="Technical Skills"
          subtitle="Core programming languages, web technologies, databases, computer science foundations, tools, and areas of interest."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = iconMap[category.icon] || Code2;
            return (
              <SectionCard key={category.title} className="flex flex-col">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#393126] bg-[#141414] text-[#D4AF70]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#F5F1E8]">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#393126] bg-[#141414] px-3.5 py-1 text-xs font-medium text-[#F5F1E8] transition-colors hover:border-[#D4AF70]/60 hover:text-[#E8C98A] sm:text-sm"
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
