import Repair from '../models/Repair.js';
import Notification from '../models/Notification.js';
import { REPAIR_STATUSES } from '../models/Repair.js';

export async function getDashboardStats(req, res, next) {
  try {
    const counts = { Total: 0 };
    REPAIR_STATUSES.forEach((s) => (counts[s] = 0));

    const statusAgg = await Repair.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    statusAgg.forEach((row) => { counts[row._id] = row.count; });
    counts.Total = Object.values(counts).reduce((a, b) => a + b, 0) - (counts.Total || 0);

    const monthlyAgg = await Repair.aggregate([
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const monthly = monthlyAgg.map((m) => ({ month: monthNames[m._id - 1], count: m.count }));

    const recentRepairs = await Repair.find().sort({ createdAt: -1 }).limit(6);
    const notifications = await Notification.find().sort({ createdAt: -1 }).limit(8);

    return res.json({
      success: true,
      counts,
      monthly,
      recentRepairs,
      notifications,
    });
  } catch (err) {
    next(err);
  }
}
