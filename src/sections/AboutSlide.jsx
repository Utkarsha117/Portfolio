import { Code2, Compass, Cpu, Sparkles, Target, User } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { aboutData } from '../data/portfolioData';

const cardThemes = [
  {
    icon: User,
    title: 'Who I Am',
    text: aboutData.summary,
  },
  {
    icon: Target,
    title: 'Problem Solving & Development',
    text: 'Solved 250+ coding problems across practice platforms and built practical web applications using C++, Python, data structures, databases, and frontend development.',
  },
  {
    icon: Compass,
    title: 'Interests & Exploration',
    text: 'Exploring software development, machine learning, and AIoT systems while growing through teamwork, leadership, and collaborative engineering.',
  },
];

const statIcons = [Code2, Sparkles, Cpu, Target];

export default function AboutSlide() {
  return (
    <section
      id="about"
      className="mx-auto w-full max-w-7xl scroll-mt-20 py-8 sm:py-12"
      aria-label="About Me"
    >
      <SlideHeader
        badge="Get to know me"
        title="About Me"
        subtitle="Information Technology undergraduate passionate about turning fundamentals into practical software and machine learning solutions."
      />

      {/* 3-Column Glow Cards matching reference aesthetic */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {cardThemes.map((card, idx) => {
          const Icon = card.icon;
          return (
            <SectionCard key={card.title} variant={idx === 1 ? 'orange' : 'white'}>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/25 text-orange-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-3 font-display text-lg font-bold text-slate-900">
                {card.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">{card.text}</p>
            </SectionCard>
          );
        })}
      </div>

      {/* Highlight Badges Row */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {aboutData.highlights.map((item, idx) => {
          const Icon = statIcons[idx] || Code2;
          return (
            <SectionCard key={item.title} variant="white" className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-semibold text-orange-600">
                  {item.tag}
                </span>
              </div>
              <h4 className="mt-3 font-display text-sm font-bold text-slate-900">
                {item.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {item.description}
              </p>
            </SectionCard>
          );
        })}
      </div>
    </section>
  );
}
