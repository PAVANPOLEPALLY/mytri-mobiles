import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, type Product } from '../services/productService';
import { useCart } from '../contexts/CartContext';
import { ScrollReveal } from '../components/ui/ScrollReveal';
import { Skeleton } from '../components/ui/Skeleton';
import { formatCurrency, getDiscountedPrice } from '../lib/utils';
import { ShoppingBag, Filter, Search } from 'lucide-react';

export function Products() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [search, setSearch] = useState('');
  const { addItem } = useCart();

  useEffect(() => {
    getProducts({ featured: true, limit: 12 }).then((res) => setProducts(res.products)).catch(() => setProducts([]));
  }, []);

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
      <div className="section">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">Shop Smartphones</span>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Premium phones & accessories for every budget.</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">Browse our curated collection, reserve online, and get fast delivery with expert support.</p>
        </ScrollReveal>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} className="input !pl-10" placeholder="Search products" />
          </div>
          <button className="btn-ghost inline-flex items-center gap-2"><Filter className="h-4 w-4" /> Filter</button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products === null ? Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="h-80" />) : products.length === 0 ? (
            <div className="glass-card p-10 text-center">No products are available right now.</div>
          ) : products.map((product) => (
            <ScrollReveal key={product._id} className="glass-card flex h-full flex-col p-5">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl bg-slate-100 p-4 dark:bg-slate-900">
                {product.images?.[0] ? (
                  <img src={product.images[0]} alt={product.name} className="h-full w-full object-contain" />
                ) : (
                  <ShoppingBag className="h-16 w-16 text-brand-500" />
                )}
              </div>
              <div className="mt-5 flex flex-1 flex-col space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-500 dark:text-slate-400">{product.category}</p>
                    <h2 className="line-clamp-2 min-h-[3.5rem] font-display text-xl font-semibold leading-7 text-slate-900 dark:text-slate-100">{product.name}</h2>
                  </div>
                  <div className="shrink-0 text-right">
                    {product.discountPercentage > 0 ? (
                      <>
                        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">-{product.discountPercentage}%</p>
                        <p className="font-display text-lg font-bold text-brand-600 dark:text-brand-400">{formatCurrency(getDiscountedPrice(product.price, product.discountPercentage))}</p>
                        <p className="text-xs text-slate-400 line-through">{formatCurrency(product.price)}</p>
                      </>
                    ) : (
                      <p className="font-display text-lg font-bold text-brand-600 dark:text-brand-400">{formatCurrency(product.price)}</p>
                    )}
                  </div>
                </div>
                <p className="min-h-[3.75rem] text-sm text-slate-500 line-clamp-3 dark:text-slate-400">{product.description}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Stock: {product.stock}</p>
                <div className="mt-auto grid gap-3 sm:grid-cols-2">
                  <Link to={`/products/${product._id}`} className="btn-primary w-full justify-center">View details</Link>
                  <button type="button" onClick={() => addItem(product, 1)} className="btn-ghost w-full">Add to cart</button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
