import { PROFILE } from '../data/profile';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
];

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.links.email)}&su=${encodeURIComponent('Portfolio Inquiry — Matthews Nickle A')}`;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-stroke bg-bg px-4 py-10 sm:px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 md:grid-cols-3">
        <div>
          <p className="text-sm font-semibold tracking-wide text-text">{PROFILE.fullName}</p>
          <p className="mt-1 text-xs text-muted">{PROFILE.title}</p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center md:justify-center gap-x-5 gap-y-2 text-xs text-muted"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-text transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col md:items-end gap-1.5 text-xs text-muted">
          <div className="flex items-center gap-3">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              GitHub
            </a>
            <span>·</span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
            <span>·</span>
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              Email
            </a>
            <span>·</span>
            <a
              href={PROFILE.links.phoneHref}
              className="hover:text-accent transition-colors"
            >
              📞 {PROFILE.links.phoneDisplay}
            </a>
          </div>
          <p>© {currentYear} {PROFILE.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
