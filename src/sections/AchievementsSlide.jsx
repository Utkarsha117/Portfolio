import { useEffect, useState } from 'react';
import { Award, Download, Eye, Sparkles, Trophy, X } from 'lucide-react';
import Reveal from '../components/Reveal';
import SectionBotanicalAccent from '../components/SectionBotanicalAccent';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import {
  achievementsData,
  certificateCardsData,
  certificationsData,
  extracurricularCertificatesData,
} from '../data/portfolioData';

function CertificateGalleryCard({ cert, onPreview }) {
  return (
    <SectionCard
      variant="surface"
      className="flex h-full flex-col overflow-hidden p-0 sm:p-0"
    >
      <button
        type="button"
        onClick={() => onPreview(cert)}
        className="group relative block w-full overflow-hidden border-b border-[#393126] bg-[#0B0B0B]"
        aria-label={`Preview ${cert.title} certificate`}
      >
        <img
          src={cert.previewImage}
          alt={`${cert.title} certificate by ${cert.issuer}`}
          className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-[#0B0B0B]/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF70]/60 bg-[#0B0B0B]/90 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#E8C98A]">
            <Eye className="h-3.5 w-3.5 text-[#D4AF70]" />
            <span>Preview</span>
          </span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#D4AF70]">
          {cert.issuer} <span className="text-[#B8B4AD]">· {cert.date}</span>
        </p>

        <h3 className="mt-2 font-serif-display text-xl font-medium text-[#F5F1E8]">
          {cert.title}
        </h3>

        {cert.credentialId && (
          <p className="mt-1 text-xs text-[#B8B4AD]">ID: {cert.credentialId}</p>
        )}

        {cert.venue && (
          <p className="mt-1 text-xs text-[#B8B4AD]">{cert.venue}</p>
        )}

        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <button
            type="button"
            onClick={() => onPreview(cert)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#393126] bg-[#0B0B0B] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#F5F1E8] transition-colors hover:border-[#D4AF70]"
          >
            <Eye className="h-3.5 w-3.5 text-[#D4AF70]" />
            <span>View</span>
          </button>
          <a
            href={cert.downloadUrl}
            download={cert.downloadName}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#D4AF70] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B0B0B] transition-colors hover:bg-[#E8C98A]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </a>
        </div>
      </div>
    </SectionCard>
  );
}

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
      className="relative isolate scroll-mt-20 border-t border-[#393126]/70 bg-[#0B0B0B] py-20 sm:py-24"
      aria-label="Certifications and Achievements"
    >
      <SectionBotanicalAccent variant="achievements" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="06 · Journey — Credentials & Honors"
            title="Certifications &"
            highlightWord="Achievements"
            subtitle="Verified technical credentials, extracurricular youth festival certificates, campus leadership, and co-curricular honors."
          />
        </Reveal>

        {/* Technical Certificate Cards */}
        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {certificateCardsData.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 80}>
              <CertificateGalleryCard cert={cert} onPreview={setPreviewCert} />
            </Reveal>
          ))}
        </div>

        {/* Extracurricular Certificates Section */}
        <Reveal>
          <div className="mb-12 rounded-3xl border border-[#393126] bg-[#100F0D] p-6 sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#393126] pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4AF70]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Extracurriculars</span>
                </p>
                <h3 className="mt-2 font-serif-display text-2xl font-normal text-[#F5F1E8] sm:text-3xl">
                  Cultural &amp; Youth Festival{' '}
                  <span className="italic text-[#D4AF70]">Certificates</span>
                </h3>
              </div>
              <p className="text-xs text-[#B8B4AD]">
                Shivaji University, Kolhapur · 45th Youth Festival (2025–2026)
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {extracurricularCertificatesData.map((cert, idx) => (
                <Reveal key={cert.id} delay={idx * 90}>
                  <CertificateGalleryCard cert={cert} onPreview={setPreviewCert} />
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Refined Lists */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <SectionCard variant="surface" className="h-full">
              <div className="flex items-center gap-3 border-b border-[#393126] pb-4">
                <Award className="h-4 w-4 text-[#D4AF70]" />
                <h3 className="font-serif-display text-2xl font-normal text-[#F5F1E8]">
                  Certifications &amp; Activities
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {certificationsData.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-[1.7] text-[#B8B4AD]"
                  >
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#D4AF70]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>
          </Reveal>

          <Reveal delay={100}>
            <SectionCard variant="surface" className="h-full">
              <div className="flex items-center gap-3 border-b border-[#393126] pb-4">
                <Trophy className="h-4 w-4 text-[#D4AF70]" />
                <h3 className="font-serif-display text-2xl font-normal text-[#F5F1E8]">
                  Leadership &amp; Achievements
                </h3>
              </div>
              <ul className="mt-5 space-y-3">
                {achievementsData.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-[1.7] text-[#B8B4AD]"
                  >
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#D4AF70]" />
                    <span>{item}</span>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/90 p-4 backdrop-blur-md sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-[#393126] bg-[#141414]"
          >
            <div className="flex items-center justify-between border-b border-[#393126] px-6 py-4">
              <div>
                <p className="font-serif-display text-xl font-medium text-[#F5F1E8]">
                  {previewCert.title}
                </p>
                <p className="text-xs text-[#D4AF70]">
                  {previewCert.issuer} · {previewCert.date}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={previewCert.downloadUrl}
                  download={previewCert.downloadName}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF70] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B0B0B] hover:bg-[#E8C98A]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#393126] bg-[#0B0B0B] text-[#B8B4AD] hover:border-[#D4AF70] hover:text-[#F5F1E8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[75vh] overflow-auto bg-[#0B0B0B] p-4">
              <img
                src={previewCert.previewImage}
                alt={previewCert.title}
                className="mx-auto max-h-[70vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
