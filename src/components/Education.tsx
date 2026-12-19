import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, ExternalLink, GraduationCap, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE, type CertificationItem } from '../data/profile';

export function Education() {
  const { education, certifications } = PROFILE;
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section
      id="education"
      className="relative scroll-mt-24 py-14 sm:py-20 px-4 sm:px-6 border-t border-stroke/60"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight">
            <span className="text-text">Education &amp; </span>
            <span className="text-accent-gradient">Credentials</span>
          </h2>
        </div>

        {/* Education Card */}
        <div className="gradient-border rounded-3xl bg-surface/80 p-6 sm:p-8 backdrop-blur-md">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-stroke bg-bg text-accent">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-accent uppercase">
                  {PROFILE.fullName}
                </p>
                <h3 className="mt-1 text-xl sm:text-2xl font-semibold text-text">
                  {education.college}
                </h3>
                <p className="mt-1 text-sm sm:text-base text-muted">{education.degree}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 md:text-right">
              <div className="rounded-2xl border border-stroke bg-bg/80 px-4 py-2.5">
                <p className="text-[10px] tracking-[0.18em] text-muted uppercase">
                  Graduation
                </p>
                <p className="mt-0.5 text-base font-semibold text-text">
                  {education.graduationYear}
                </p>
              </div>
              <div className="rounded-2xl border border-stroke bg-bg/80 px-4 py-2.5">
                <p className="text-[10px] tracking-[0.18em] text-muted uppercase">CGPA</p>
                <p className="mt-0.5 text-base font-semibold text-accent">{education.cgpa}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-stroke/80 pt-5">
            <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
              Core Computer Science &amp; AI Coursework
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-full border border-stroke bg-bg/75 px-3.5 py-1.5 text-xs text-text/90"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Certifications Gallery with Actual Certificate Images */}
        <div>
          <div className="mb-4 flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-text">Verified Certifications</h3>
            <span className="text-xs text-muted">Click any certificate to inspect or open PDF</span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="gradient-border group flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-surface/75 p-3.5 transition-all hover:bg-surface hover:shadow-[0_0_28px_rgba(137,170,204,0.08)]"
              >
                <div>
                  {/* Certificate Image Thumbnail */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View ${cert.title} certificate`}
                    className="relative block w-full overflow-hidden rounded-xl border border-stroke bg-white/95 aspect-[4/3] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.title} — ${cert.issuer}`}
                      loading="lazy"
                      className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-bg/85 text-text opacity-85 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5 text-accent" />
                    </span>
                  </button>

                  <div className="mt-3.5 px-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-stroke bg-bg/80 px-2.5 py-0.5 text-[10px] font-medium text-accent">
                        <Award className="h-3 w-3" />
                        {cert.highlight}
                      </span>
                      <span className="font-mono text-[10px] text-muted">{cert.year}</span>
                    </div>

                    <h4 className="mt-2.5 text-sm font-semibold leading-snug text-text">
                      {cert.title}
                    </h4>
                    <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stroke/80 px-1 pt-3 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="font-medium text-text hover:text-accent transition-colors"
                  >
                    Preview Image
                  </button>
                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                  >
                    {cert.fileUrl.endsWith('.pdf') ? 'PDF' : 'Open'}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Image Lightbox Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={selectedCert.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCert(null)}
                className="fixed inset-0 z-[100] flex h-[100dvh] w-screen items-center justify-center bg-black/85 p-4 backdrop-blur-md"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={(e) => e.stopPropagation()}
                  className="gradient-border flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-surface p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4 mb-4 shrink-0">
                    <div>
                      <span className="text-[11px] font-medium tracking-[0.16em] text-accent uppercase">
                        {selectedCert.issuer} · {selectedCert.year}
                      </span>
                      <h3 className="mt-1 text-lg sm:text-xl font-semibold text-text">
                        {selectedCert.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(null)}
                      aria-label="Close certificate preview"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-stroke bg-bg text-muted hover:text-text"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex-1 min-h-0 overflow-hidden rounded-2xl border border-stroke bg-white flex items-center justify-center">
                    <img
                      src={selectedCert.imageUrl}
                      alt={selectedCert.title}
                      className="max-h-[65dvh] w-full object-contain"
                    />
                  </div>

                  <div className="mt-4 flex justify-end shrink-0">
                    <a
                      href={selectedCert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-accent-gradient px-5 py-2 text-xs font-semibold text-[#0A0A0A]"
                    >
                      {selectedCert.fileUrl.endsWith('.pdf')
                        ? 'Open Original PDF'
                        : 'Open Original Image'}
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
