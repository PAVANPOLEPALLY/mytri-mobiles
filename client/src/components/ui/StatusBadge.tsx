import { cn } from '../../lib/utils';
import { STATUS_META } from '../../lib/constants';

export function StatusBadge({ status, size = 'md' }: { status: string; size?: 'sm' | 'md' }) {
  const meta = STATUS_META[status] ?? STATUS_META.Pending;
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full font-medium', meta.bg, meta.text, size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-xs')}>
      <span className={cn('h-1.5 w-1.5 rounded-full', meta.dot)} />
      {status}
    </span>
  );
}
