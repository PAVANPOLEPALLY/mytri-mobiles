import express from 'express';
import {
  adminSignup, adminLogin, getMe,
  getAllRepairs, getRepairById, updateRepairStatus, updateRepairDetails, deleteRepair,
} from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/signup', authLimiter, adminSignup);
router.post('/login', authLimiter, adminLogin);
router.get('/me', protect, getMe);

router.get('/repairs', protect, getAllRepairs);
router.get('/repairs/:repairId', protect, getRepairById);
router.put('/repairs/:repairId/status', protect, updateRepairStatus);
router.put('/repairs/:repairId/details', protect, updateRepairDetails);
router.delete('/repairs/:repairId', protect, deleteRepair);

export default router;
