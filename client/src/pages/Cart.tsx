import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../lib/utils';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { EmptyState } from '../components/ui/EmptyState';
import { Trash2, ArrowLeft, Plus, Minus, ShoppingBag } from 'lucide-react';

export function Cart() {
  const { items, count, subtotal, updateItem, removeItem } = useCart();
  const navigate = useNavigate();

  const vat = useMemo(() => subtotal * 0.05, [subtotal]);
  const delivery = useMemo(() => (subtotal === 0 ? 0 : 15), [subtotal]);
  const total = useMemo(() => subtotal + vat + delivery, [subtotal, vat, delivery]);

  if (items.length === 0) {
    return (
      <div className="relative isolate overflow-hidden pt-28 pb-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
        <div className="section">
          <ScrollReveal className="mx-auto max-w-xl text-center">
            <EmptyState
              icon={ShoppingBag}
              title="Your cart is empty"
              description="Browse products and add items to your cart before checkout."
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
      <div className="section grid gap-10 xl:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-600">Shopping Cart</p>
              <h1 className="font-display text-3xl font-bold tracking-tight">Review your order</h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{count} item{count === 1 ? '' : 's'} in your cart.</p>
            </div>
            <button onClick={() => navigate('/products')} className="btn-ghost inline-flex items-center gap-2"><ArrowLeft className="h-4 w-4" /> Continue shopping</button>
          </div>

          <div className="glass-card overflow-hidden">
            <div className="grid gap-4 p-4 sm:p-6">
              {items.map((item) => (
                <div key={item.productId} className="grid gap-4 rounded-[2rem] border border-slate-200 p-4 sm:grid-cols-[1fr_auto] sm:items-center dark:border-slate-800">
                  <div className="flex items-center gap-4">
                    <div className="h-24 w-24 rounded-3xl bg-slate-100 p-3 dark:bg-slate-950">
                      {item.image ? <img src={item.image} alt={item.name} className="h-full w-full object-contain" /> : <ShoppingBag className="h-8 w-8 text-brand-500" />}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{item.sku}</p>
                      <p className="mt-2 text-sm font-semibold text-brand-600 dark:text-brand-400">{formatCurrency(item.price)}</p>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:items-end">
                    <div className="flex items-center gap-1 rounded-3xl border border-slate-200 bg-white p-2 text-sm dark:border-slate-800 dark:bg-slate-900">
                      <button onClick={() => updateItem(item.productId, item.quantity - 1)} className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><Minus className="h-4 w-4" /></button>
                      <span className="w-10 text-center font-semibold">{item.quantity}</span>
                      <button onClick={() => updateItem(item.productId, item.quantity + 1)} className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><Plus className="h-4 w-4" /></button>
                    </div>
                    <button onClick={() => removeItem(item.productId)} className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"><Trash2 className="h-4 w-4" /> Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h2 className="font-display text-lg font-semibold">Order summary</h2>
            <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-center justify-between"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
              <div className="flex items-center justify-between"><span>VAT (5%)</span><span>{formatCurrency(vat)}</span></div>
              <div className="flex items-center justify-between"><span>Delivery</span><span>{delivery === 0 ? 'Free' : formatCurrency(delivery)}</span></div>
              <div className="border-t border-slate-200 pt-4 dark:border-slate-800 flex items-center justify-between text-base font-semibold text-slate-900 dark:text-white"><span>Total</span><span>{formatCurrency(total)}</span></div>
            </div>
            <button onClick={() => navigate('/checkout')} className="btn-primary mt-6 w-full">Proceed to checkout</button>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-display text-base font-semibold">Need help?</h3>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Our support team is available via WhatsApp and email if you need assistance completing your order.</p>
            <div className="mt-4 grid gap-3">
              <a href="mailto:support@mythrimobiles.com" className="btn-ghost w-full">Email support</a>
              <a href="https://wa.me/919490707567" target="_blank" rel="noreferrer" className="btn-ghost w-full">WhatsApp support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
