export const REPAIR_STATUSES = [
  'Pending',
  'Accepted',
  'Pickup Scheduled',
  'Picked Up',
  'Repairing',
  'Waiting For Parts',
  'Ready For Delivery',
  'Delivered',
  'Cancelled',
] as const;

export type RepairStatus = (typeof REPAIR_STATUSES)[number];

export const STATUS_META: Record<string, { bg: string; text: string; dot: string }> = {
  Pending: { bg: 'bg-amber-500/10', text: 'text-amber-600 dark:text-amber-400', dot: 'bg-amber-500' },
  Accepted: { bg: 'bg-blue-500/10', text: 'text-blue-600 dark:text-blue-400', dot: 'bg-blue-500' },
  'Pickup Scheduled': { bg: 'bg-cyan-500/10', text: 'text-cyan-600 dark:text-cyan-400', dot: 'bg-cyan-500' },
  'Picked Up': { bg: 'bg-indigo-500/10', text: 'text-indigo-600 dark:text-indigo-400', dot: 'bg-indigo-500' },
  Repairing: { bg: 'bg-violet-500/10', text: 'text-violet-600 dark:text-violet-400', dot: 'bg-violet-500' },
  'Waiting For Parts': { bg: 'bg-orange-500/10', text: 'text-orange-600 dark:text-orange-400', dot: 'bg-orange-500' },
  'Ready For Delivery': { bg: 'bg-teal-500/10', text: 'text-teal-600 dark:text-teal-400', dot: 'bg-teal-500' },
  Delivered: { bg: 'bg-green-500/10', text: 'text-green-600 dark:text-green-400', dot: 'bg-green-500' },
  Cancelled: { bg: 'bg-red-500/10', text: 'text-red-600 dark:text-red-400', dot: 'bg-red-500' },
};

export const BRANDS = [
  'Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Oppo', 'Vivo', 'Realme',
  'Motorola', 'Nokia', 'Sony', 'Huawei', 'Honor', 'Nothing', 'Asus', 'Other',
];

export const PICKUP_TIMES = [
  '09:00 - 11:00', '11:00 - 13:00', '13:00 - 15:00', '15:00 - 17:00', '17:00 - 19:00',
];

export const CONTACT = {
  phone: '+91 9490707567',
  whatsapp: '919490707567',
  email: 'mytrimobiles.cpl@gmail.com',
  address: 'Mytri Mobiles',
  mapQuery: '17.2541196,78.8947676',
  mapUrl: 'https://maps.app.goo.gl/YVSaEhMCtodVgbxU9',
};
