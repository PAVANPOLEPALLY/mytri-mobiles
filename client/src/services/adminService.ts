import api from './api.js';
import type { Repair } from './repairService';

export type { Repair };

export type Admin = { id: string; name: string; email: string; role: string };

export type DashboardStats = {
  counts: Record<string, number>;
  monthly: { month: string; count: number }[];
  recentRepairs: Repair[];
  notifications: { _id: string; type: string; message: string; read: boolean; createdAt: string }[];
};

export async function adminSignup(name: string, email: string, password: string) {
  const res = await api.post('/admin/signup', { name, email, password });
  return res.data as { success: boolean; message: string; token: string; admin: Admin };
}

export async function adminLogin(email: string, password: string) {
  const res = await api.post('/admin/login', { email, password });
  return res.data as { success: boolean; message: string; token: string; admin: Admin };
}

export async function getMe() {
  const res = await api.get('/admin/me');
  return res.data as { success: boolean; admin: Admin };
}

export async function getDashboardStats() {
  const res = await api.get('/dashboard/stats');
  return res.data as { success: boolean } & DashboardStats;
}

export async function getAllRepairs(params: {
  page?: number; limit?: number; search?: string; status?: string; sort?: string; order?: string;
}) {
  const res = await api.get('/admin/repairs', { params });
  return res.data as { success: boolean; repairs: Repair[]; page: number; totalPages: number; total: number };
}

export async function getRepairById(repairId: string) {
  const res = await api.get(`/admin/repairs/${repairId}`);
  return res.data as { success: boolean; repair: Repair };
}

export async function updateRepairStatus(repairId: string, status: string, note?: string) {
  const res = await api.put(`/admin/repairs/${repairId}/status`, { status, note });
  return res.data as { success: boolean; message: string; repair: Repair };
}

export async function updateRepairDetails(repairId: string, data: {
  technicianNotes?: string; estimatedCost?: number | null; finalCost?: number | null; deliveryDate?: string | null;
}) {
  const res = await api.put(`/admin/repairs/${repairId}/details`, data);
  return res.data as { success: boolean; message: string; repair: Repair };
}

export async function deleteRepair(repairId: string) {
  const res = await api.delete(`/admin/repairs/${repairId}`);
  return res.data as { success: boolean; message: string };
}
