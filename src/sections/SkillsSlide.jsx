import { useState } from 'react';
import { BrainCog, CircuitBoard, Cpu, Cog, Database, Wrench } from 'lucide-react';
import Reveal from '../components/Reveal';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  code: Cog,
  globe: CircuitBoard,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
  sparkles: BrainCog,
};

const skillDescriptions = {
  'C++': 'Object-oriented programming language',
  C: 'Foundational systems programming language',
  Python: 'Versatile language for software and data work',
  HTML: 'Markup for structuring web pages',
  CSS: 'Styling and layout for the web',
  MySQL: 'Relational database management system',
  MongoDB: 'Document-oriented database',
  Firebase: 'Backend and cloud data platform',
  'Data Structures and Algorithms': 'Methods for organizing data and solving problems',
  'Object-Oriented Programming': 'Design built around objects and reusable models',
  DBMS: 'Principles for managing structured data',
  'Operating Systems': 'Foundations of system software',
  Git: 'Distributed version control',
  GitHub: 'Platform for collaborative code hosting',
  'Visual Studio Code': 'Editor for writing and managing code',
  'Jupyter Notebook': 'Interactive environment for code and notes',
  'Artificial Intelligence': 'Exploration of intelligent computing',
  'AIoT Systems': 'Intersection of AI and connected devices',
  'Web Application Development': 'Building interactive web experiences',
};

const skillItems = skillCategories.flatMap((category) =>
  category.skills.map((skill) => ({
    category,
    skill,
    description: skillDescriptions[skill],
  }))
);

const categories = ['All', ...skillCategories.map(({ title }) => title)];

const categoryLabels = {
  'Programming Languages': 'PROGRAMMING',
  'Web Development': 'WEB DEV',
  Databases: 'DATABASE',
  'Computer Science Concepts': 'CS THEORY',
  Tools: 'TOOLS',
  'Areas of Interest': 'INTERESTS',
};

function SkillCard({ category, skill, description, index }) {
  const Icon = iconMap[category.icon] || Cog;

  return (
    <Reveal delay={index * 35} className="h-full">
      <article className="skill-card group">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#705634]/50 bg-[#211d16]/75 text-[#C5A36A] transition-colors duration-300 group-hover:text-[#D4AF70]">
                <Icon aria-hidden="true" className="h-[17px] w-[17px]" strokeWidth={1.7} />
              </span>
              <h3 className="break-words pt-0.5 text-sm font-semibold leading-snug text-[#F2EEE6] [overflow-wrap:anywhere]">
                {skill}
              </h3>
            </div>
            <span className="skill-category-badge shrink-0">
              {categoryLabels[category.title] || category.title}
            </span>
          </div>
          <p className="skill-description mt-4">
            {description}
          </p>
        </div>

        <div className="skill-card-footer">
          <div aria-hidden="true" className="skill-progress-track">
            <span className="skill-progress-fill" />
          </div>
          <span className="skill-projects-pill">
            Coursework &amp; Projects
          </span>
        </div>
      </article>
    </Reveal>
  );
}

export default function SkillsSlide() {
  const [activeCategory, setActiveCategory] = useState('All');
  const visibleSkills =
    activeCategory === 'All'
      ? skillItems
      : skillItems.filter(({ category }) => category.title === activeCategory);

  return (
    <section
      id="skills"
      className="skills-section relative isolate scroll-mt-24 border-t border-[#393126]/70 bg-[#0B0B0B] pt-20 pb-14 sm:pt-24 sm:pb-20"
      aria-label="Technical Skills"
    >
      <div aria-hidden="true" className="skills-scene-overlay" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-7 max-w-3xl sm:mb-8">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D4AF70] sm:text-[11px]">
            02 · Technical Skills
          </p>
          <h2 className="mt-2 font-serif-display text-3xl font-normal leading-tight tracking-[-0.01em] text-[#F5F1E8] sm:text-4xl lg:text-[2.75rem]">
            Foundations & <span className="italic text-[#D4AF70]">Tooling</span>
          </h2>
          <p className="mt-2.5 max-w-2xl text-sm leading-[1.7] text-[#B8B4AD] sm:text-[15px]">
            A growing toolkit built through coursework, hands-on projects, and continuous learning.
          </p>
        </Reveal>

        <div className="skills-filter-row mb-5">
          <div aria-label="Filter skills by category" className="skills-filter-pills">
            {categories.map((category) => {
              const isActive = category === activeCategory;
              const count =
                category === 'All'
                  ? skillItems.length
                  : skillCategories.find(({ title }) => title === category)?.skills.length || 0;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-3.5 py-2 text-[10px] font-medium transition-[border-color,background-color,color,box-shadow] duration-200 sm:text-[11px] ${
                    isActive
                      ? 'border-[#D4AF6A]/70 bg-[#2a2419] text-[#E1C17F] shadow-[0_0_12px_rgba(212,175,106,0.12)]'
                      : 'border-[#393126] bg-[#141311] text-[#B8B4AD] hover:border-[#705634] hover:text-[#E2DDD3]'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
          <p className="skills-filter-count whitespace-nowrap">
            Showing {visibleSkills.length} skills
          </p>
        </div>

        <div className="skills-grid">
          {visibleSkills.map(({ category, skill, description }, index) => (
            <SkillCard
              key={`${category.title}-${skill}`}
              category={category}
              skill={skill}
              description={description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
