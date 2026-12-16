import { Code2, Github, Linkedin, Terminal } from 'lucide-react';
import { navSections, personalInfo } from '../data/portfolioData';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  code: Code2,
  terminal: Terminal,
};

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#393126] bg-[#0B0B0B] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="flex items-center gap-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#393126] bg-[#141414] font-serif-display text-xs font-medium text-[#D4AF70]">
            {personalInfo.initials}
          </span>
          <div>
            <p className="font-serif-display text-lg font-medium text-[#F5F1E8]">
              {personalInfo.name}
            </p>
            <p className="text-xs text-[#B8B4AD]">
              © {new Date().getFullYear()} · {personalInfo.location}
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
          {navSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(section.id);
              }}
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#B8B4AD] transition-colors hover:text-[#D4AF70]"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#393126] bg-[#141414] text-[#B8B4AD] transition-colors hover:border-[#D4AF70] hover:text-[#E8C98A]"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
