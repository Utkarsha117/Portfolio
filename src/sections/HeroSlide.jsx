import { ArrowUpRight, Code2, Download, Github, Linkedin, Terminal } from 'lucide-react';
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
      className="bg-[#0B0B0B] pt-2 pb-16 sm:pt-4 sm:pb-24"
      aria-label="Home"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative grid min-h-[calc(100vh-7.5rem)] grid-cols-1 overflow-hidden rounded-3xl border border-[#393126] bg-[#100F0D] lg:grid-cols-12">
          {/* Subtle atmospheric editorial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#D4AF70]/[0.05] blur-3xl"
          />

          {/* Left Column: Editorial Magazine Typography */}
          <div className="animate-editorial relative z-10 flex flex-col justify-between gap-10 p-7 sm:p-10 lg:col-span-6 lg:p-12 xl:p-14">
            {/* Top Metadata Stack */}
            <div className="space-y-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4AF70]">
                HELLO, I&apos;M
              </p>

              <div className="grid grid-cols-1 gap-4 border-l border-[#393126] pl-4 sm:grid-cols-2 lg:grid-cols-1">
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
              <h1 className="font-serif-display text-4xl font-normal leading-[1.03] tracking-[-0.015em] text-[#F5F1E8] sm:text-5xl lg:text-[3.4rem] xl:text-[4rem]">
                Utkarsha Ramchandra{' '}
                <span className="text-[#D4AF70]">Ghanvat.</span>
              </h1>

              <p className="mt-3 font-serif-display text-xl font-normal text-[#E8C98A] sm:text-2xl">
                {personalInfo.role}
              </p>

              <p className="mt-4 max-w-lg text-sm leading-[1.75] text-[#B8B4AD]">
                {personalInfo.heroDescription}
              </p>

              {/* Two Primary Buttons + Subtle Icon Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D4AF70] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0B0B] transition-colors duration-200 hover:bg-[#E8C98A]"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={personalInfo.resumePath}
                  download="Utkarsha_Ghanvat_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#393126] bg-[#141414] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5F1E8] transition-colors duration-200 hover:border-[#D4AF70]/70 hover:text-[#E8C98A]"
                >
                  <Download className="h-3.5 w-3.5 text-[#D4AF70]" />
                  <span>Download Resume</span>
                </a>
              </div>

              <div className="mt-6 flex items-center gap-4">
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

          {/* Right Column: Integrated Editorial Portrait */}
          <div className="animate-portrait relative min-h-[380px] overflow-hidden sm:min-h-[460px] lg:col-span-6 lg:min-h-full">
            <img
              src={profileBlurredImg}
              alt="Utkarsha Ramchandra Ghanvat portrait"
              className="h-full w-full object-cover object-top"
            />

            {/* Soft dark gradients for seamless edge integration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100F0D] via-[#100F0D]/20 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#100F0D] via-[#100F0D]/40 to-transparent lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#100F0D]/40 to-transparent"
            />

            {/* Top-Right Subtle Editorial Badge */}
            <div className="absolute top-5 right-5 inline-flex items-center gap-2 rounded-full border border-[#393126] bg-[#0B0B0B]/75 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.15em] text-[#F5F1E8] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF70]" />
              <span>IT Undergraduate • GCE Karad</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
