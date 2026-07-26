import api from './api.js';

export async function submitContact(data: { name: string; phone: string; email?: string; message: string }) {
  const res = await api.post('/contact', data);
  return res.data as { success: boolean; message: string };
}
