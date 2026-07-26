import { useCallback, useEffect, useState } from 'react';
import { getProducts, type Product, createProduct, updateProduct, deleteProduct } from '../../services/productService';
import { useToast } from '../../contexts/ToastContext';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { EmptyState } from '../../components/ui/EmptyState';
import { Plus, Trash2, ShoppingBag, Pencil, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { formatCurrency } from '../../lib/utils';

type ProductForm = {
  name: string;
  sku: string;
  category: string;
  price: number;
  discountPercentage: number;
  stock: number;
  description?: string;
  featured?: boolean;
  tags?: string;
  specs?: string;
};

export function AdminProducts() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const { notify } = useToast();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ProductForm>();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getProducts({ limit: 50 });
      setProducts(res.products);
    } catch (err: any) {
      notify('error', err.message);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => { load(); }, [load]);

  const fileToDataUrl = (file: File) => new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) {
      setSelectedImages([]);
      return;
    }

    try {
      const dataUrls = await Promise.all(files.map((file) => fileToDataUrl(file)));
      setSelectedImages(dataUrls);
    } catch {
      notify('error', 'One or more images could not be loaded.');
    }
  };

  const closeForm = () => {
    setEditingProductId(null);
    setSelectedImages([]);
    reset();
    setShowForm(false);
  };

  const openAddForm = () => {
    setEditingProductId(null);
    setSelectedImages([]);
    reset({
      name: '',
      sku: '',
      category: '',
      price: 0,
      discountPercentage: 0,
      stock: 0,
      description: '',
      featured: false,
      tags: '',
      specs: '{\n  "Color": "Black"\n}',
    });
    setShowForm(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProductId(product._id);
    setSelectedImages(product.images || []);
    reset({
      name: product.name,
      sku: product.sku,
      category: product.category,
      price: product.price,
      discountPercentage: product.discountPercentage || 0,
      stock: product.stock,
      description: product.description,
      featured: Boolean(product.featured),
      tags: product.tags?.join(', ') || '',
      specs: JSON.stringify(product.specs || {}, null, 2),
    });
    setShowForm(true);
  };

  const onSubmit = async (values: ProductForm) => {
    try {
      const tags = values.tags?.split(',').map((tag) => tag.trim()).filter(Boolean) || [];
      const images = selectedImages.length > 0 ? selectedImages : [];

      let specs: Record<string, string> = {};
      if (values.specs?.trim()) {
        try {
          specs = JSON.parse(values.specs);
        } catch {
          notify('error', 'Specs must be valid JSON.');
          return;
        }
      }

      const payload = {
        ...values,
        featured: Boolean(values.featured),
        tags,
        images,
        specs,
      };

      if (editingProductId) {
        await updateProduct(editingProductId, payload);
        notify('success', 'Product updated');
      } else {
        await createProduct(payload);
        notify('success', 'Product created');
      }
      reset();
      setEditingProductId(null);
      setShowForm(false);
      load();
    } catch (err: any) {
      notify('error', err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      notify('info', 'Product deleted');
      load();
    } catch (err: any) {
      notify('error', err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Product Catalog</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage inventory, add new products, and keep stock levels up to date.</p>
        </div>
        <button onClick={() => showForm ? closeForm() : openAddForm()} className="btn-primary inline-flex items-center gap-2 text-sm"><Plus className="h-4 w-4" /> {showForm ? 'Close form' : 'Add product'}</button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">{editingProductId ? 'Edit product' : 'Add product'}</h2>
              <button type="button" onClick={closeForm} className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label">Name</label>
                <input className="input" {...register('name', { required: 'Name is required' })} />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
              </div>
              <div>
                <label className="label">SKU</label>
                <input className="input" {...register('sku', { required: 'SKU is required' })} />
                {errors.sku && <p className="mt-1 text-xs text-red-500">{errors.sku.message}</p>}
              </div>
              <div>
                <label className="label">Category</label>
                <input className="input" {...register('category', { required: 'Category is required' })} />
                {errors.category && <p className="mt-1 text-xs text-red-500">{errors.category.message}</p>}
              </div>
              <div>
                <label className="label">Price</label>
                <input type="number" step="0.01" className="input" {...register('price', { required: 'Price is required', min: 0 })} />
                {errors.price && <p className="mt-1 text-xs text-red-500">{errors.price.message}</p>}
              </div>
              <div>
                <label className="label">Discount %</label>
                <input type="number" min={0} max={100} step={1} defaultValue={0} className="input" {...register('discountPercentage', { min: 0, max: 100 })} />
                {errors.discountPercentage && <p className="mt-1 text-xs text-red-500">Discount must be between 0 and 100.</p>}
              </div>
              <div>
                <label className="label">Stock</label>
                <input type="number" className="input" {...register('stock', { required: 'Stock is required', min: 0 })} />
                {errors.stock && <p className="mt-1 text-xs text-red-500">{errors.stock.message}</p>}
              </div>
              <div>
                <label className="label">Featured</label>
                <label className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-950">
                  <input type="checkbox" className="h-4 w-4" {...register('featured')} />
                  <span>Show this product on the featured shop section</span>
                </label>
              </div>
              <div>
                <label className="label">Tags</label>
                <input className="input" placeholder="camera, wireless, fast-charge" {...register('tags')} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Product Images</label>
                <input type="file" multiple accept="image/*" className="input" onChange={handleImageUpload} />
                {selectedImages.length > 0 && (
                  <div className="mt-3 grid gap-3 sm:grid-cols-4">
                    {selectedImages.map((src, index) => (
                      <div key={`${src}-${index}`} className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
                        <img src={src} alt={`Product preview ${index + 1}`} className="h-24 w-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="sm:col-span-2">
                <label className="label">Description</label>
                <textarea rows={4} className="input resize-none" {...register('description')} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Specs (JSON)</label>
                <textarea rows={5} className="input resize-none font-mono text-xs" placeholder='{"Storage": "128GB", "Battery": "4500mAh"}' {...register('specs')} />
              </div>
              <button type="submit" disabled={isSubmitting} className="btn-primary sm:col-span-2">{isSubmitting ? 'Saving…' : editingProductId ? 'Update product' : 'Create product'}</button>
            </form>
          </div>
        </div>
      )}

      <div className="glass-card overflow-hidden">
        {loading ? <TableSkeleton rows={6} /> : products?.length === 0 ? <EmptyState icon={ShoppingBag} title="No products" description="Add your first product to publish it to the shop." className="m-4" /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800">
                <tr>
                  <th className="px-4 py-3">Image</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">SKU</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Discount</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {products?.map((product) => (
                  <tr key={product._id} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3">
                      {product.images?.[0] ? (
                        <img src={product.images[0]} alt={product.name} className="h-12 w-12 rounded-xl object-cover" />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">IMG</div>
                      )}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-700 dark:text-slate-200">{product.name}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{product.sku}</td>
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{product.category}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{formatCurrency(product.price)}</td>
                    <td className="px-4 py-3 text-emerald-600 dark:text-emerald-400">{product.discountPercentage || 0}%</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">{product.stock}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-2">
                        <button onClick={() => openEditForm(product)} className="inline-flex items-center gap-2 rounded-xl bg-slate-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"><Pencil className="h-3.5 w-3.5" /> Edit</button>
                        <button onClick={() => handleDelete(product._id)} className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-red-700"><Trash2 className="h-3.5 w-3.5" /> Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
