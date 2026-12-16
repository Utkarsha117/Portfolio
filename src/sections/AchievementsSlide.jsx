import { useEffect, useState } from 'react';
import { Award, Download, Eye, Trophy, X } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import {
  achievementsData,
  certificateCardsData,
  certificationsData,
} from '../data/portfolioData';

export default function AchievementsSlide() {
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    if (previewCert) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [previewCert]);

  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-t border-[#34435A] bg-[#101827] py-20 sm:py-24"
      aria-label="Certifications and Achievements"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="06 · Journey — Credentials & Leadership"
            title="Certifications &"
            highlightWord="Achievements"
            subtitle="Verified technical credentials, coding competitions, campus leadership, and community involvement."
          />
        </Reveal>

        {/* Verified Certificates Gallery */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {certificateCardsData.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 80}>
              <SectionCard className="flex h-full flex-col overflow-hidden p-0 sm:p-0">
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className="group relative block w-full overflow-hidden border-b border-[#34435A] bg-[#172235]"
                  aria-label={`Preview ${cert.title} certificate`}
                >
                  <img
                    src={cert.previewImage}
                    alt={`${cert.title} certificate by ${cert.issuer}`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-[#101827]/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#718BAF] bg-[#172235] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F1F4F8]">
                      <Eye className="h-3.5 w-3.5 text-[#A7BCE0]" />
                      <span>Preview</span>
                    </span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#A7BCE0]">
                    {cert.issuer} <span className="text-[#718BAF]">· {cert.date}</span>
                  </p>

                  <h3 className="mt-2 font-heading text-lg font-semibold text-[#F1F4F8]">
                    {cert.title}
                  </h3>

                  {cert.credentialId && (
                    <p className="mt-1 text-xs text-[#B8C2D1]">
                      ID: {cert.credentialId}
                    </p>
                  )}

                  <div className="mt-auto flex items-center gap-2.5 pt-5">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#34435A] bg-[#172235] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#F1F4F8] transition-colors hover:border-[#A7BCE0]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#A7BCE0]" />
                      <span>View</span>
                    </button>
                    <a
                      href={cert.downloadUrl}
                      download={cert.downloadName}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#A7BCE0] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#101827] transition-colors hover:bg-[#F1F4F8]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </div>
              </SectionCard>
            </Reveal>
          ))}
        </div>

        {/* Refined Editorial Lists */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <SectionCard className="h-full">
              <div className="flex items-center gap-3 border-b border-[#34435A] pb-4">
                <Award className="h-4 w-4 text-[#A7BCE0]" />
                <h3 className="font-heading text-lg font-semibold text-[#F1F4F8]">
                  Certifications &amp; Activities
                </h3>
              </div>
              <ul className="mt-5 divide-y divide-[#34435A]/60">
                {certificationsData.map((item) => (
                  <li
                    key={item}
                    className="py-3 text-sm leading-[1.7] text-[#B8C2D1]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </SectionCard>
          </Reveal>

          <Reveal delay={100}>
            <SectionCard className="h-full">
              <div className="flex items-center gap-3 border-b border-[#34435A] pb-4">
                <Trophy className="h-4 w-4 text-[#A7BCE0]" />
                <h3 className="font-heading text-lg font-semibold text-[#F1F4F8]">
                  Leadership &amp; Achievements
                </h3>
              </div>
              <ul className="mt-5 divide-y divide-[#34435A]/60">
                {achievementsData.map((item) => (
                  <li
                    key={item}
                    className="py-3 text-sm leading-[1.7] text-[#B8C2D1]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </SectionCard>
          </Reveal>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCert.title} preview`}
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101827]/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-xl border border-[#34435A] bg-[#172235]"
          >
            <div className="flex items-center justify-between border-b border-[#34435A] px-6 py-4">
              <div>
                <p className="font-heading text-lg font-semibold text-[#F1F4F8]">
                  {previewCert.title}
                </p>
                <p className="text-xs text-[#A7BCE0]">
                  {previewCert.issuer} · {previewCert.date}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={previewCert.downloadUrl}
                  download={previewCert.downloadName}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#A7BCE0] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#101827] hover:bg-[#F1F4F8]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close preview"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#34435A] bg-[#101827] text-[#B8C2D1] hover:border-[#A7BCE0] hover:text-[#F1F4F8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[75vh] overflow-auto bg-[#101827] p-4">
              <img
                src={previewCert.previewImage}
                alt={previewCert.title}
                className="mx-auto max-h-[68vh] w-auto rounded object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
