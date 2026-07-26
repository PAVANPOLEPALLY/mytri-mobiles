import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Admin from '../models/Admin.js';
import Repair from '../models/Repair.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { connectDB } from '../config/db.js';
import { generateRepairId } from './repairId.js';
import { generateOrderId } from './orderId.js';

dotenv.config();

await connectDB();

const seed = async () => {
  try {
    const email = 'admin@fixitmobile.com';
    const existing = await Admin.findOne({ email });
    if (!existing) {
      await Admin.create({ name: 'Super Admin', email, password: 'admin123', role: 'superadmin' });
      console.log('[seed] Admin created: admin@fixitmobile.com / admin123');
    } else {
      console.log('[seed] Admin already exists.');
    }

    if ((await Repair.countDocuments()) === 0) {
      const samples = [
        { brand: 'Apple', model: 'iPhone 14 Pro', status: 'Repairing', name: 'Aisha Khan', phone: '+15550102001' },
        { brand: 'Samsung', model: 'Galaxy S23 Ultra', status: 'Picked Up', name: 'Marcus Lee', phone: '+15550102002' },
        { brand: 'Google', model: 'Pixel 8', status: 'Delivered', name: 'Priya Sharma', phone: '+15550102003' },
        { brand: 'OnePlus', model: 'OnePlus 11', status: 'Pending', name: 'Daniel Rivera', phone: '+15550102004' },
      ];
      for (const s of samples) {
        const id = await generateRepairId();
        await Repair.create({
          repairId: id,
          customer: { name: s.name, phone: s.phone, address: '123 Demo Street, San Jose, CA' },
          device: { brand: s.brand, model: s.model },
          problem: 'Screen cracked and touch unresponsive after drop.',
          pickupDate: new Date(),
          pickupTime: '09:00 - 11:00',
          status: s.status,
          history: [{ status: 'Pending', note: 'Repair request submitted.' }, ...(s.status !== 'Pending' ? [{ status: s.status, note: 'Updated.' }] : [])],
        });
      }
      console.log('[seed] Sample repairs created.');
    } else {
      console.log('[seed] Repairs already exist.');
    }

    if ((await Product.countDocuments()) === 0) {
      const products = [
        {
          name: 'iPhone 15 Pro Max',
          sku: 'IPH15PM',
          category: 'Smartphones',
          description: 'Flagship Apple phone with advanced camera and fast performance.',
          price: 1299,
          stock: 12,
          featured: true,
          tags: ['iPhone', 'Apple', 'Premium'],
          images: [],
          specs: { 'Storage': '256GB', 'Color': 'Titanium Black', 'Display': '6.7-inch', 'Battery': '4323 mAh' },
        },
        {
          name: 'Galaxy S24 Ultra',
          sku: 'SMS24U',
          category: 'Smartphones',
          description: 'Samsung flagship with pro-grade camera and S Pen support.',
          price: 1249,
          stock: 8,
          featured: true,
          tags: ['Samsung', 'Android', 'Premium'],
          images: [],
          specs: { 'Storage': '512GB', 'Color': 'Phantom Black', 'Display': '6.8-inch', 'Battery': '5000 mAh' },
        },
        {
          name: 'Wireless Charger Pad',
          sku: 'WC-FAST10',
          category: 'Accessories',
          description: 'Fast 15W wireless charger compatible with all Qi-enabled smartphones.',
          price: 39,
          stock: 38,
          featured: false,
          tags: ['Charger', 'Wireless', 'Accessory'],
          images: [],
          specs: { 'Power': '15W', 'Compatibility': 'Qi-enabled devices', 'Color': 'White' },
        },
      ];
      await Product.create(products);
      console.log('[seed] Sample products created.');
    } else {
      console.log('[seed] Products already exist.');
    }

    if ((await Order.countDocuments()) === 0) {
      const firstProduct = await Product.findOne({ sku: 'IPH15PM' });
      if (firstProduct) {
        const orderId = await generateOrderId();
        await Order.create({
          orderId,
          customer: { name: 'Aisha Khan', phone: '+15550102001', email: 'aisha@example.com' },
          shippingAddress: '123 Demo Street, San Jose, CA',
          paymentMethod: 'Online Payment',
          status: 'Confirmed',
          items: [
            {
              product: firstProduct._id,
              sku: firstProduct.sku,
              name: firstProduct.name,
              price: firstProduct.price,
              quantity: 1,
              subtotal: firstProduct.price,
            },
          ],
          totalAmount: firstProduct.price,
        });
        console.log('[seed] Sample order created.');
      }
    } else {
      console.log('[seed] Orders already exist.');
    }

    process.exit(0);
  } catch (err) {
    console.error('[seed] Error:', err.message);
    process.exit(1);
  }
};

seed();
