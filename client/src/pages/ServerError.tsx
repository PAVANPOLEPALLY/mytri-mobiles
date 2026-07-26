import { Link } from 'react-router-dom';
import { Home, RefreshCw, AlertTriangle } from 'lucide-react';

export function ServerError() {
  return (
    <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-red-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-950 dark:to-red-950/30" />
      <div className="absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full bg-red-500/10 blur-3xl" />
      <div className="text-center">
        <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-red-500" />
          <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-xl"><AlertTriangle className="h-10 w-10" /></span>
        </div>
        <p className="mt-6 font-display text-7xl font-extrabold text-red-500">500</p>
        <h1 className="mt-2 font-display text-2xl font-bold">Something went wrong</h1>
        <p className="mx-auto mt-2 max-w-sm text-slate-600 dark:text-slate-400">We’re experiencing a server issue on our end. Our team has been notified. Please try again shortly.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={() => window.location.reload()} className="btn-primary"><RefreshCw className="h-4 w-4" /> Try Again</button>
          <Link to="/" className="btn-ghost"><Home className="h-4 w-4" /> Back Home</Link>
        </div>
      </div>
    </div>
  );
}
