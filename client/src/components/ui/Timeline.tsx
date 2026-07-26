import { CheckCircle, Circle, Clock } from 'lucide-react';
import { cn, formatDateTime } from '../../lib/utils';
import { REPAIR_STATUSES } from '../../lib/constants';
import type { Repair } from '../../services/repairService';

export function Timeline({ repair }: { repair: Repair }) {
  const isCancelled = repair.status === 'Cancelled';
  const currentIndex = REPAIR_STATUSES.indexOf(repair.status as any);

  return (
    <div className="relative">
      <div className="absolute left-[15px] top-0 h-full w-px bg-slate-200 dark:bg-slate-800" />
      <ol className="space-y-5">
        {REPAIR_STATUSES.filter((s) => s !== 'Cancelled' || isCancelled).map((status) => {
          const idx = REPAIR_STATUSES.indexOf(status);
          const done = !isCancelled && idx <= currentIndex && currentIndex >= 0;
          const current = status === repair.status;
          const histEntry = repair.history.find((h) => h.status === status);

          if (isCancelled && status === 'Cancelled') {
            return (
              <li key={status} className="relative pl-10">
                <span className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white"><CheckCircle className="h-4 w-4" /></span>
                <div className="pt-1">
                  <p className="font-semibold text-red-600 dark:text-red-400">{status}</p>
                  {histEntry && <p className="text-xs text-slate-500">{formatDateTime(histEntry.changedAt)}</p>}
                  {histEntry?.note && <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{histEntry.note}</p>}
                </div>
              </li>
            );
          }

          return (
            <li key={status} className="relative pl-10">
              <span className={cn('absolute left-0 flex h-8 w-8 items-center justify-center rounded-full border-2 transition', done ? 'border-brand-500 bg-brand-500 text-white' : 'border-slate-300 bg-white text-slate-400 dark:border-slate-700 dark:bg-slate-900', current && 'ring-4 ring-brand-500/20')}>
                {done ? <CheckCircle className="h-4 w-4" /> : current ? <Clock className="h-4 w-4 text-brand-500" /> : <Circle className="h-3 w-3" />}
              </span>
              <div className="pt-1">
                <p className={cn('font-medium', done ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-slate-500')}>{status}</p>
                {histEntry && <p className="text-xs text-slate-500">{formatDateTime(histEntry.changedAt)}</p>}
                {histEntry?.note && <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{histEntry.note}</p>}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
