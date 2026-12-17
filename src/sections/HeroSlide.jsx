import { ArrowUpRight, Code2, Download, Github, Linkedin, Terminal } from 'lucide-react';
import profileGoldImg from '../assets/profile-gold.jpg';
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
      className="bg-[#0B0B0B] pt-2 pb-16 sm:pt-4 sm:pb-24"
      aria-label="Home"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid min-h-[calc(100vh-7.5rem)] grid-cols-1 items-center overflow-hidden rounded-3xl border border-[#393126] bg-[#100F0D] lg:grid-cols-12">
          {/* Subtle atmospheric champagne gold glow */}
          <div
            aria-hidden="true"
            className="animate-gold-breath pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#D4AF70]/[0.06] blur-3xl"
          />

          {/* Left Column: Staggered Editorial Typography */}
          <div className="relative z-10 flex h-full flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-6 lg:p-12 xl:p-14">
            {/* Top Metadata Stack */}
            <div className="space-y-6">
              <p className="intro-step-1 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4AF70]">
                HELLO, I&apos;M
              </p>

              <div className="intro-step-2 grid grid-cols-1 gap-4 border-l border-[#393126] pl-4 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#B8B4AD]/80">
                    Currently
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F5F1E8]">
                    B.Tech. Information Technology
                  </p>
                  <p className="text-xs text-[#B8B4AD]">
                    Government College of Engineering, Karad
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#B8B4AD]/80">
                    Internship
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F5F1E8]">
                    AI Intern
                  </p>
                  <p className="text-xs text-[#B8B4AD]">Novitech R&amp;D Pvt. Ltd.</p>
                </div>
              </div>
            </div>

            {/* Bottom Hero Display Block */}
            <div>
              <h1 className="intro-step-3 font-serif-display text-4xl font-normal leading-[1.03] tracking-[-0.015em] text-[#F5F1E8] sm:text-5xl lg:text-[3.4rem] xl:text-[4rem]">
                Utkarsha Ramchandra{' '}
                <span className="text-[#D4AF70]">Ghanvat.</span>
              </h1>

              <p className="intro-step-4 mt-3 font-serif-display text-xl font-normal text-[#E8C98A] sm:text-2xl">
                {personalInfo.role}
              </p>

              <p className="intro-step-4 mt-4 max-w-lg text-sm leading-[1.75] text-[#B8B4AD]">
                {personalInfo.heroDescription}
              </p>

              {/* Two Primary Buttons */}
              <div className="intro-step-5 mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4AF70] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0B0B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E8C98A]"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={personalInfo.resumePath}
                  download="Utkarsha_Ghanvat_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#393126] bg-[#141414] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F1E8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF70]/70 hover:text-[#E8C98A]"
                >
                  <Download className="h-3.5 w-3.5 text-[#D4AF70]" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Subtle Social Icon Links */}
              <div className="intro-step-5 mt-6 flex items-center gap-4">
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
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#393126] bg-[#141414]/80 text-[#B8B4AD] transition-colors hover:border-[#D4AF70] hover:text-[#E8C98A]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
                <span className="text-xs text-[#B8B4AD]/80">
                  {personalInfo.location}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Circular Black & Gold Portrait with Subtle Orbit Ring */}
          <div className="relative flex items-center justify-center px-6 pt-4 pb-12 sm:p-10 lg:col-span-6 lg:p-12">
            {/* Soft warm radial aura behind portrait */}
            <div
              aria-hidden="true"
              className="animate-gold-breath pointer-events-none absolute h-72 w-72 rounded-full bg-[#D4AF70]/12 blur-3xl sm:h-96 sm:w-96"
            />

            <div className="intro-portrait relative flex items-center justify-center">
              {/* Slow rotating concentric dashed gold ring */}
              <div
                aria-hidden="true"
                className="animate-gold-orbit pointer-events-none absolute -inset-4 rounded-full border border-dashed border-[#D4AF70]/35 sm:-inset-5"
              />

              {/* Solid fine gold circular bezel */}
              <div className="relative rounded-full border border-[#D4AF70]/65 bg-[#141414] p-2 shadow-2xl shadow-black/80">
                <img
                  src={profileGoldImg}
                  alt="Utkarsha Ramchandra Ghanvat portrait"
                  className="h-64 w-64 rounded-full border border-[#393126] object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02] sm:h-80 sm:w-80 lg:h-[23.5rem] lg:w-[23.5rem]"
                />
              </div>

              {/* Subtle Editorial Badge */}
              <div className="intro-step-5 absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D4AF70]/50 bg-[#0B0B0B]/90 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8] shadow-lg shadow-black/70 backdrop-blur-md">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#D4AF70] align-middle" />
                <span>IT Undergraduate • GCE Karad</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
