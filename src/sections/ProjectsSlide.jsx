import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionBotanicalAccent from '../components/SectionBotanicalAccent';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { projectsData } from '../data/portfolioData';

export default function ProjectsSlide() {
  return (
    <section
      id="projects"
      className="relative isolate scroll-mt-20 border-t border-[#393126]/70 bg-[#141414] py-20 sm:py-28"
      aria-label="Projects"
    >
      <SectionBotanicalAccent variant="projects" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="03 · Selected Work"
            title="Featured"
            highlightWord="Projects"
            subtitle="Selected projects where I turn ideas into practical applications, experiment with technology, and solve meaningful problems."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {projectsData.map((project, index) => (
            <Reveal key={project.id} delay={index * 100}>
              <SectionCard
                variant="dark"
                className="project-card flex h-full flex-col p-7 sm:p-9"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#393126] pb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#393126] bg-[#141414] text-xs font-medium text-[#D4AF70]">
                      0{index + 1}
                    </span>
                    <FolderGit2 className="h-4 w-4 text-[#D4AF70]/75" />
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#393126] bg-[#141414] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#E8C98A] transition-colors hover:border-[#D4AF70]"
                  >
                    <span>Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF70]" />
                  </a>
                </div>

                <h3 className="mt-6 font-serif-display text-2xl font-normal text-[#F5F1E8] sm:text-[1.75rem]">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#D4AF70]">
                  {project.subtitle}
                </p>

                <ul className="mt-6 space-y-3">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-[1.7] text-[#B8B4AD]"
                    >
                      <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#D4AF70]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <div className="flex flex-wrap gap-2 border-t border-[#393126] pt-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#393126] bg-[#141414] px-3 py-1 text-xs text-[#F5F1E8]/85"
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
