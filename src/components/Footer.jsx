import { ArrowUp, Code2, Github, Linkedin, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  code: Code2,
  terminal: Terminal,
};

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[#34435A] bg-[#101827] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-heading text-lg font-medium text-[#F1F4F8]">
            {personalInfo.name}
          </p>
          <p className="mt-1 text-xs text-[#B8C2D1]">
            © {new Date().getFullYear()} · {personalInfo.role} · {personalInfo.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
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
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34435A] bg-[#172235] text-[#B8C2D1] transition-colors hover:border-[#A7BCE0] hover:text-[#F1F4F8]"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            );
          })}
        </div>

        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 rounded-lg border border-[#34435A] bg-[#172235] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B8C2D1] transition-colors hover:border-[#A7BCE0] hover:text-[#F1F4F8]"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#A7BCE0]" />
        </a>
      </div>
    </footer>
  );
}
