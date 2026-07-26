import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats, type DashboardStats } from '../../services/adminService';
import { REPAIR_STATUSES, STATUS_META } from '../../lib/constants';
import { Skeleton, TableSkeleton } from '../../components/ui/Skeleton';
import { ScrollReveal } from '../../components/ui/ScrollReveal';
import { cn, formatDateTime } from '../../lib/utils';
import { ClipboardList, Clock, CheckCircle, XCircle, Package, Wrench, PackageSearch, Truck, TrendingUp, ChevronRight, Bell } from 'lucide-react';

const ICONS: Record<string, any> = {
  Pending: Clock, Accepted: CheckCircle, 'Picked Up': Package, Repairing: Wrench,
  'Waiting For Parts': PackageSearch, 'Ready For Delivery': Truck, Delivered: CheckCircle, Cancelled: XCircle,
};

export function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    getDashboardStats().then((res) => setStats(res)).catch(() => setStats(null));
  }, []);

  const counts = stats?.counts || {};
  const cards = [
    { key: 'Total', label: 'Total Repairs', icon: ClipboardList, color: 'from-slate-600 to-slate-700' },
    { key: 'Pending', label: 'Pending', icon: Clock, color: 'from-amber-500 to-amber-600' },
    { key: 'Accepted', label: 'Accepted', icon: CheckCircle, color: 'from-blue-500 to-blue-600' },
    { key: 'Picked Up', label: 'Picked Up', icon: Package, color: 'from-indigo-500 to-indigo-600' },
    { key: 'Repairing', label: 'Repairing', icon: Wrench, color: 'from-violet-500 to-violet-600' },
    { key: 'Waiting For Parts', label: 'Waiting Parts', icon: PackageSearch, color: 'from-orange-500 to-orange-600' },
    { key: 'Ready For Delivery', label: 'Ready', icon: Truck, color: 'from-teal-500 to-teal-600' },
    { key: 'Delivered', label: 'Delivered', icon: CheckCircle, color: 'from-green-500 to-green-600' },
    { key: 'Cancelled', label: 'Cancelled', icon: XCircle, color: 'from-red-500 to-red-600' },
  ];

  const monthly = stats?.monthly || [];
  const maxMonthly = Math.max(1, ...monthly.map((m) => m.count));
  const recentRepairs = stats?.recentRepairs || [];
  const notifications = stats?.notifications || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Overview of repair requests and activity.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((c) => (
          <div key={c.key} className="glass-card relative overflow-hidden p-4">
            <div className={cn('absolute -right-4 -top-4 h-16 w-16 rounded-full bg-gradient-to-br opacity-10', c.color)} />
            <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br text-white', c.color)}><c.icon className="h-4 w-4" /></span>
            <p className="mt-3 font-display text-2xl font-bold">{stats ? (counts[c.key] || 0) : '—'}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ScrollReveal className="lg:col-span-2">
          <div className="glass-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <div><h2 className="font-display text-lg font-semibold">Monthly Repairs</h2><p className="text-xs text-slate-500">Bookings per month</p></div>
              <TrendingUp className="h-5 w-5 text-brand-500" />
            </div>
            {!stats ? <Skeleton className="h-48 w-full" /> : (
              <div className="flex h-48 items-end justify-between gap-3">
                {monthly.map((m) => (
                  <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                    <div className="flex w-full flex-1 items-end"><div className="w-full rounded-t-lg bg-gradient-to-t from-brand-500 to-accent-500 transition-all duration-700" style={{ height: `${(m.count / maxMonthly) * 100}%`, minHeight: m.count > 0 ? '8px' : '2px' }} title={`${m.count} repairs`} /></div>
                    <span className="text-xs font-medium text-slate-500">{m.month}</span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{m.count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="glass-card h-full p-6">
            <h2 className="mb-4 font-display text-lg font-semibold">Status Distribution</h2>
            {!stats ? <Skeleton className="h-48 w-full" /> : (
              <div className="space-y-2.5">
                {REPAIR_STATUSES.filter((s) => counts[s] > 0).map((s) => {
                  const meta = STATUS_META[s];
                  const pct = counts.Total ? (counts[s] / counts.Total) * 100 : 0;
                  return (
                    <div key={s}>
                      <div className="mb-1 flex items-center justify-between text-xs"><span className="font-medium text-slate-600 dark:text-slate-400">{s}</span><span className="text-slate-500">{counts[s]}</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"><div className={cn('h-full rounded-full', meta.dot)} style={{ width: `${pct}%` }} /></div>
                    </div>
                  );
                })}
                {counts.Total === 0 && <p className="text-sm text-slate-400">No repairs yet.</p>}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ScrollReveal className="lg:col-span-2">
          <div className="glass-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Recent Repairs</h2>
              <Link to="/admin/repairs" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400">View all <ChevronRight className="h-3 w-3" /></Link>
            </div>
            {!stats ? <TableSkeleton rows={4} /> : recentRepairs.length === 0 ? <p className="py-8 text-center text-sm text-slate-400">No repairs yet.</p> : (
              <div className="space-y-2">
                {recentRepairs.map((r) => {
                  const Icon = ICONS[r.status] || Clock;
                  return (
                    <Link key={r._id} to={`/admin/repairs/${r.repairId}`} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 transition hover:border-brand-500 hover:bg-brand-500/5 dark:border-slate-800">
                      <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg', STATUS_META[r.status].bg, STATUS_META[r.status].text)}><Icon className="h-4 w-4" /></span>
                      <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{r.repairId} · {r.device.brand} {r.device.model}</p><p className="truncate text-xs text-slate-500">{r.customer.name} · {formatDateTime(r.createdAt)}</p></div>
                      <span className={cn('h-2 w-2 shrink-0 rounded-full', STATUS_META[r.status].dot)} />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="glass-card h-full p-6">
            <div className="mb-4 flex items-center gap-2"><Bell className="h-4 w-4 text-brand-500" /><h2 className="font-display text-lg font-semibold">Notifications</h2></div>
            {notifications.length === 0 ? <p className="py-8 text-center text-sm text-slate-400">No notifications.</p> : (
              <div className="space-y-2">
                {notifications.map((n) => (
                  <div key={n._id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{n.message}</p>
                    <p className="mt-1 text-xs text-slate-400">{formatDateTime(n.createdAt)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
