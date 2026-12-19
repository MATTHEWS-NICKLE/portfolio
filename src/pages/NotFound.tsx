import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 text-center text-text">
      <p className="font-mono text-xs tracking-[0.22em] text-accent uppercase">404</p>
      <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight">
        <span className="text-text">Page Not </span>
        <span className="text-accent-gradient">Found</span>
      </h1>
      <p className="mt-3 max-w-md text-sm text-muted">
        The route you requested does not exist. Return to the main portfolio page.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent-gradient px-5 py-2.5 text-xs font-semibold text-[#0A0A0A]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>
    </div>
  );
}
