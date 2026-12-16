import { ArrowUpRight, CheckCircle2, FolderGit2 } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { projectsData } from '../data/portfolioData';

export default function ProjectsSlide() {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-7xl scroll-mt-20 py-8 sm:py-12"
      aria-label="Projects"
    >
      <SlideHeader
        badge="Things I've built"
        title="Featured Projects"
        subtitle="Practical software and machine learning applications linked directly to their GitHub repositories."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projectsData.map((project, index) => (
          <SectionCard
            key={project.id}
            variant={index === 1 ? 'orange' : 'white'}
            className="flex flex-col"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/25 text-orange-600">
                <FolderGit2 className="h-6 w-6" />
              </span>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-orange-600 transition-colors hover:border-orange-400 hover:bg-orange-50"
              >
                <span>GitHub Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <h3 className="font-display text-xl font-bold text-slate-900">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-semibold text-orange-600">
              {project.subtitle}
            </p>

            <ul className="mt-4 space-y-2.5">
              {project.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap gap-2 border-t border-orange-100 pt-5 mt-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </SectionCard>
        ))}
      </div>
    </section>
  );
}
