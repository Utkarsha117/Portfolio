import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { projectsData } from '../data/portfolioData';

export default function ProjectsSlide() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-[#34435A] bg-[#172235] py-20 sm:py-28"
      aria-label="Projects"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="03 · Selected Work"
            title="Featured"
            highlightWord="Projects"
            subtitle="Practical software and machine learning applications built with OCR, Firebase, Python, and Random Forest evaluation."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {projectsData.map((project, index) => (
            <Reveal key={project.id} delay={index * 100}>
              <SectionCard className="flex h-full flex-col sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-[#34435A] pb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34435A] bg-[#172235] text-xs font-semibold text-[#A7BCE0]">
                      0{index + 1}
                    </span>
                    <FolderGit2 className="h-4 w-4 text-[#718BAF]" />
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#34435A] bg-[#172235] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#A7BCE0] transition-colors hover:border-[#A7BCE0] hover:bg-[#A7BCE0] hover:text-[#101827]"
                  >
                    <span>View GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <h3 className="mt-6 font-heading text-xl font-semibold text-[#F1F4F8] sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#A7BCE0]">
                  {project.subtitle}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-[1.7] text-[#B8C2D1]"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#718BAF]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <div className="flex flex-wrap gap-2 border-t border-[#34435A] pt-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#34435A] bg-[#172235] px-2.5 py-1 text-xs font-medium text-[#A7BCE0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </SectionCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
