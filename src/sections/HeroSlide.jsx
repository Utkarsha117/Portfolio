import { ArrowUpRight, Code2, Download, Github, Linkedin, Terminal } from 'lucide-react';
import profileSlateImg from '../assets/profile-slate.jpg';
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
      className="bg-[#101827] pt-2 pb-16 sm:pt-4 sm:pb-24"
      aria-label="Home"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid min-h-[calc(100vh-6.5rem)] grid-cols-1 overflow-hidden rounded-2xl border border-[#34435A] bg-[#172235] lg:grid-cols-12">
          {/* Subtle Midnight Slate ambient lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-[#718BAF]/10 blur-3xl"
          />

          {/* Left Column: Staggered Editorial Introduction */}
          <div className="relative z-10 flex flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-7 lg:p-14">
            {/* Top Metadata */}
            <div className="intro-step-1 space-y-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A7BCE0]">
                Hello, I&apos;m
              </p>

              <div className="grid grid-cols-1 gap-4 border-l border-[#34435A] pl-4 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#718BAF]">
                    Education
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F1F4F8]">
                    B.Tech. Information Technology
                  </p>
                  <p className="text-xs text-[#B8C2D1]">
                    GCE Karad · CGPA 8.52 / 10
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#718BAF]">
                    Internship &amp; Coding
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F1F4F8]">
                    AI Intern · Novitech R&amp;D
                  </p>
                  <p className="text-xs text-[#B8C2D1]">
                    250+ Coding Problems Solved
                  </p>
                </div>
              </div>
            </div>

            {/* Name, Role, Summary & Actions */}
            <div>
              <h1 className="intro-step-2 font-heading text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-[#F1F4F8] sm:text-5xl lg:text-[3.35rem]">
                Utkarsha Ramchandra{' '}
                <span className="text-[#A7BCE0]">Ghanvat</span>
              </h1>

              <p className="intro-step-3 mt-3.5 font-heading text-lg font-medium text-[#B8C2D1] sm:text-xl">
                {personalInfo.role}
              </p>

              <p className="intro-step-3 mt-4 max-w-xl text-sm leading-[1.8] text-[#B8C2D1] sm:text-[15px]">
                {personalInfo.heroDescription}
              </p>

              {/* Two Primary CTA Buttons */}
              <div className="intro-step-4 mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#A7BCE0] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#101827] transition-all duration-200 hover:bg-[#F1F4F8]"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={personalInfo.resumePath}
                  download="Utkarsha_Ghanvat_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#34435A] bg-[#1C2A40] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#F1F4F8] transition-all duration-200 hover:border-[#A7BCE0] hover:text-[#A7BCE0]"
                >
                  <Download className="h-3.5 w-3.5 text-[#A7BCE0]" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Subtle Social Icon Links */}
              <div className="intro-step-5 mt-7 flex flex-wrap items-center gap-3 border-t border-[#34435A]/80 pt-5">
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
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#34435A] bg-[#101827] text-[#B8C2D1] transition-colors duration-200 hover:border-[#A7BCE0] hover:text-[#F1F4F8]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
                <span className="ml-1 text-xs text-[#718BAF]">
                  {personalInfo.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Cinematic Midnight Slate Studio Portrait */}
          <div className="relative min-h-[390px] overflow-hidden border-t border-[#34435A] bg-[#101827] sm:min-h-[470px] lg:col-span-5 lg:min-h-full lg:border-t-0 lg:border-l">
            {/* Soft cool blue radial glow behind portrait */}
            <div
              aria-hidden="true"
              className="intro-glow pointer-events-none absolute top-1/3 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A7BCE0]/15 blur-3xl"
            />

            <img
              src={profileSlateImg}
              alt="Utkarsha Ramchandra Ghanvat portrait"
              className="intro-portrait relative z-10 h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.015]"
            />

            {/* Soft dark gradients near bottom and left/right edges for seamless integration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#101827] via-[#101827]/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-20 bg-gradient-to-r from-[#172235]/85 to-transparent lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 bg-gradient-to-b from-[#101827]/40 to-transparent"
            />

            {/* Clean Bottom-Left Subtle Label */}
            <div className="intro-step-5 absolute bottom-5 left-5 z-30 rounded-lg border border-[#34435A] bg-[#101827]/85 px-3.5 py-2 backdrop-blur-md">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#A7BCE0]">
                IT Undergraduate · GCE Karad
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
