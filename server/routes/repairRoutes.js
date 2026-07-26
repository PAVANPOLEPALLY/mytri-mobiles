import express from 'express';
import { bookRepair, trackRepair } from '../controllers/repairController.js';
import { bookingLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

router.post('/', bookingLimiter, bookRepair);
router.get('/track', trackRepair);

export default router;
