import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Code2,
  Terminal,
  Sparkles,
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
      className="relative flex min-h-full items-center py-6 sm:py-10"
      aria-label="Home"
    >
      {/* Subtle orange decorative background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-6 h-64 w-64 rounded-full bg-orange-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-orange-50 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Enlarged Profile Picture Column (Top on Mobile, Right on Desktop) */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="relative">
            {/* Warm orange offset backing card */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rotate-3 rounded-[2rem] bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 opacity-90 shadow-xl shadow-orange-500/20"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-3 -rotate-2 rounded-[2rem] border-2 border-orange-200 bg-white/40"
            />

            {/* Enlarged Profile Frame */}
            <div className="relative overflow-hidden rounded-[1.75rem] border-4 border-white bg-orange-50 shadow-2xl shadow-orange-950/15">
              <img
                src={profileImg}
                alt="Utkarsha Ramchandra Ghanvat portrait"
                className="h-80 w-72 object-cover object-top transition-transform duration-500 hover:scale-[1.03] sm:h-[25rem] sm:w-80 lg:h-[28rem] lg:w-[23rem]"
              />
              {/* Bottom Subtle Caption Bar */}
              <div className="border-t border-orange-100 bg-white/95 px-4 py-3 backdrop-blur-sm">
                <p className="font-display text-sm font-bold text-slate-900">
                  {personalInfo.name}
                </p>
                <p className="text-xs font-medium text-orange-600">
                  B.Tech. IT • GCE Karad (CGPA 8.52)
                </p>
              </div>
            </div>

            {/* Floating Highlight Pill */}
            <div className="animate-float-slow absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-2xl border border-orange-200 bg-white px-4 py-2.5 shadow-lg shadow-orange-500/10 sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-500 text-white">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-slate-900">250+ Problems</p>
                <p className="text-[11px] font-medium text-slate-500">DSA & Competitive Coding</p>
              </div>
            </div>
          </div>
        </div>

        {/* Intro Content Column */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-xs font-semibold text-orange-700">
            <MapPin className="h-3.5 w-3.5 text-orange-500" />
            <span>{personalInfo.location}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="text-orange-500">Utkarsha.</span>
          </h1>

          <p className="mt-4 font-display text-lg font-bold text-slate-800 sm:text-xl lg:text-2xl">
            {personalInfo.role}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {personalInfo.heroDescription}
          </p>

          {/* Primary CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onGoToSlide(3)}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-500/25 transition-all hover:-translate-y-0.5 hover:bg-orange-600"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={personalInfo.resumePath}
              download="Utkarsha_Ghanvat_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-orange-500 bg-white px-5 py-2.5 text-sm font-semibold text-orange-600 transition-all hover:-translate-y-0.5 hover:bg-orange-50"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => onGoToSlide(7)}
              className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-orange-300 hover:bg-orange-100"
            >
              <Mail className="h-4 w-4 text-orange-600" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Social Profiles Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Profiles:
            </span>
            {personalInfo.socials.map((social) => {
              const Icon = iconMap[social.icon] || Github;
              return (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-all hover:-translate-y-0.5 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600"
                >
                  <Icon className="h-4 w-4 text-orange-500" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
