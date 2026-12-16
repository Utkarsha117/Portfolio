import { ArrowRight, Code2, Github, Linkedin, Terminal } from 'lucide-react';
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
      className="bg-[#0B0B0B] py-16 sm:py-24 lg:py-28"
      aria-label="Home"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Editorial Intro */}
        <div className="animate-fade-in lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D4AF70]">
            HELLO, I&apos;M UTKARSHA
          </p>

          <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.18] tracking-[-0.02em] text-[#F5F1E8] sm:text-4xl lg:text-[2.75rem]">
            Building ideas into{' '}
            <span className="text-[#D4AF70]">practical digital</span> solutions.
          </h1>

          <p className="mt-5 text-sm font-medium text-[#F5F1E8]/90 sm:text-base">
            {personalInfo.name}{' '}
            <span className="mx-1.5 text-[#30291F]">·</span>{' '}
            <span className="text-[#A9A49B]">{personalInfo.role}</span>
          </p>

          <p className="mt-4 max-w-xl text-sm leading-[1.75] text-[#A9A49B] sm:text-[15px]">
            {personalInfo.heroDescription}
          </p>

          {/* Two Primary Actions Only */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-md bg-[#D4AF70] px-5 py-2.5 text-sm font-medium text-[#0B0B0B] transition-colors duration-200 hover:bg-[#E2C28A]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center rounded-md border border-[#30291F] bg-[#141414] px-5 py-2.5 text-sm font-medium text-[#F5F1E8] transition-colors duration-200 hover:border-[#D4AF70]/60 hover:text-[#D4AF70]"
            >
              Contact Me
            </button>
          </div>

          {/* Minimal Social Icon Links Underneath */}
          <div className="mt-8 flex items-center gap-5 border-t border-[#30291F]/80 pt-6">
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
                  className="text-[#A9A49B] transition-colors duration-200 hover:text-[#D4AF70]"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              );
            })}
            <span className="text-xs text-[#A9A49B]/75">
              {personalInfo.location}
            </span>
          </div>
        </div>

        {/* Right Column: Refined Softly Rounded Rectangular Portrait */}
        <div className="animate-fade-in flex justify-start lg:col-span-5 lg:justify-end">
          <div className="w-64 overflow-hidden rounded-xl border border-[#D4AF70]/35 bg-[#141414] p-1.5 sm:w-72 lg:w-[19.5rem]">
            <img
              src={profileBlurredImg}
              alt="Utkarsha Ramchandra Ghanvat portrait"
              className="aspect-[4/5] w-full rounded-lg object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
