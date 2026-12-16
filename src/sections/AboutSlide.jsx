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
      className="scroll-mt-16 border-t border-[#393126]/60 bg-[#141414] py-20 sm:py-28"
      aria-label="About Me"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideHeader
          badge="Get to know me"
          title="About Me"
          subtitle="Information Technology undergraduate focused on turning computer science fundamentals into practical software and machine learning solutions."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cardThemes.map((card) => {
            const Icon = card.icon;
            return (
              <SectionCard key={card.title}>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#393126] bg-[#141414] text-[#D4AF70]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mb-3 font-display text-lg font-bold text-[#F5F1E8]">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#B8B4AD]">{card.text}</p>
              </SectionCard>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {aboutData.highlights.map((item, idx) => {
            const Icon = statIcons[idx] || Code2;
            return (
              <SectionCard key={item.title} className="p-5 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#393126] bg-[#141414] text-[#D4AF70]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="rounded-full border border-[#393126] bg-[#141414] px-2.5 py-0.5 text-[11px] font-medium text-[#E8C98A]">
                    {item.tag}
                  </span>
                </div>
                <h4 className="mt-3.5 font-display text-sm font-bold text-[#F5F1E8]">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#B8B4AD]">
                  {item.description}
                </p>
              </SectionCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
