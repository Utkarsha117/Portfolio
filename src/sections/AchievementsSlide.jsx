import { Award, CheckCircle2, Trophy } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { achievementsData, certificationsData } from '../data/portfolioData';

export default function AchievementsSlide() {
  return (
    <section
      id="achievements"
      className="mx-auto w-full max-w-7xl scroll-mt-20 py-8 sm:py-12"
      aria-label="Certifications and Achievements"
    >
      <SlideHeader
        badge="Credentials & beyond"
        title="Certifications & Achievements"
        subtitle="Verified technical credentials, coding competitions, campus leadership, and community participation."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard variant="white">
          <div className="flex items-center gap-3.5 border-b border-orange-100 pb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/25 text-orange-600">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Certifications &amp; Activities
              </h3>
              <p className="text-xs font-medium text-orange-600">
                HackerRank, AWS Forage, Hackathons &amp; Coding
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-2.5">
            {certificationsData.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-orange-100 bg-orange-50/45 px-3.5 py-2.5 text-sm font-medium text-slate-800"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard variant="orange">
          <div className="flex items-center gap-3.5 border-b border-orange-200/80 pb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-sm shadow-orange-500/20">
              <Trophy className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">
                Leadership &amp; Achievements
              </h3>
              <p className="text-xs font-medium text-orange-700">
                Class Representative, NSS, National Parade &amp; Cultural Honors
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-2.5">
            {achievementsData.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-orange-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800"
              >
                <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </section>
  );
}
