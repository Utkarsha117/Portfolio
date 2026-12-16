import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Download, Eye, Trophy, X } from 'lucide-react';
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
      className="scroll-mt-16 border-t border-[#393126]/60 bg-[#0B0B0B] py-20 sm:py-28"
      aria-label="Certifications and Achievements"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideHeader
          badge="Credentials & beyond"
          title="Certifications & Achievements"
          subtitle="Verified technical certificates, competitive coding milestones, leadership roles, and community contributions."
        />

        {/* Visual Certificate Cards Showcase */}
        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {certificateCardsData.map((cert) => (
            <SectionCard key={cert.id} className="flex flex-col overflow-hidden p-0 sm:p-0">
              <button
                type="button"
                onClick={() => setPreviewCert(cert)}
                className="group relative block w-full overflow-hidden border-b border-[#393126] bg-[#141414]"
                aria-label={`Preview ${cert.title} certificate`}
              >
                <img
                  src={cert.previewImage}
                  alt={`${cert.title} certificate by ${cert.issuer}`}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-[#0B0B0B]/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF70] bg-[#191713] px-3.5 py-1.5 text-xs font-semibold text-[#E8C98A]">
                    <Eye className="h-3.5 w-3.5 text-[#D4AF70]" />
                    <span>Preview</span>
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#393126] bg-[#141414] px-2.5 py-0.5 text-[11px] font-semibold text-[#D4AF70]">
                    <Award className="h-3 w-3" />
                    {cert.issuer}
                  </span>
                  <span className="text-[11px] font-medium text-[#B8B4AD]">
                    {cert.date}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-base font-bold text-[#F5F1E8]">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <p className="mt-1 font-mono text-[11px] text-[#B8B4AD]">
                    ID: {cert.credentialId}
                  </p>
                )}

                <div className="mt-auto flex items-center gap-2.5 pt-5">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#393126] bg-[#141414] px-3 py-2 text-xs font-semibold text-[#F5F1E8] transition-colors hover:border-[#D4AF70]/70 hover:text-[#E8C98A]"
                  >
                    <Eye className="h-3.5 w-3.5 text-[#D4AF70]" />
                    <span>View</span>
                  </button>
                  <a
                    href={cert.downloadUrl}
                    download={cert.downloadName}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF70] to-[#E8C98A] px-3 py-2 text-xs font-bold text-[#0B0B0B] transition-opacity hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </SectionCard>
          ))}
        </div>

        {/* Certifications List & Leadership/Achievements */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <SectionCard>
            <div className="flex items-center gap-3.5 border-b border-[#393126] pb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#393126] bg-[#141414] text-[#D4AF70]">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#F5F1E8]">
                  Certifications &amp; Activities
                </h3>
                <p className="text-xs font-medium text-[#D4AF70]">
                  HackerRank, AWS Forage, Hackathons &amp; Coding
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5">
              {certificationsData.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[#393126] bg-[#141414] px-3.5 py-2.5 text-sm text-[#F5F1E8]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF70]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard>
            <div className="flex items-center gap-3.5 border-b border-[#393126] pb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#393126] bg-[#141414] text-[#D4AF70]">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-[#F5F1E8]">
                  Leadership &amp; Achievements
                </h3>
                <p className="text-xs font-medium text-[#D4AF70]">
                  Class Representative, NSS, National Parade &amp; Cultural Honors
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2.5">
              {achievementsData.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[#393126] bg-[#141414] px-3.5 py-2.5 text-sm text-[#F5F1E8]"
                >
                  <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF70]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCert.title} preview`}
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D4AF70]/50 bg-[#191713] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#393126] px-5 py-3.5">
              <div>
                <p className="font-display text-sm font-bold text-[#F5F1E8] sm:text-base">
                  {previewCert.title}
                </p>
                <p className="text-xs text-[#D4AF70]">
                  {previewCert.issuer} • {previewCert.date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewCert.downloadUrl}
                  download={previewCert.downloadName}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#D4AF70] to-[#E8C98A] px-3.5 py-1.5 text-xs font-bold text-[#0B0B0B]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close preview"
                  className="rounded-full border border-[#393126] bg-[#141414] p-2 text-[#B8B4AD] hover:border-[#D4AF70] hover:text-[#F5F1E8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[75vh] overflow-auto bg-[#0B0B0B] p-4">
              <img
                src={previewCert.previewImage}
                alt={previewCert.title}
                className="mx-auto max-h-[68vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
