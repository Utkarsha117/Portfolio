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
    <section id="skills" className="mx-auto w-full max-w-7xl py-6 sm:py-10" aria-label="Technical Skills">
      <SlideHeader
        badge="Technical Skills"
        title="Core Languages, Foundations & Tools"
        subtitle="Organized across programming languages, web technologies, databases, CS fundamentals, developer tooling, and focus areas."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, idx) => {
          const Icon = iconMap[category.icon] || Code2;
          const isWarm = idx % 2 === 1;
          return (
            <SectionCard
              key={category.title}
              variant={isWarm ? 'orange' : 'white'}
              className="flex flex-col"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/20">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {category.title}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-xl border px-3 py-1.5 text-sm font-medium transition-colors ${
                      isWarm
                        ? 'border-orange-200 bg-white text-slate-800 hover:border-orange-400 hover:text-orange-600'
                        : 'border-orange-200 bg-orange-50/70 text-slate-800 hover:border-orange-400 hover:bg-orange-100/70'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </SectionCard>
          );
        })}
      </div>
    </section>
  );
}
