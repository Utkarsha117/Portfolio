import { ArrowRight, Code2, Download, Github, Linkedin, Terminal } from 'lucide-react';
import profileCutoutImg from '../assets/profile-cutout.png';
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
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-gradient-to-br from-[#090E18] via-[#101827] to-[#172235]"
      aria-label="Home"
    >
      {/* Sweeping Midnight Slate Curved Wave Background + Cool Steel-Blue Spotlight */}
      <div aria-hidden="true" className="intro-waves pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft radial studio light behind the portrait */}
        <div className="animate-wave-drift absolute top-1/2 right-[8%] h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[#718BAF]/20 blur-[110px]" />
        <div className="absolute top-[18%] right-[22%] h-72 w-72 rounded-full bg-[#A7BCE0]/12 blur-[90px]" />

        {/* Layered Architectural Curved Waves SVG */}
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="animate-wave-drift h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="waveFill1" x1="0.2" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1C2A40" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0D1422" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="waveFill2" x1="0.3" y1="0.1" x2="1" y2="0.9">
              <stop offset="0%" stopColor="#263956" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#101827" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="arcStroke" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A7BCE0" stopOpacity="0.05" />
              <stop offset="45%" stopColor="#A7BCE0" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#718BAF" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* Sweeping translucent wave layer 1 */}
          <path
            d="M420 820 C560 540, 760 320, 1440 110 L1440 820 Z"
            fill="url(#waveFill1)"
          />

          {/* Sweeping translucent wave layer 2 */}
          <path
            d="M640 820 C760 510, 940 310, 1440 240 L1440 820 Z"
            fill="url(#waveFill2)"
          />

          {/* Subtle luminous hairline curves framing the portrait */}
          <path
            className="animate-arc-pulse"
            d="M1180 -40 C860 190, 740 480, 920 860"
            stroke="url(#arcStroke)"
            strokeWidth="1.25"
          />
          <path
            d="M1320 40 C980 260, 860 520, 1010 860"
            stroke="#718BAF"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <path
            d="M520 840 C720 460, 980 230, 1460 120"
            stroke="#A7BCE0"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
        </svg>

        {/* Bottom seamless vignette into #101827 */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#101827] to-transparent" />
      </div>

      {/* Main Seamless Two-Column Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 pt-10 pb-6 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-0">
        {/* Left Column: Staggered Editorial Intro */}
        <div className="lg:col-span-7 lg:py-16">
          <p className="intro-step-1 text-[11px] font-medium uppercase tracking-[0.26em] text-[#B8C2D1]">
            Hello, I&apos;m
          </p>

          <h1 className="intro-step-2 mt-4 font-heading text-4xl font-semibold leading-[1.06] tracking-[-0.025em] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
            <span className="block text-[#F1F4F8]">Utkarsha</span>
            <span className="mt-1 block text-[#9EB4D8]">
              Ramchandra Ghanvat.
            </span>
          </h1>

          <p className="intro-step-3 mt-5 font-heading text-base font-medium text-[#B8C2D1] sm:text-lg">
            — {personalInfo.role}
          </p>

          <p className="intro-step-3 mt-4 max-w-xl text-sm leading-[1.8] text-[#B8C2D1]/90 sm:text-[15px]">
            {personalInfo.heroDescription}
          </p>

          {/* Two Primary Pill Buttons */}
          <div className="intro-step-4 mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-full bg-[#A7BCE0] px-6 py-3 text-xs font-semibold tracking-[0.04em] text-[#101827] transition-all duration-200 hover:bg-[#F1F4F8]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <a
              href={personalInfo.resumePath}
              download="Utkarsha_Ghanvat_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-[#34435A] bg-[#101827]/70 px-6 py-3 text-xs font-medium tracking-[0.04em] text-[#F1F4F8] backdrop-blur-sm transition-all duration-200 hover:border-[#A7BCE0] hover:bg-[#1C2A40]"
            >
              <Download className="h-3.5 w-3.5 text-[#A7BCE0]" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Subtle Social Icons */}
          <div className="intro-step-5 mt-8 flex flex-wrap items-center gap-4">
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
                  className="text-[#B8C2D1] transition-colors duration-200 hover:text-[#F1F4F8]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}
            <span className="text-xs text-[#718BAF]">
              · {personalInfo.location}
            </span>
          </div>
        </div>

        {/* Right Column: Actual Profile Photo Integrated Seamlessly into Curved Waves */}
        <div className="relative flex items-end justify-center lg:col-span-5 lg:self-end">
          <div className="intro-portrait relative w-full max-w-[23rem] sm:max-w-[26rem] lg:max-w-none">
            <img
              src={profileCutoutImg}
              alt="Utkarsha Ramchandra Ghanvat portrait"
              className="mx-auto block w-full object-contain object-bottom drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)]"
            />

            {/* Floating Identity Pill at Bottom Right */}
            <div className="intro-step-5 absolute right-3 bottom-5 inline-flex items-center gap-2 rounded-full border border-[#34435A] bg-[#101827]/85 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F1F4F8] backdrop-blur-md sm:right-4 sm:bottom-6">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A7BCE0]" />
              <span>IT Undergraduate • GCE Karad</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
