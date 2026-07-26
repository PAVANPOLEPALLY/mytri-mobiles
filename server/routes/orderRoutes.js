import express from 'express';
import {
  placeOrder,
  getOrders,
  getOrderById,
  getCustomerOrders,
  updateOrderStatus,
} from '../controllers/orderController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', placeOrder);
router.get('/history', getCustomerOrders);
router.get('/', protect, getOrders);
router.get('/:orderId', protect, getOrderById);
router.put('/:orderId/status', protect, updateOrderStatus);

export default router;
