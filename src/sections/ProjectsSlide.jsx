import { ArrowUpRight, CheckCircle2, FolderGit2, Github } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { projectsData } from '../data/portfolioData';

export default function ProjectsSlide() {
  return (
    <section id="projects" className="mx-auto w-full max-w-7xl py-6 sm:py-10" aria-label="Projects">
      <SlideHeader
        badge="Featured Projects"
        title="Software & Machine Learning Projects"
        subtitle="Practical solutions built with OCR, Firebase, Python, and Random Forest modeling — linked directly to source repositories."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {projectsData.map((project, index) => (
          <SectionCard
            key={project.id}
            variant={index === 0 ? 'white' : 'orange'}
            className="flex flex-col justify-between"
          >
            <div>
              {/* Card Top Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 font-display text-sm font-extrabold text-white shadow-sm shadow-orange-500/25">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="text-xs font-semibold text-orange-600">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
                <FolderGit2 className="h-5 w-5 shrink-0 text-orange-400" />
              </div>

              {/* Technology Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-orange-200 bg-white px-2.5 py-1 text-xs font-semibold text-orange-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Highlights */}
              <ul className="mt-5 space-y-2.5">
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Link */}
            <div className="mt-6 flex items-center justify-between border-t border-orange-200/80 pt-4">
              <span className="text-xs font-medium text-slate-500">
                Source Repository on GitHub
              </span>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-orange-500/20 transition-all hover:bg-orange-600"
              >
                <Github className="h-4 w-4" />
                <span>View Repository</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </SectionCard>
        ))}
      </div>
    </section>
  );
}
