import Reveal from '../components/Reveal';
import SectionBotanicalAccent from '../components/SectionBotanicalAccent';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { aboutData, personalInfo } from '../data/portfolioData';

export default function AboutSlide() {
  return (
    <section
      id="about"
      className="relative isolate scroll-mt-20 border-t border-[#393126]/70 bg-[#141414] py-20 sm:py-28"
      aria-label="About Me"
    >
      <SectionBotanicalAccent variant="about" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="01 · About Me"
            title="Engineering Mindset &"
            highlightWord="Focus"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={60} className="lg:col-span-5">
            <p className="text-base leading-[1.8] text-[#F5F1E8]/95 sm:text-[17px]">
              {aboutData.summary}
            </p>
            <div className="mt-6 border-t border-[#393126] pt-5 text-xs leading-relaxed text-[#B8B4AD]">
              <p className="font-medium text-[#E8C98A]">
                Government College of Engineering, Karad
              </p>
              <p className="mt-1">
                B.Tech. in Information Technology (2024–2028) · {personalInfo.location}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {aboutData.highlights.map((item, idx) => (
              <Reveal key={item.title} delay={100 + idx * 70}>
                <SectionCard variant="dark" className="h-full">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D4AF70]">
                    0{idx + 1} · {item.tag}
                  </p>
                  <h3 className="mt-3 font-serif-display text-xl font-medium text-[#F5F1E8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.7] text-[#B8B4AD]">
                    {item.description}
                  </p>
                </SectionCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
