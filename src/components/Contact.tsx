import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';

const EMAIL_SUBJECT = 'Portfolio Inquiry — Matthews Nickle A';
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.links.email)}&su=${encodeURIComponent(EMAIL_SUBJECT)}`;
const MAILTO_URL = `mailto:${PROFILE.links.email}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`;

export function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-stroke/60 py-16 sm:py-24 px-4 sm:px-6"
    >
      {/* Subtle cinematic atmosphere matching Hero */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-tech-grid opacity-45" />
        <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/12 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight leading-tight">
          <span className="text-text">Have an Idea? </span>
          <span className="text-accent-gradient">Let&apos;s Build It.</span>
        </h2>

        <p className="mx-auto mt-3.5 max-w-2xl text-sm sm:text-base leading-relaxed text-muted">
          I&apos;m always interested in exploring meaningful technical ideas, building useful
          applications and connecting with people who share a passion for technology.
        </p>

        {/* Primary Action Buttons */}
        <div className="mx-auto mt-7 grid w-full max-w-[430px] grid-cols-1 gap-3 sm:grid-cols-2">
          <a
            href={GMAIL_COMPOSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleCopy(PROFILE.links.email, 'email')}
            className="flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent bg-accent-gradient px-6 text-sm font-semibold leading-none text-[#0A0A0A] shadow-[0_0_24px_rgba(137,170,204,0.22)] transition-opacity hover:opacity-95"
          >
            <Mail className="h-4 w-4 shrink-0" />
            <span>Email Me</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
          </a>

          <a
            href={PROFILE.links.resumePdf}
            download="Matthews_Nickle_Resume.pdf"
            className="flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-accent/45 bg-surface/85 px-6 text-sm font-semibold leading-none text-text hover:border-accent hover:bg-surface transition-colors"
          >
            <Download className="h-4 w-4 shrink-0 text-accent" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Individual Email & Mobile Cards */}
        <div className="mx-auto mt-7 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Email Card */}
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-stroke bg-surface/75 px-4 py-3 text-left transition-colors hover:border-accent/45">
            <a href={MAILTO_URL} className="flex min-w-0 flex-1 items-center gap-3 group">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stroke bg-bg text-accent">
                <Mail className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-medium tracking-[0.18em] text-muted uppercase">
                  Email
                </p>
                <p className="truncate text-xs sm:text-sm font-medium text-text group-hover:text-accent transition-colors">
                  {PROFILE.links.email}
                </p>
              </div>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.links.email, 'email')}
              aria-label="Copy email address"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stroke bg-bg text-muted hover:border-accent/50 hover:text-text transition-colors"
            >
              {copiedField === 'email' ? (
                <Check className="h-3.5 w-3.5 text-accent" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {/* Mobile Dialer Card */}
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-stroke bg-surface/75 px-4 py-3 text-left transition-colors hover:border-accent/45">
            <a
              href={PROFILE.links.phoneHref}
              aria-label={`Open dialer for ${PROFILE.links.phoneDisplay}`}
              className="flex min-w-0 flex-1 items-center gap-3 group"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-stroke bg-bg text-base"
              >
                📞
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-medium tracking-[0.18em] text-muted uppercase">
                  Mobile · Tap to Dial
                </p>
                <p className="truncate text-xs sm:text-sm font-medium text-text group-hover:text-accent transition-colors">
                  {PROFILE.links.phoneDisplay}
                </p>
              </div>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.links.phoneDisplay, 'phone')}
              aria-label="Copy mobile number"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stroke bg-bg text-muted hover:border-accent/50 hover:text-text transition-colors"
            >
              {copiedField === 'phone' ? (
                <Check className="h-3.5 w-3.5 text-accent" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Social Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/75 px-4 py-2 text-xs text-muted hover:border-accent/50 hover:text-text transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5 text-accent" />
            LinkedIn
          </a>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface/75 px-4 py-2 text-xs text-muted hover:border-accent/50 hover:text-text transition-colors"
          >
            <Github className="h-3.5 w-3.5 text-accent" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
