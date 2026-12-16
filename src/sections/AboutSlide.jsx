import Reveal from '../components/Reveal';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { aboutData, personalInfo } from '../data/portfolioData';

export default function AboutSlide() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-[#34435A] bg-[#172235] py-20 sm:py-28"
      aria-label="About Me"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="01 · About"
            title="Engineering Focus &"
            highlightWord="Background"
            subtitle="Information Technology undergraduate combining computer science fundamentals with hands-on web and machine learning development."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5" delay={60}>
            <div className="rounded-xl border border-[#34435A] bg-[#101827] p-6 sm:p-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#718BAF]">
                Profile Summary
              </p>
              <p className="mt-4 text-base leading-[1.8] text-[#F1F4F8]">
                {aboutData.summary}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#34435A] pt-5 text-xs">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#718BAF]">
                    Institution
                  </p>
                  <p className="mt-1 font-medium text-[#F1F4F8]">
                    GCE Karad
                  </p>
                  <p className="text-[#B8C2D1]">B.Tech. IT (2024–2028)</p>
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#718BAF]">
                    Location &amp; CGPA
                  </p>
                  <p className="mt-1 font-medium text-[#A7BCE0]">
                    CGPA: 8.52 / 10
                  </p>
                  <p className="text-[#B8C2D1]">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {aboutData.highlights.map((item, idx) => (
              <Reveal key={item.title} delay={100 + idx * 70}>
                <SectionCard className="h-full">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A7BCE0]">
                    0{idx + 1} · {item.tag}
                  </p>
                  <h3 className="mt-3 font-heading text-lg font-semibold text-[#F1F4F8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.7] text-[#B8C2D1]">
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
