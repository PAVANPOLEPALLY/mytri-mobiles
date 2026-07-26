import api from './api.js';

export type OrderItemForm = { productId: string; quantity: number };

export type Order = {
  _id: string;
  orderId: string;
  customer: { name: string; phone: string; email?: string };
  shippingAddress: string;
  paymentMethod: 'Online Payment';
  status: string;
  items: { product: { _id: string; name: string; sku: string } | null; sku: string; name: string; price: number; quantity: number; subtotal: number }[];
  totalAmount: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
};

export async function placeOrder(data: {
  fullName: string;
  phone: string;
  email?: string;
  shippingAddress: string;
  paymentMethod: 'Online Payment';
  items: OrderItemForm[];
  notes?: string;
}) {
  const res = await api.post('/orders', data);
  return res.data as { success: boolean; message: string; orderId: string; order: Order };
}

export async function getOrders(params?: { status?: string; search?: string; page?: number; limit?: number }) {
  const res = await api.get('/orders', { params });
  return res.data as { success: boolean; orders: Order[]; page: number; totalPages: number; total: number };
}

export async function getCustomerOrders(params: { phone?: string; email?: string; orderId?: string; page?: number; limit?: number }) {
  const res = await api.get('/orders/history', { params });
  return res.data as { success: boolean; orders: Order[]; page: number; totalPages: number; total: number };
}

export async function getOrderById(orderId: string) {
  const res = await api.get(`/orders/${orderId}`);
  return res.data as { success: boolean; order: Order };
}

export async function updateOrderStatus(orderId: string, status: string, notes?: string) {
  const res = await api.put(`/orders/${orderId}/status`, { status, notes });
  return res.data as { success: boolean; message: string; order: Order };
}
