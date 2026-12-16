import { useEffect, useState } from 'react';
import { Download, Eye, X } from 'lucide-react';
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
      className="scroll-mt-16 border-t border-[#30291F] bg-[#0B0B0B] py-20 sm:py-28"
      aria-label="Certifications and Achievements"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SlideHeader
          badge="Credentials & Leadership"
          title="Certifications & Achievements"
          subtitle="Verified certificates, coding competitions, campus leadership, and community involvement."
        />

        {/* Certificate Cards */}
        <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {certificateCardsData.map((cert) => (
            <SectionCard
              key={cert.id}
              surface="secondary"
              className="flex flex-col overflow-hidden p-0 sm:p-0"
            >
              <button
                type="button"
                onClick={() => setPreviewCert(cert)}
                className="group relative block w-full overflow-hidden border-b border-[#30291F] bg-[#0B0B0B]"
                aria-label={`Preview ${cert.title} certificate`}
              >
                <img
                  src={cert.previewImage}
                  alt={`${cert.title} certificate by ${cert.issuer}`}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-[#0B0B0B]/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#D4AF70]/60 bg-[#0B0B0B] px-3 py-1.5 text-xs font-medium text-[#F5F1E8]">
                    <Eye className="h-3.5 w-3.5 text-[#D4AF70]" />
                    <span>Preview</span>
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-xs font-medium text-[#D4AF70]">
                  {cert.issuer} <span className="text-[#A9A49B]">· {cert.date}</span>
                </p>

                <h3 className="mt-2 font-display text-base font-medium text-[#F5F1E8]">
                  {cert.title}
                </h3>

                {cert.credentialId && (
                  <p className="mt-1 text-xs text-[#A9A49B]">
                    Credential ID: {cert.credentialId}
                  </p>
                )}

                <div className="mt-auto flex items-center gap-3 pt-5">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#30291F] bg-[#0B0B0B] px-3 py-2 text-xs font-medium text-[#F5F1E8] transition-colors hover:border-[#D4AF70]/60 hover:text-[#D4AF70]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View</span>
                  </button>
                  <a
                    href={cert.downloadUrl}
                    download={cert.downloadName}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-[#D4AF70]/60 px-3 py-2 text-xs font-medium text-[#D4AF70] transition-colors hover:bg-[#D4AF70] hover:text-[#0B0B0B]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </SectionCard>
          ))}
        </div>

        {/* Two Editorial Lists */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <SectionCard surface="secondary">
            <h3 className="border-b border-[#30291F] pb-3 font-display text-lg font-medium text-[#F5F1E8]">
              Certifications &amp; Activities
            </h3>
            <ul className="mt-5 space-y-3">
              {certificationsData.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-[1.65] text-[#A9A49B]"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4AF70]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard surface="secondary">
            <h3 className="border-b border-[#30291F] pb-3 font-display text-lg font-medium text-[#F5F1E8]">
              Achievements &amp; Leadership
            </h3>
            <ul className="mt-5 space-y-3">
              {achievementsData.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-[1.65] text-[#A9A49B]"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4AF70]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>
      </div>

      {/* Lightbox Modal */}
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
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-xl border border-[#30291F] bg-[#141414]"
          >
            <div className="flex items-center justify-between border-b border-[#30291F] px-5 py-3.5">
              <div>
                <p className="font-display text-sm font-medium text-[#F5F1E8] sm:text-base">
                  {previewCert.title}
                </p>
                <p className="text-xs text-[#A9A49B]">
                  {previewCert.issuer} · {previewCert.date}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={previewCert.downloadUrl}
                  download={previewCert.downloadName}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D4AF70]/60 px-3 py-1.5 text-xs font-medium text-[#D4AF70] transition-colors hover:bg-[#D4AF70] hover:text-[#0B0B0B]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close preview"
                  className="rounded-md border border-[#30291F] p-1.5 text-[#A9A49B] transition-colors hover:border-[#D4AF70]/60 hover:text-[#F5F1E8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[75vh] overflow-auto bg-[#0B0B0B] p-4">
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
