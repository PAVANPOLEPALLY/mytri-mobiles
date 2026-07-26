import { Link, useParams } from 'react-router-dom';
import { CheckCircle, Copy, Search, Home, Clock, Truck } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { ScrollReveal } from '../components/ui/ScrollReveal';

export function Success() {
  const { repairId } = useParams();
  const { notify } = useToast();
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(repairId || '');
    setCopied(true);
    notify('success', 'Repair ID copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
      <div className="section">
        <ScrollReveal className="mx-auto max-w-lg text-center">
          <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-brand-500" />
            <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-xl shadow-brand-500/30"><CheckCircle className="h-10 w-10" /></span>
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold tracking-tight">Booking Confirmed!</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Your repair request has been received. Save your Repair ID to track progress.</p>

          <div className="glass-card mt-8 p-6">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Your Repair ID</p>
            <div className="mt-2 flex items-center justify-center gap-2">
              <p className="font-display text-3xl font-extrabold heading-gradient">{repairId}</p>
              <button onClick={copy} className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800" aria-label="Copy">
                {copied ? <CheckCircle className="h-5 w-5 text-brand-500" /> : <Copy className="h-5 w-5" />}
              </button>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 p-4 text-left dark:border-slate-800"><Clock className="h-5 w-5 text-brand-500" /><p className="mt-2 text-xs text-slate-500">Next step</p><p className="text-sm font-semibold">Awaiting acceptance</p></div>
              <div className="rounded-xl border border-slate-200 p-4 text-left dark:border-slate-800"><Truck className="h-5 w-5 text-brand-500" /><p className="mt-2 text-xs text-slate-500">Pickup</p><p className="text-sm font-semibold">We'll text you a rider ETA</p></div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to={`/track?id=${repairId}`} className="btn-primary"><Search className="h-4 w-4" /> Track My Repair</Link>
            <Link to="/" className="btn-ghost"><Home className="h-4 w-4" /> Back Home</Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
