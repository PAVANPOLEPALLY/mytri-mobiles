import { useCallback, useEffect, useState } from 'react';
import { getOrders, type Order, updateOrderStatus } from '../../services/orderService';
import { useToast } from '../../contexts/ToastContext';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { EmptyState } from '../../components/ui/EmptyState';
import { Truck, Search } from 'lucide-react';
import { cn, formatCurrency } from '../../lib/utils';

const ORDER_STATUSES = ['All', 'Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'] as const;

type OrderStatus = (typeof ORDER_STATUSES)[number];

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<OrderStatus>('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { notify } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getOrders({ status: statusFilter, search, page, limit: 10 });
      setOrders(res.orders);
      setTotalPages(res.totalPages);
    } catch (err: any) {
      notify('error', err.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [notify, page, search, statusFilter]);

  useEffect(() => { load(); }, [load]);

  const handleStatusUpdate = async (orderId: string, status: string) => {
    try {
      await updateOrderStatus(orderId, status);
      notify('success', `Order ${orderId} marked ${status}`);
      load();
    } catch (err: any) {
      notify('error', err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Order Management</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Track online orders and update delivery status from one place.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value as OrderStatus); setPage(1); }} className="input text-sm">
            {ORDER_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="input !pl-10 text-sm" placeholder="Search orders" />
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        {loading ? <TableSkeleton rows={8} /> : orders?.length === 0 ? <EmptyState icon={Truck} title="No orders found" description="Try a different filter or search term." className="m-4" /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Created</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {orders?.map((order) => (
                  <tr key={order._id} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-200">{order.orderId}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{order.customer.name}<br /><span className="text-xs">{order.customer.phone}</span></td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{formatCurrency(order.totalAmount)}</td>
                    <td className="px-4 py-3"><span className={cn('inline-flex rounded-full px-3 py-1 text-xs font-semibold', order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : order.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300')}>{order.status}</span></td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-right space-x-2">
                      <button onClick={() => handleStatusUpdate(order.orderId, order.status === 'Pending' ? 'Confirmed' : 'Delivered')} className="inline-flex items-center gap-1 rounded-xl bg-brand-500 px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-600">{order.status === 'Pending' ? 'Confirm' : 'Mark Delivered'}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-xs text-slate-500 dark:border-slate-800">
        <span>Page {page} of {totalPages}</span>
        <div className="flex items-center gap-2">
          <button onClick={() => setPage((v) => Math.max(1, v - 1))} disabled={page === 1} className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:opacity-40 dark:border-slate-700">Previous</button>
          <button onClick={() => setPage((v) => Math.min(totalPages, v + 1))} disabled={page === totalPages} className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:opacity-40 dark:border-slate-700">Next</button>
        </div>
      </div>
    </div>
  );
}
