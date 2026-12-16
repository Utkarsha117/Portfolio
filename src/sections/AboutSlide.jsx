import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { aboutData, personalInfo } from '../data/portfolioData';

export default function AboutSlide() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-[#30291F] bg-[#141414] py-20 sm:py-28"
      aria-label="About Me"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SlideHeader
          badge="About"
          title="Background & Engineering Focus"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Summary */}
          <div className="lg:col-span-5">
            <p className="text-base leading-[1.8] text-[#F5F1E8]/95">
              {aboutData.summary}
            </p>
            <div className="mt-6 border-t border-[#30291F] pt-5 text-xs leading-relaxed text-[#A9A49B]">
              <p>Government College of Engineering, Karad</p>
              <p className="mt-1">B.Tech. in Information Technology (2024–2028) · {personalInfo.location}</p>
            </div>
          </div>

          {/* 4 Minimal Focus Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {aboutData.highlights.map((item, idx) => (
              <SectionCard key={item.title} surface="primary" className="p-5 sm:p-6">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#D4AF70]">
                  0{idx + 1} · {item.tag}
                </span>
                <h3 className="mt-2.5 font-display text-base font-medium text-[#F5F1E8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-[#A9A49B]">
                  {item.description}
                </p>
              </SectionCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
