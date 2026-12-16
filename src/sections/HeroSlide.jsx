import {
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import profileBlurredImg from '../assets/profile-blurred.jpg';
import { personalInfo } from '../data/portfolioData';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  code: Code2,
  terminal: Terminal,
};

export default function HeroSlide({ onNavigate }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-[#0B0B0B] py-14 sm:py-20"
      aria-label="Home"
    >
      {/* Minimal architectural gold hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212, 175, 112, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 112, 0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black, transparent)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col-reverse items-center justify-between gap-12 px-4 sm:px-6 lg:flex-row lg:gap-16 lg:px-8">
        {/* Intro Column */}
        <div className="animate-fade-up max-w-3xl text-center lg:text-left">
          <div className="mb-6 flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#393126] bg-[#191713] px-4 py-1.5 text-xs font-medium text-[#E8C98A] sm:text-sm">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF70]" />
              <span>{personalInfo.location}</span>
            </span>
          </div>

          <h1 className="font-display text-3xl font-extrabold leading-[1.14] tracking-tight text-[#F5F1E8] sm:text-5xl lg:text-[3.25rem] xl:text-6xl">
            Hi, I&apos;m{' '}
            <span className="text-gold-gradient">{personalInfo.name}</span>
          </h1>

          <p className="mt-5 font-display text-lg font-semibold text-[#D4AF70] sm:text-2xl">
            {personalInfo.role}
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#B8B4AD] sm:text-lg lg:mx-0">
            {personalInfo.heroDescription}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF70] to-[#E8C98A] px-6 py-3 text-sm font-bold text-[#0B0B0B] transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
            >
              <FolderGit2 className="h-4 w-4" />
              <span>View My Projects</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF70]/50 bg-[#191713] px-6 py-3 text-sm font-semibold text-[#E8C98A] transition-all duration-300 hover:border-[#E8C98A] hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4 text-[#D4AF70]" />
              <span>Contact Me</span>
            </button>

            <a
              href={personalInfo.resumePath}
              download="Utkarsha_Ghanvat_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[#393126] bg-[#141414] px-6 py-3 text-sm font-semibold text-[#F5F1E8] transition-all duration-300 hover:border-[#D4AF70]/60 hover:text-[#E8C98A] hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4 text-[#D4AF70]" />
              <span>Download Resume</span>
            </a>

            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#393126] bg-[#141414] px-5 py-3 text-sm font-semibold text-[#B8B4AD] transition-all duration-300 hover:border-[#D4AF70]/60 hover:text-[#F5F1E8] hover:-translate-y-0.5"
            >
              <ExternalLink className="h-4 w-4 text-[#D4AF70]" />
              <span>View Resume</span>
            </a>
          </div>

          {/* Profile Links Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            {personalInfo.socials.map((social) => {
              const Icon = iconMap[social.icon] || Github;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#393126] bg-[#191713] px-3.5 py-1.5 text-xs font-medium text-[#B8B4AD] transition-colors hover:border-[#D4AF70]/60 hover:text-[#E8C98A]"
                >
                  <Icon className="h-3.5 w-3.5 text-[#D4AF70]" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Enlarged Circular Profile Portrait with Blurred Background */}
        <div className="animate-fade-up relative shrink-0">
          <div className="relative rounded-full border border-[#D4AF70]/60 bg-[#191713] p-2 shadow-2xl shadow-black/80">
            <img
              src={profileBlurredImg}
              alt="Utkarsha Ramchandra Ghanvat portrait"
              className="h-60 w-60 rounded-full border border-[#393126] object-cover object-top sm:h-72 sm:w-72 lg:h-96 lg:w-96"
            />
          </div>

          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D4AF70]/50 bg-[#191713] px-4 py-1.5 text-xs font-semibold text-[#E8C98A] shadow-lg shadow-black/60">
            IT Undergraduate • GCE Karad
          </span>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('about');
        }}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 rounded-full border border-[#393126] bg-[#191713] p-2 text-[#D4AF70] transition-colors hover:border-[#D4AF70] hover:text-[#E8C98A] sm:inline-flex"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </section>
  );
}
