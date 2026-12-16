import { Github, Linkedin, Code2, Terminal } from 'lucide-react';
import { personalInfo, slidesMeta } from '../data/portfolioData';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  code: Code2,
  terminal: Terminal,
};

export default function Footer({ onSelectSlide }) {
  return (
    <footer className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/70 p-6">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 font-display text-xs font-extrabold text-white">
              {personalInfo.initials}
            </span>
            <div>
              <p className="font-display text-base font-bold text-slate-900">
                {personalInfo.name}
              </p>
              <p className="text-xs text-slate-600">{personalInfo.location}</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            © {new Date().getFullYear()} {personalInfo.name}. Built with React, Vite & Tailwind CSS.
          </p>
        </div>

        {/* Quick Navigation */}
        <div className="flex flex-wrap gap-2">
          {slidesMeta.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelectSlide(index)}
              className="rounded-lg border border-orange-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-orange-400 hover:text-orange-600"
            >
              {slide.label}
            </button>
          ))}
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-2">
          {personalInfo.socials.map((social) => {
            const Icon = iconMap[social.icon] || Github;
            return (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-orange-200 bg-white text-slate-700 transition-all hover:-translate-y-0.5 hover:border-orange-400 hover:bg-orange-500 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
