import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProduct, getProducts, type Product } from '../services/productService';
import { useCart } from '../contexts/CartContext';
import { formatCurrency, getDiscountedPrice } from '../lib/utils';
import { Skeleton } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { ShoppingBag, Star, ArrowLeft } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

export function ProductDetails() {
  const { productId } = useParams<{ productId: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { notify } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!productId) return;
    const id = productId;
    setLoading(true);

    async function load() {
      try {
        const productRes = await getProduct(id);
        setProduct(productRes.product);
        if (productRes.product.category) {
          const relatedRes = await getProducts({ category: productRes.product.category, limit: 6 });
          setRelated(relatedRes.products.filter((item) => item._id !== id).slice(0, 4));
        } else {
          setRelated([]);
        }
      } catch (err) {
        setProduct(null);
        setRelated([]);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [productId]);

  const addToCart = () => {
    if (!product) return;
    addItem(product, quantity);
    notify('success', `${product.name} added to cart.`);
    navigate('/cart');
  };

  if (loading) return <div className="section"><Skeleton className="h-96" /></div>;
  if (!product) return <div className="section"><EmptyState icon={ShoppingBag} title="Product not found" description="The product you are looking for does not exist." /></div>;

  return (
    <div className="relative isolate overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-50/80 via-white to-white dark:from-brand-950/30 dark:via-slate-950 dark:to-slate-950" />
      <div className="section grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <div className="flex items-center justify-between gap-4">
            <button onClick={() => navigate(-1)} className="btn-ghost inline-flex items-center gap-2 text-sm"><ArrowLeft className="h-4 w-4" /> Back</button>
            <div className="flex items-center gap-1 text-sm text-slate-500"><Star className="h-4 w-4 text-amber-500" /> {product.tags.length ? product.tags.join(' · ') : 'Top rated'}</div>
          </div>

          <div className="glass-card p-6">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_0.6fr]">
              <div>
                <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 p-8 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex h-96 items-center justify-center">
                    {product.images?.[0] ? <img src={product.images[0]} alt={product.name} className="h-full w-full object-contain" /> : <ShoppingBag className="h-24 w-24 text-brand-500" />}
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-4">
                  {product.images?.slice(0, 4).map((src) => (
                    <div key={src} className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                      <img src={src} alt="Product thumbnail" className="h-24 w-full object-contain" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600 dark:text-brand-400">{product.category}</p>
                  <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white">{product.name}</h1>
                  {product.discountPercentage > 0 ? (
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">-{product.discountPercentage}% off</p>
                      <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{formatCurrency(getDiscountedPrice(product.price, product.discountPercentage))}</p>
                      <p className="text-sm text-slate-400 line-through">{formatCurrency(product.price)}</p>
                    </div>
                  ) : (
                    <p className="text-3xl font-bold text-brand-600 dark:text-brand-400">{formatCurrency(product.price)}</p>
                  )}
                  <p className="text-sm text-slate-500 dark:text-slate-400">SKU: {product.sku}</p>
                </div>

                <div className="grid gap-3 rounded-3xl border border-slate-200 p-5 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">Stock available</p>
                    <p className="font-semibold text-slate-900 dark:text-white">{product.stock}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="btn-ghost w-11">-</button>
                    <span className="text-lg font-semibold">{quantity}</span>
                    <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="btn-ghost w-11">+</button>
                  </div>
                  <button disabled={product.stock === 0} onClick={addToCart} className="btn-primary w-full">Add to Cart</button>
                  <button disabled={product.stock === 0} onClick={() => { addItem(product, quantity); navigate('/checkout'); }} className="btn-ghost w-full">Buy Now</button>
                </div>

                <div className="rounded-3xl border border-slate-200 p-5 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Description</p>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{product.description || 'No description available for this product.'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass-card p-6">
              <h2 className="font-display text-lg font-semibold">Product Specs</h2>
              <div className="mt-4 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
                {Object.entries(product.specs || {}).length === 0 ? <p className="text-sm text-slate-500">Specifications are not available.</p> : Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between rounded-2xl bg-white/80 px-4 py-3 dark:bg-slate-900">
                    <span>{key}</span><span className="font-semibold">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">Related Products</h2>
                <button className="text-sm font-medium text-brand-600">View all</button>
              </div>
              <div className="mt-4 grid gap-3">
                {related.length === 0 ? <p className="text-sm text-slate-500">No similar products found.</p> : related.map((item) => (
                  <div key={item._id} className="flex items-center gap-3 rounded-3xl border border-slate-200 p-4 text-sm dark:border-slate-800">
                    <div className="h-16 w-16 rounded-3xl bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
                      {item.images?.[0] ? <img src={item.images[0]} alt={item.name} className="h-full w-full object-contain" /> : <ShoppingBag className="h-6 w-6 text-brand-500" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-slate-900 dark:text-white">{item.name}</p>
                      <p className="text-slate-500 dark:text-slate-400">{formatCurrency(item.price)}</p>
                    </div>
                    <button onClick={() => navigate(`/products/${item._id}`)} className="btn-ghost text-xs">View</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
