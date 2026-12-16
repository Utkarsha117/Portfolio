import { ArrowUpRight } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { projectsData } from '../data/portfolioData';

export default function ProjectsSlide() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-[#30291F] bg-[#141414] py-20 sm:py-28"
      aria-label="Projects"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SlideHeader
          badge="Selected Work"
          title="Projects"
          subtitle="Software and machine learning systems built to solve practical academic and analytical problems."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projectsData.map((project, index) => (
            <SectionCard key={project.id} surface="primary" className="flex flex-col">
              <div className="flex items-center justify-between gap-4 border-b border-[#30291F] pb-4">
                <span className="text-xs font-medium tracking-[0.16em] text-[#D4AF70]">
                  PROJECT 0{index + 1}
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#D4AF70] transition-opacity hover:opacity-80"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-[#F5F1E8]">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#A9A49B]">
                {project.subtitle}
              </p>

              <ul className="mt-5 space-y-2.5">
                {project.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-[1.65] text-[#A9A49B]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4AF70]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <div className="flex flex-wrap gap-2 border-t border-[#30291F] pt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#30291F] bg-[#141414] px-2.5 py-1 text-xs text-[#F5F1E8]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </SectionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
