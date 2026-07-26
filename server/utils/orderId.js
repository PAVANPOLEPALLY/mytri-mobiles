import Order from '../models/Order.js';

export async function generateOrderId() {
  const year = new Date().getFullYear();
  const prefix = `ORD-${year}-`;
  const count = await Order.countDocuments({ orderId: { $regex: `^${prefix}` } });
  const seq = count + 1;
  return `${prefix}${String(seq).padStart(6, '0')}`;
}
