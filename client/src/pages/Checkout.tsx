import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useCart } from '../contexts/CartContext';
import { placeOrder } from '../services/orderService';
import { formatCurrency } from '../lib/utils';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { EmptyState } from '../components/ui/EmptyState';
import { useToast } from '../contexts/ToastContext';
import { ShoppingBag, CreditCard, Truck, CheckCircle } from 'lucide-react';

type CheckoutForm = {
  fullName: string;
  phone: string;
  email?: string;
  shippingAddress: string;
  notes?: string;
};

export function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<CheckoutForm>();
  const { notify } = useToast();
  const [orderId, setOrderId] = useState<string | null>(null);

  const vat = useMemo(() => subtotal * 0.05, [subtotal]);
  const delivery = useMemo(() => (subtotal === 0 ? 0 : 15), [subtotal]);
  const total = useMemo(() => subtotal + vat + delivery, [subtotal, vat, delivery]);

  const onSubmit = async (data: CheckoutForm) => {
    if (items.length === 0) return;
    try {
      const res = await placeOrder({
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        shippingAddress: data.shippingAddress,
        paymentMethod: 'Online Payment',
        notes: data.notes,
        items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })),
      });
      setOrderId(res.orderId);
      clearCart();
      notify('success', 'Order placed successfully.');
    } catch (err: any) {
      notify('error', err.message || 'Could not place order.');
    }
  };

  if (orderId) {
    return (
      <div className="relative isolate overflow-hidden pt-28 pb-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
        <div className="section mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <div className="glass-card p-10">
              <CheckCircle className="mx-auto h-16 w-16 text-brand-500" />
              <h1 className="mt-6 text-3xl font-bold tracking-tight">Order confirmed</h1>
              <p className="mt-3 text-slate-600 dark:text-slate-400">Your order ID is <span className="font-semibold text-slate-900 dark:text-white">{orderId}</span>.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button onClick={() => navigate('/products')} className="btn-primary">Continue shopping</button>
                <button onClick={() => navigate('/cart')} className="btn-ghost">View cart</button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="relative isolate overflow-hidden pt-28 pb-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
        <div className="section">
          <ScrollReveal className="mx-auto max-w-xl text-center">
            <EmptyState
              icon={ShoppingBag}
              title="Your cart is empty"
              description="Add products to your cart before checking out."
              action={<button onClick={() => navigate('/products')} className="btn-primary">Shop products</button>}
            />
          </ScrollReveal>
        </div>
      </div>
    );
  }

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
      <div className="section grid gap-10 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Checkout</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">Complete your purchase</h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Securely place your order with online payment.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="glass-card p-6 space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full Name" error={errors.fullName?.message}>
                <input className="input" {...register('fullName', { required: 'Full name is required' })} />
              </Field>
              <Field label="Phone" error={errors.phone?.message}>
                <input className="input" {...register('phone', { required: 'Phone is required' })} />
              </Field>
              <Field label="Email (optional)" error={errors.email?.message}>
                <input className="input" type="email" {...register('email', { pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
              </Field>
            </div>

            <Field label="Shipping Address" error={errors.shippingAddress?.message}>
              <textarea rows={3} className="input resize-none" {...register('shippingAddress', { required: 'Shipping address is required' })} />
            </Field>

            <Field label="Order notes" error={errors.notes?.message}>
              <textarea rows={3} className="input resize-none" {...register('notes')} placeholder="Add delivery instructions or a gift message." />
            </Field>

            <button type="submit" disabled={isSubmitting} className="btn-primary w-full">{isSubmitting ? 'Placing order…' : 'Place order'}</button>
          </form>
        </div>

        <aside className="space-y-6">
          <div className="glass-card p-6">
            <div className="flex items-center gap-3 text-brand-600"><CreditCard className="h-5 w-5" /><h2 className="font-display text-lg font-semibold">Payment summary</h2></div>
            <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
              <div className="flex items-center justify-between"><span>VAT (5%)</span><span>{formatCurrency(vat)}</span></div>
              <div className="flex items-center justify-between"><span>Delivery</span><span>{delivery === 0 ? 'Free' : formatCurrency(delivery)}</span></div>
              <div className="border-t border-slate-200 pt-4 dark:border-slate-800 flex items-center justify-between text-base font-semibold text-slate-900 dark:text-white"><span>Total</span><span>{formatCurrency(total)}</span></div>
            </div>
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center gap-3 text-slate-900 dark:text-white"><Truck className="h-5 w-5 text-brand-500" /><h2 className="font-display text-lg font-semibold">Delivery details</h2></div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Orders are processed immediately and dispatched within 24 hours.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  );
}
