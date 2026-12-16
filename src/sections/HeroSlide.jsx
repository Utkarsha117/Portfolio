import { ArrowRight, Code2, Download, Github, Linkedin, Terminal } from 'lucide-react';
import profileStudioImg from '../assets/profile-studio.jpg';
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
      className="relative flex min-h-[calc(100vh-3.75rem)] items-center overflow-hidden bg-gradient-to-br from-[#0B121E] via-[#101827] to-[#172235] py-10 sm:py-14 lg:py-0"
      aria-label="Home"
    >
      {/* Restrained Midnight Slate curved backdrop & subtle steel-blue studio depth */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft radial slate-blue glow positioned behind the right-side portrait */}
        <div className="animate-ambient-drift absolute top-1/2 right-[8%] h-[32rem] w-[32rem] -translate-y-1/2 rounded-full bg-[#718BAF]/16 blur-[110px]" />

        {/* Subtle wide curved background silhouettes (restrained, soft opacity) */}
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          className="animate-ambient-drift h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="softWaveA" x1="0.2" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1C2A40" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#101827" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="softWaveB" x1="0.3" y1="0.1" x2="1" y2="0.9">
              <stop offset="0%" stopColor="#243550" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#101827" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M480 800 C640 500, 880 300, 1440 160 L1440 800 Z"
            fill="url(#softWaveA)"
          />
          <path
            d="M700 800 C830 520, 1020 350, 1440 270 L1440 800 Z"
            fill="url(#softWaveB)"
          />
          <path
            d="M1150 -20 C880 210, 790 470, 930 820"
            stroke="#A7BCE0"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
        </svg>

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#101827] to-transparent" />
      </div>

      {/* Balanced Two-Column Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Side: Concise, Well-Proportioned Intro */}
        <div className="lg:col-span-6 lg:py-12">
          <p className="intro-step-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A7BCE0]">
            Hello, I&apos;m
          </p>

          <h1 className="intro-step-2 mt-3.5 font-heading text-3xl font-semibold leading-[1.15] tracking-[-0.02em] sm:text-4xl lg:text-[2.85rem]">
            <span className="block text-[#F1F4F8]">Utkarsha</span>
            <span className="mt-1 block text-[#A7BCE0]">
              Ramchandra Ghanvat
            </span>
          </h1>

          <p className="intro-step-3 mt-4 font-heading text-base font-medium text-[#B8C2D1] sm:text-lg">
            {personalInfo.role}
          </p>

          <p className="intro-step-3 mt-4 max-w-lg text-sm leading-[1.75] text-[#B8C2D1]/90 sm:text-[15px]">
            {personalInfo.heroDescription}
          </p>

          {/* Compact Professional Context Line */}
          <p className="intro-step-3 mt-4 text-xs text-[#718BAF]">
            B.Tech. IT · GCE Karad (CGPA 8.52) · {personalInfo.location}
          </p>

          {/* Two Simple, Refined Action Buttons */}
          <div className="intro-step-4 mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#A7BCE0] px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#101827] transition-colors duration-200 hover:bg-[#F1F4F8]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <a
              href={personalInfo.resumePath}
              download="Utkarsha_Ghanvat_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-[#34435A] bg-[#172235]/80 px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-[#F1F4F8] transition-colors duration-200 hover:border-[#A7BCE0] hover:text-[#A7BCE0]"
            >
              <Download className="h-3.5 w-3.5 text-[#A7BCE0]" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Minimal Social Links */}
          <div className="intro-step-5 mt-8 flex items-center gap-4 border-t border-[#34435A]/60 pt-5">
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
                  className="text-[#B8C2D1] transition-colors duration-200 hover:text-[#A7BCE0]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Side: Softly Illuminated, Seamlessly Blended Studio Portrait */}
        <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
          <div className="intro-portrait relative w-full max-w-[26rem] sm:max-w-[29rem] lg:max-w-[33rem]">
            {/* Soft radial slate-blue illumination directly behind the portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[28%] left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A7BCE0]/14 blur-3xl"
            />

            <img
              src={profileStudioImg}
              alt="Utkarsha Ramchandra Ghanvat portrait"
              className="portrait-soft-mask relative z-10 aspect-[4/5] w-full object-cover object-top"
            />

            {/* Bottom-right subtle caption anchored quietly in dark space */}
            <div className="intro-step-5 relative z-20 -mt-6 flex justify-end pr-4 sm:pr-6">
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#34435A] bg-[#101827]/85 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#B8C2D1] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A7BCE0]" />
                <span>IT Undergraduate · GCE Karad</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
