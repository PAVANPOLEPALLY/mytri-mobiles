import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getAllRepairs, type Repair } from '../../services/adminService';
import { REPAIR_STATUSES } from '../../lib/constants';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { EmptyState } from '../../components/ui/EmptyState';
import { useToast } from '../../contexts/ToastContext';
import { cn, formatDate, formatDateTime } from '../../lib/utils';
import { Search, ChevronLeft, ChevronRight, ArrowUpDown, Eye, ClipboardList, X } from 'lucide-react';

const PAGE_SIZE = 8;
type SortKey = 'createdAt' | 'repairId' | 'status' | 'pickupDate';

export function AdminRepairs() {
  const [repairs, setRepairs] = useState<Repair[] | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [sortKey, setSortKey] = useState<SortKey>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const { notify } = useToast();

  const load = useCallback(async () => {
    try {
      const res = await getAllRepairs({ page, limit: PAGE_SIZE, search, status: statusFilter, sort: sortKey, order: sortDir });
      setRepairs(res.repairs);
      setTotalPages(res.totalPages);
      setTotal(res.total);
    } catch (e: any) {
      notify('error', e.message);
      setRepairs([]);
    }
  }, [page, search, statusFilter, sortKey, sortDir, notify]);

  useEffect(() => { load(); }, [load]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
    setPage(1);
  };

  const clearFilters = () => { setSearch(''); setStatusFilter('All'); setPage(1); };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight">Repair Management</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Search, filter, and manage all repair requests.</p>
      </div>

      <div className="glass-card p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="input !pl-10" placeholder="Search by Repair ID, name, phone, or device..." />
          </div>
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} className="input sm:w-48">
            <option value="All">All Statuses</option>
            {REPAIR_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {(search || statusFilter !== 'All') && <button onClick={clearFilters} className="btn-ghost !py-3"><X className="h-4 w-4" /> Clear</button>}
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        {repairs === null ? <div className="p-4"><TableSkeleton rows={6} /></div> :
         repairs.length === 0 ? <EmptyState icon={ClipboardList} title="No repairs found" description="Try adjusting your search or filters." className="m-4" /> : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800">
                  <tr>
                    <Th label="Repair ID" sortKey="repairId" current={sortKey} dir={sortDir} onSort={toggleSort} />
                    <Th label="Customer" />
                    <Th label="Device" />
                    <Th label="Status" sortKey="status" current={sortKey} dir={sortDir} onSort={toggleSort} />
                    <Th label="Pickup" sortKey="pickupDate" current={sortKey} dir={sortDir} onSort={toggleSort} />
                    <Th label="Created" sortKey="createdAt" current={sortKey} dir={sortDir} onSort={toggleSort} />
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {repairs.map((r) => (
                    <tr key={r._id} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-3 font-semibold text-brand-600 dark:text-brand-400">{r.repairId}</td>
                      <td className="px-4 py-3"><p className="font-medium text-slate-800 dark:text-slate-200">{r.customer.name}</p><p className="text-xs text-slate-500">{r.customer.phone}</p></td>
                      <td className="px-4 py-3"><p className="font-medium">{r.device.brand}</p><p className="text-xs text-slate-500">{r.device.model}</p></td>
                      <td className="px-4 py-3"><StatusBadge status={r.status} size="sm" /></td>
                      <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{formatDate(r.pickupDate)}<br /><span className="text-xs text-slate-400">{r.pickupTime}</span></td>
                      <td className="px-4 py-3 text-xs text-slate-500">{formatDateTime(r.createdAt)}</td>
                      <td className="px-4 py-3 text-right">
                        <Link to={`/admin/repairs/${r.repairId}`} className="inline-flex items-center gap-1 rounded-lg bg-brand-500/10 px-3 py-1.5 text-xs font-semibold text-brand-600 transition hover:bg-brand-500/20 dark:text-brand-400"><Eye className="h-3.5 w-3.5" /> View</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 dark:border-slate-800">
              <p className="text-xs text-slate-500">{total} repair{total !== 1 ? 's' : ''} · Page {page} of {totalPages}</p>
              <div className="flex gap-2">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 text-slate-500 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"><ChevronLeft className="h-4 w-4" /></button>
                <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 text-slate-500 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"><ChevronRight className="h-4 w-4" /></button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Th({ label, sortKey, current, dir, onSort }: { label: string; sortKey?: SortKey; current?: SortKey; dir?: 'asc' | 'desc'; onSort?: (k: SortKey) => void }) {
  const sortable = !!sortKey && !!onSort;
  const active = sortable && current === sortKey;
  return (
    <th className="px-4 py-3">
      {sortable ? (
        <button onClick={() => onSort!(sortKey!)} className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider transition hover:text-slate-800 dark:hover:text-slate-200">
          {label}<ArrowUpDown className={cn('h-3 w-3', active && dir === 'asc' && 'rotate-180 text-brand-500', active && dir === 'desc' && 'text-brand-500')} />
        </button>
      ) : <span className="font-semibold uppercase tracking-wider">{label}</span>}
    </th>
  );
}
