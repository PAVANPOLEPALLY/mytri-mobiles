import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { trackRepair, type Repair } from '../services/repairService';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { Timeline } from '../components/ui/Timeline';
import { StatusBadge } from '../components/ui/StatusBadge';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { formatDate, formatCurrency } from '../lib/utils';
import { Search, Smartphone, User, MapPin, Calendar, Wrench, Loader2, PackageSearch, Hash, X } from 'lucide-react';

export function TrackRepair() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('id') || '');
  const [repair, setRepair] = useState<Repair | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const search = async (value: string) => {
    const term = value.trim();
    if (!term) return;
    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      const isRepairId = /^REP-\d{4}-\d{6}$/.test(term);
      const res = await trackRepair(isRepairId ? { repairId: term } : { phone: term });
      setRepair(res.repair);
    } catch (err: any) {
      setRepair(null);
      setError(err.message || 'No repair found.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = params.get('id');
    if (id) { setQuery(id); search(id); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) setParams({ id: query.trim() });
    search(query);
  };

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
      <div className="section">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">Track Repair</span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Where's my <span className="heading-gradient">phone?</span></h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Enter your Repair ID or the phone number you used when booking.</p>
        </ScrollReveal>

        <ScrollReveal delay={100} className="mx-auto mt-8 max-w-3xl">
          <form onSubmit={onSubmit} className="glass-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} className="input !pl-11" placeholder="REP-2026-000001 or +1 555..." />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Track repair
            </button>
          </form>
        </ScrollReveal>

        <div className="mx-auto mt-10 max-w-4xl">
          {loading && <div className="glass-card p-6"><Skeleton className="mb-4 h-6 w-1/3" /><Skeleton className="mb-2 h-4 w-2/3" /><Skeleton className="mb-6 h-4 w-1/2" /><div className="space-y-3"><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /><Skeleton className="h-12 w-full" /></div></div>}

          {!loading && error && !repair && <EmptyState icon={PackageSearch} title="No repair found" description={error} action={<button onClick={() => { setQuery(''); setSearched(false); setError(null); }} className="btn-ghost">Try again</button>} />}

          {!loading && !error && !repair && !searched && <EmptyState icon={Search} title="Track your repair" description="Enter a Repair ID or phone number above to see live status and timeline." />}

          {!loading && repair && (
            <div className="space-y-6">
              <div className="glass-card overflow-hidden p-6">
                <div className="grid gap-4 md:grid-cols-3 md:items-center">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-brand-600">Repair summary</p>
                    <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{repair.device.brand} {repair.device.model}</h2>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Booked by {repair.customer.name} · {repair.customer.phone}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-slate-500">Pickup date</p>
                    <p className="mt-2 font-semibold text-slate-900 dark:text-white">{formatDate(repair.pickupDate)} · {repair.pickupTime}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950">
                    <p className="text-slate-500">Current status</p>
                    <p className="mt-2 font-semibold text-brand-600 dark:text-brand-400">{repair.status}</p>
                  </div>
                </div>
              </div>
              <RepairDetails repair={repair} onPreviewImage={setPreviewImage} />
            </div>
          )}
        </div>
      </div>
      {previewImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4">
          <div className="relative max-h-full w-full max-w-4xl overflow-hidden rounded-[2rem] bg-slate-950 shadow-2xl">
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/70 text-white transition hover:bg-slate-800"
            ><X className="h-5 w-5" /></button>
            <img src={previewImage} alt="Repair preview" className="h-[80vh] w-full object-contain bg-slate-950" />
          </div>
        </div>
      )}
    </div>
  );
}

function RepairDetails({ repair, onPreviewImage }: { repair: Repair; onPreviewImage: (src: string) => void }) {
  return (
    <ScrollReveal>
      <div className="glass-card overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-200/60 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500"><Hash className="h-3.5 w-3.5" /> Repair ID</div>
            <p className="font-display text-2xl font-bold heading-gradient">{repair.repairId}</p>
          </div>
          <StatusBadge status={repair.status} />
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-slate-500">Timeline</h3>
            <Timeline repair={repair} />
          </div>

          <div className="space-y-5">
            <div>
              <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-slate-500">Device Information</h3>
              <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex items-center gap-2"><Smartphone className="h-5 w-5 text-brand-500" /><p className="font-semibold">{repair.device.brand} {repair.device.model}</p></div>
                {repair.device.imei && <p className="mt-2 text-xs text-slate-500">IMEI: {repair.device.imei}</p>}
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{repair.problem}</p>
                {repair.images && repair.images.length > 0 && (
                  <div className="mt-4">
                    <h4 className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">Attached Images</h4>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {repair.images.map((src: string, index: number) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => onPreviewImage(src)}
                          className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition hover:border-brand-500 dark:border-slate-800 dark:bg-slate-900"
                        >
                          <img src={src} alt={`Repair image ${index + 1}`} className="h-40 w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-slate-500">Customer & Pickup</h3>
              <div className="grid gap-2 rounded-xl border border-slate-200 p-4 text-sm dark:border-slate-800">
                <Row icon={User} label="Name" value={repair.customer.name} />
                <Row icon={MapPin} label="Address" value={repair.customer.address} />
                <Row icon={Calendar} label="Pickup Date" value={`${formatDate(repair.pickupDate)} · ${repair.pickupTime}`} />
                <Row icon={Calendar} label="Est. Delivery" value={repair.deliveryDate ? formatDate(repair.deliveryDate) : 'TBD'} />
              </div>
            </div>

            {(repair.technicianNotes || repair.estimatedCost || repair.finalCost) && (
              <div>
                <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-slate-500">Technician Notes</h3>
                <div className="grid gap-2 rounded-xl border border-slate-200 p-4 text-sm dark:border-slate-800">
                  {repair.technicianNotes && <Row icon={Wrench} label="Notes" value={repair.technicianNotes} />}
                  {repair.estimatedCost && <Row icon={Wrench} label="Est. Cost" value={formatCurrency(repair.estimatedCost)} />}
                  {repair.finalCost && <Row icon={Wrench} label="Final Cost" value={formatCurrency(repair.finalCost)} />}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

function Row({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
      <div><p className="text-xs text-slate-500">{label}</p><p className="font-medium text-slate-800 dark:text-slate-200">{value}</p></div>
    </div>
  );
}
