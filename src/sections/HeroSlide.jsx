import {
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import { personalInfo } from '../data/portfolioData';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  code: Code2,
  terminal: Terminal,
};

export default function HeroSlide({ onGoToSlide }) {
  return (
    <section
      id="home"
      className="relative flex min-h-full items-center overflow-hidden py-8 sm:py-12"
      aria-label="Home"
    >
      {/* Subtle radial-masked grid & soft orange ambient orbs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-float-slow absolute -top-28 -left-28 h-[24rem] w-[24rem] rounded-full bg-orange-300/30 blur-[110px]" />
        <div className="absolute top-1/4 -right-32 h-[26rem] w-[26rem] rounded-full bg-amber-300/25 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(249, 115, 22, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(249, 115, 22, 0.08) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 65% at 50% 45%, black, transparent)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 65% at 50% 45%, black, transparent)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col-reverse items-center gap-12 lg:flex-row lg:gap-16">
        {/* Intro Column */}
        <div className="max-w-3xl text-center lg:text-left">
          <div className="mb-5 flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/70 bg-orange-50 px-4 py-1.5 text-xs font-semibold text-orange-700 shadow-xs sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-orange-500" />
              <span>Welcome to my portfolio</span>
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl xl:text-7xl">
            Hi, I&apos;m{' '}
            <span className="text-gradient animate-gradient-x">
              {personalInfo.shortName}
            </span>
          </h1>

          <p className="mt-4 font-display text-lg font-semibold text-slate-700 sm:text-2xl">
            {personalInfo.role}
          </p>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            {personalInfo.heroDescription}
          </p>

          {/* Rounded-full Pill CTA Row */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
            <button
              type="button"
              onClick={() => onGoToSlide(3)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all hover:scale-105 hover:shadow-orange-500/45"
            >
              <FolderGit2 className="h-4 w-4" />
              <span>View My Projects</span>
            </button>

            <button
              type="button"
              onClick={() => onGoToSlide(7)}
              className="inline-flex items-center gap-2 rounded-full border border-orange-400/50 bg-orange-50 px-6 py-3 text-sm font-semibold text-orange-700 transition-all hover:scale-105 hover:bg-orange-100"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </button>

            <a
              href={personalInfo.resumePath}
              download="Utkarsha_Ghanvat_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-all hover:scale-105 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
            >
              <Download className="h-4 w-4 text-orange-500" />
              <span>Download Resume</span>
            </a>

            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-all hover:scale-105 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
            >
              <ExternalLink className="h-4 w-4 text-orange-500" />
              <span>View Resume</span>
            </a>
          </div>

          {/* Social Pills + Slide Hint */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            {personalInfo.socials.map((social) => {
              const Icon = iconMap[social.icon] || Github;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600"
                >
                  <Icon className="h-3.5 w-3.5 text-orange-500" />
                  <span>{social.label}</span>
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => onGoToSlide(1)}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-orange-600 transition-colors hover:bg-orange-50"
            >
              <span>Explore Slides</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Enlarged Circular Profile Picture with Halo Ring & Floating Pill */}
        <div className="relative shrink-0">
          <div
            aria-hidden="true"
            className="animate-pulse absolute -inset-6 rounded-full bg-gradient-to-br from-orange-400/35 via-amber-400/30 to-orange-500/35 blur-2xl"
          />
          <div className="animate-gradient-x relative rounded-full bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 p-1.5 shadow-2xl shadow-orange-500/30">
            <img
              src={profileImg}
              alt="Utkarsha Ramchandra Ghanvat portrait"
              className="relative h-56 w-56 rounded-full border-4 border-white object-cover object-top sm:h-72 sm:w-72 lg:h-96 lg:w-96"
            />
            <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/40" />
          </div>

          <span className="animate-float-slow absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-orange-500/35">
            IT Undergraduate • GCE Karad
          </span>
        </div>
      </div>
    </section>
  );
}
