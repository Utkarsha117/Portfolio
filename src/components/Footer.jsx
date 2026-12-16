import { Code2, Github, Linkedin, Terminal } from 'lucide-react';
import { navSections, personalInfo } from '../data/portfolioData';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  code: Code2,
  terminal: Terminal,
};

export default function Footer({ onNavigate }) {
  const links = navSections.filter((s) => s.id !== 'home');

  return (
    <footer className="border-t border-[#30291F] bg-[#0B0B0B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-[#F5F1E8]">
            {personalInfo.name}
          </p>
          <p className="mt-1 text-xs text-[#A9A49B]">
            © {new Date().getFullYear()} {personalInfo.shortName} · {personalInfo.location}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
          {links.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(section.id);
              }}
              className="text-xs font-medium text-[#A9A49B] transition-colors hover:text-[#D4AF70]"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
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
                className="text-[#A9A49B] transition-colors hover:text-[#D4AF70]"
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
