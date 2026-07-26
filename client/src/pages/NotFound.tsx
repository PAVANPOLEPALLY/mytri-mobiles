import { Link } from 'react-router-dom';
import { Home, Search, Wrench } from 'lucide-react';

export function NotFound() {
  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-brand-50 dark:from-slate-950 dark:via-slate-950 dark:to-brand-950/30" />
      <div className="absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />
      <div className="text-center">
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-brand-500" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-xl"><Wrench className="h-10 w-10" /></span>
        </div>
        <p className="mt-6 font-display text-7xl font-extrabold heading-gradient">404</p>
        <h1 className="mt-2 font-display text-2xl font-bold">Page not found</h1>
        <p className="mx-auto mt-2 max-w-sm text-slate-600 dark:text-slate-400">The page you’re looking for doesn’t exist or has been moved. Let’s get you back on track.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary"><Home className="h-4 w-4" /> Back Home</Link>
          <Link to="/track" className="btn-ghost"><Search className="h-4 w-4" /> Track a Repair</Link>
        </div>
      </div>
    </div>
  );
}
