import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Notification from '../models/Notification.js';
import { generateOrderId } from '../utils/orderId.js';
import { sendOwnerWhatsAppAlert } from '../utils/ownerWhatsApp.js';
import { sendOrderConfirmationEmail } from '../services/emailService.js';

export async function placeOrder(req, res, next) {
  try {
    const { fullName, phone, email, shippingAddress, items, notes } = req.body;
    if (!fullName || !phone || !shippingAddress || !items?.length) {
      return res.status(400).json({ success: false, message: 'Missing required order fields.' });
    }

    const productIds = items.map((item) => item.productId);
    const products = await Product.find({ _id: { $in: productIds } });
    const productMap = new Map(products.map((product) => [product._id.toString(), product]));

    const orderItems = items.map((item) => {
      const product = productMap.get(item.productId);
      if (!product) throw new Error(`Product not found: ${item.productId}`);
      if (product.stock < item.quantity) {
        throw new Error(`Insufficient stock for ${product.name}.`);
      }
      return {
        product: product._id,
        sku: product.sku,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        subtotal: product.price * item.quantity,
      };
    });

    const totalAmount = orderItems.reduce((sum, item) => sum + item.subtotal, 0);
    const orderId = await generateOrderId();

    const order = await Order.create({
      orderId,
      customer: { name: fullName, phone, email: email || undefined },
      shippingAddress,
      paymentMethod: 'Online Payment',
      items: orderItems,
      totalAmount,
      notes,
    });

    await Promise.all(orderItems.map((item) => Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } }))); 
    const notificationMessage = `New order placed: ${orderId} for ${fullName} (${phone})`;
    await Notification.create({ type: 'new_order', message: notificationMessage });
    await sendOwnerWhatsAppAlert(notificationMessage);
    // SMTP failures are handled and logged by the email service after the order is saved.
    const emailResult = await sendOrderConfirmationEmail(order);

    res.status(201).json({ success: true, message: 'Order placed successfully.', orderId, order, emailSent: emailResult.success });
  } catch (err) {
    next(err);
  }
}

export async function getOrders(req, res, next) {
  try {
    const { status, search, page = 1, limit = 12 } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (search) {
      const term = new RegExp(search, 'i');
      filter.$or = [{ orderId: term }, { 'customer.name': term }, { 'customer.phone': term }, { 'customer.email': term }, { 'shippingAddress': term }];
    }
    const skip = (Number(page) - 1) * Number(limit);
    const [orders, total] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Order.countDocuments(filter),
    ]);
    res.json({ success: true, orders, page: Number(page), totalPages: Math.ceil(total / Number(limit)), total });
  } catch (err) {
    next(err);
  }
}

export async function getOrderById(req, res, next) {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId }).populate('items.product');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
    res.json({ success: true, order });
  } catch (err) {
    next(err);
  }
}

export async function getCustomerOrders(req, res, next) {
  try {
    const { phone, email, orderId, page = 1, limit = 20 } = req.query;
    const filter = {};

    const escapeRegExp = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (orderId) filter.orderId = String(orderId).trim();
    if (phone) filter['customer.phone'] = new RegExp(escapeRegExp(String(phone).trim()), 'i');
    if (email) filter['customer.email'] = new RegExp(escapeRegExp(String(email).trim()), 'i');

    if (!Object.keys(filter).length) {
      return res.status(400).json({ success: false, message: 'Search by orderId, phone, or email.' });
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [orders, total] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Order.countDocuments(filter),
    ]);

    res.json({ success: true, orders, page: Number(page), totalPages: Math.ceil(total / Number(limit)), total });
  } catch (err) {
    next(err);
  }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const { status, notes } = req.body;
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
    if (!status) return res.status(400).json({ success: false, message: 'Status is required.' });
    order.status = status;
    if (notes) order.notes = notes;
    await order.save();
    await Notification.create({ type: 'order_update', message: `${order.orderId} status updated to ${status}` });
    res.json({ success: true, message: 'Order status updated.', order });
  } catch (err) {
    next(err);
  }
}
