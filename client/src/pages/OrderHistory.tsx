import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { getCustomerOrders, type Order } from '../services/orderService';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { formatCurrency } from '../lib/utils';
import { ClipboardList, Clock, Package } from 'lucide-react';

type SearchForm = {
  phone?: string;
  email?: string;
  orderId?: string;
};

export function OrderHistory() {
  const { register, handleSubmit } = useForm<SearchForm>({ defaultValues: { phone: '', email: '', orderId: '' } });
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (values: SearchForm) => {
    setLoading(true);
    setError(null);
    setOrders(null);
    try {
      const res = await getCustomerOrders({ phone: values.phone, email: values.email, orderId: values.orderId });
      setOrders(res.orders);
    } catch (err: any) {
      setError(err.message || 'Unable to load orders.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
      <div className="section">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">Order history</span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Find your previous orders</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Search by order ID, phone number, or email to view the status of your purchase.</p>
        </ScrollReveal>

        <ScrollReveal delay={80} className="mx-auto mt-10 max-w-4xl">
          <form onSubmit={handleSubmit(onSubmit)} className="glass-card flex flex-col gap-4 p-6 md:flex-row md:items-end md:gap-4">
            <div className="flex-1">
              <label className="label">Order ID</label>
              <input {...register('orderId')} className="input" placeholder="REP-2026-000042" />
            </div>
            <div className="flex-1">
              <label className="label">Phone</label>
              <input {...register('phone')} className="input" placeholder="+1 555 010 2030" />
            </div>
            <div className="flex-1">
              <label className="label">Email</label>
              <input type="email" {...register('email')} className="input" placeholder="you@example.com" />
            </div>
            <button type="submit" className="btn-primary w-full md:w-auto">Search orders</button>
          </form>
        </ScrollReveal>

        <div className="mx-auto mt-8 max-w-5xl">
          {loading && <div className="space-y-4"><Skeleton className="h-8 w-1/2" /><Skeleton className="h-72" /></div>}

          {!loading && error && (
            <EmptyState
              icon={ClipboardList}
              title="Search failed"
              description={error}
              className="mt-6"
            />
          )}

          {!loading && orders && orders.length === 0 && (
            <EmptyState
              icon={Clock}
              title="No orders found"
              description="Try a different order ID, phone number, or email address."
              className="mt-6"
            />
          )}

          {!loading && orders && orders.length > 0 && (
            <div className="space-y-6">
              {orders.map((order) => (
                <ScrollReveal key={order._id} className="glass-card overflow-hidden shadow-soft">
                  <div className="grid gap-4 p-6 md:grid-cols-[1.4fr_0.8fr] md:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-sm">
                        <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300"><Package className="h-3.5 w-3.5" /> {order.status}</span>
                        <span className="font-semibold text-slate-900 dark:text-white">Order {order.orderId}</span>
                      </div>
                      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{order.customer.name} · {order.customer.phone}{order.customer.email ? ` · ${order.customer.email}` : ''}</p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Shipping address: {order.shippingAddress}</p>
                    </div>
                    <div className="space-y-2 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950">
                      <div className="flex items-center justify-between"><span className="text-slate-500">Placed</span><span className="font-medium text-slate-900 dark:text-white">{new Date(order.createdAt).toLocaleDateString()}</span></div>
                      <div className="flex items-center justify-between"><span className="text-slate-500">Items</span><span className="font-medium text-slate-900 dark:text-white">{order.items.length}</span></div>
                      <div className="flex items-center justify-between font-semibold text-brand-600 dark:text-brand-400"><span>Total</span><span>{formatCurrency(order.totalAmount)}</span></div>
                    </div>
                  </div>
                  <div className="border-t border-slate-200 px-6 py-4 dark:border-slate-800">
                    <div className="grid gap-4 md:grid-cols-3">
                      {order.items.map((item) => (
                        <div key={`${item.product?._id ?? item.sku}-${item.sku}`} className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.name}</p>
                          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">SKU: {item.sku}</p>
                          <p className="mt-2 text-sm text-slate-500">Qty: {item.quantity}</p>
                          <p className="mt-1 text-sm font-semibold text-brand-600 dark:text-brand-400">{formatCurrency(item.subtotal)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
