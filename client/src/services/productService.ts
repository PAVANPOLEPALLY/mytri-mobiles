import api from './api.js';

export type Product = {
  _id: string;
  name: string;
  sku: string;
  category: string;
  description: string;
  price: number;
  discountPercentage: number;
  stock: number;
  featured: boolean;
  tags: string[];
  images: string[];
  specs: Record<string, string>;
  createdAt: string;
  updatedAt: string;
};

export async function getProducts(params?: { search?: string; category?: string; featured?: boolean; page?: number; limit?: number }) {
  const res = await api.get('/products', { params });
  return res.data as { success: boolean; products: Product[]; page: number; totalPages: number; total: number };
}

export async function getProduct(productId: string) {
  const res = await api.get(`/products/${productId}`);
  return res.data as { success: boolean; product: Product };
}

export async function createProduct(data: Partial<Product>) {
  const res = await api.post('/products', data);
  return res.data as { success: boolean; message: string; product: Product };
}

export async function updateProduct(productId: string, data: Partial<Product>) {
  const res = await api.put(`/products/${productId}`, data);
  return res.data as { success: boolean; message: string; product: Product };
}

export async function deleteProduct(productId: string) {
  const res = await api.delete(`/products/${productId}`);
  return res.data as { success: boolean; message: string };
}
