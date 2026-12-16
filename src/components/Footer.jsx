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
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4AF70]/50 bg-[#191713] font-display text-xs font-extrabold text-[#D4AF70]">
              {personalInfo.initials}
            </span>
            <div>
              <p className="font-display text-base font-bold text-[#F5F1E8]">
                {personalInfo.name}
              </p>
              <p className="text-xs text-[#B8B4AD]">{personalInfo.location}</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-[#B8B4AD]">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>

        {/* Quick Navigation */}
        <div className="flex flex-wrap gap-2">
          {navSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(section.id);
              }}
              className="rounded-lg border border-[#393126] bg-[#191713] px-3 py-1 text-xs font-medium text-[#B8B4AD] transition-colors hover:border-[#D4AF70]/60 hover:text-[#E8C98A]"
            >
              {section.label}
            </a>
          ))}
        </div>

        {/* Social Media Links */}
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
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#393126] bg-[#191713] text-[#B8B4AD] transition-colors hover:border-[#D4AF70] hover:text-[#E8C98A]"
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
