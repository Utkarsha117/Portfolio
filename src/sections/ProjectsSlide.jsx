import { ArrowUpRight, CheckCircle2, FolderGit2 } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { projectsData } from '../data/portfolioData';

export default function ProjectsSlide() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-[#393126]/60 bg-[#141414] py-20 sm:py-28"
      aria-label="Projects"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideHeader
          badge="Things I've built"
          title="Featured Projects"
          subtitle="Practical software and machine learning applications linked directly to their GitHub repositories."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projectsData.map((project, index) => (
            <SectionCard key={project.id} className="flex flex-col">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF70]/40 bg-[#141414] font-mono text-xs font-bold text-[#D4AF70]">
                    0{index + 1}
                  </span>
                  <FolderGit2 className="h-5 w-5 text-[#D4AF70]/70" />
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#393126] bg-[#141414] px-3.5 py-1.5 text-xs font-semibold text-[#E8C98A] transition-colors hover:border-[#D4AF70]"
                >
                  <span>GitHub Repo</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF70]" />
                </a>
              </div>

              <h3 className="font-display text-xl font-bold text-[#F5F1E8]">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#D4AF70]">
                {project.subtitle}
              </p>

              <ul className="mt-5 space-y-2.5">
                {project.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#B8B4AD]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF70]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 border-t border-[#393126] pt-5 mt-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#393126] bg-[#141414] px-3 py-1 text-xs font-medium text-[#E8C98A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SectionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
