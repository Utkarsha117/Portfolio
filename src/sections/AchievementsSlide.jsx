import { Award, CheckCircle2, Trophy } from 'lucide-react';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { achievementsData, certificationsData } from '../data/portfolioData';

export default function AchievementsSlide() {
  return (
    <section
      id="achievements"
      className="mx-auto w-full max-w-7xl py-6 sm:py-10"
      aria-label="Certifications and Achievements"
    >
      <SlideHeader
        badge="Certifications & Leadership"
        title="Certifications, Activities & Achievements"
        subtitle="Technical credentials, coding competitions, leadership roles, and community involvement."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Certifications & Activities Card */}
        <SectionCard variant="white">
          <div className="flex items-center gap-3 border-b border-orange-100 pb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/20">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Certifications & Activities
              </h3>
              <p className="text-xs font-medium text-orange-600">
                Verified learning, hackathons & coding milestones
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-3">
            {certificationsData.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-orange-100 bg-orange-50/50 px-3.5 py-2.5 text-sm font-medium text-slate-800"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        {/* Achievements & Leadership Card */}
        <SectionCard variant="orange">
          <div className="flex items-center gap-3 border-b border-orange-200/80 pb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/20">
              <Trophy className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Leadership & Achievements
              </h3>
              <p className="text-xs font-medium text-orange-700">
                Campus representation, national events & volunteering
              </p>
            </div>
          </div>

          <ul className="mt-5 space-y-3">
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
