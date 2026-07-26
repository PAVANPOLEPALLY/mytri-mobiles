import api from './api.js';

export type RepairFormData = {
  fullName: string;
  phone: string;
  email?: string;
  address: string;
  brand: string;
  model: string;
  imei?: string;
  problem: string;
  pickupDate: string;
  pickupTime: string;
  images?: string[];
};

export type Repair = {
  _id: string;
  repairId: string;
  customer: { name: string; phone: string; email?: string; address: string };
  device: { brand: string; model: string; imei?: string };
  problem: string;
  pickupDate: string;
  pickupTime: string;
  status: string;
  images?: string[];
  technicianNotes?: string;
  estimatedCost?: number | null;
  finalCost?: number | null;
  deliveryDate?: string | null;
  history: { _id: string; status: string; note?: string; changedAt: string }[];
  createdAt: string;
  updatedAt: string;
};

export async function bookRepair(data: RepairFormData) {
  const res = await api.post('/repairs', data);
  return res.data as { success: boolean; message: string; repairId: string; repair: Repair };
}

export async function trackRepair(query: { repairId?: string; phone?: string }) {
  const res = await api.get('/repairs/track', { params: query });
  return res.data as { success: boolean; repair: Repair };
}
