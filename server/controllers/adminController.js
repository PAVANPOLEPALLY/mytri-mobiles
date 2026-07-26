import Admin from '../models/Admin.js';
import Repair from '../models/Repair.js';
import Notification from '../models/Notification.js';
import { generateToken } from '../utils/generateToken.js';
import { validateEmail } from '../utils/validators.js';

export async function adminSignup(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
    }
    if (!validateEmail(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    const existing = await Admin.findOne({ email });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Admin with this email already exists.' });
    }

    const admin = await Admin.create({ name, email, password });
    const token = generateToken({ id: admin._id, role: admin.role });

    return res.status(201).json({
      success: true,
      message: 'Admin account created.',
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function adminLogin(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const admin = await Admin.findOne({ email }).select('+password');
    if (!admin) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    const token = generateToken({ id: admin._id, role: admin.role });

    return res.json({
      success: true,
      message: 'Login successful.',
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res) {
  return res.json({ success: true, admin: { id: req.admin._id, name: req.admin.name, email: req.admin.email, role: req.admin.role } });
}

export async function getAllRepairs(req, res, next) {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.status && req.query.status !== 'All') filter.status = req.query.status;
    if (req.query.search) {
      const q = req.query.search;
      filter.$or = [
        { repairId: { $regex: q, $options: 'i' } },
        { 'customer.name': { $regex: q, $options: 'i' } },
        { 'customer.phone': { $regex: q, $options: 'i' } },
        { 'device.brand': { $regex: q, $options: 'i' } },
        { 'device.model': { $regex: q, $options: 'i' } },
      ];
    }

    const sortField = req.query.sort || 'createdAt';
    const sortOrder = req.query.order === 'asc' ? 1 : -1;
    const sort = { [sortField]: sortOrder };

    const [repairs, total] = await Promise.all([
      Repair.find(filter).sort(sort).skip(skip).limit(limit),
      Repair.countDocuments(filter),
    ]);

    return res.json({
      success: true,
      repairs,
      page,
      totalPages: Math.ceil(total / limit),
      total,
    });
  } catch (err) {
    next(err);
  }
}

export async function getRepairById(req, res, next) {
  try {
    const repair = await Repair.findOne({ repairId: req.params.repairId });
    if (!repair) {
      return res.status(404).json({ success: false, message: 'Repair not found.' });
    }
    return res.json({ success: true, repair });
  } catch (err) {
    next(err);
  }
}

export async function updateRepairStatus(req, res, next) {
  try {
    const { status, note } = req.body;
    const repair = await Repair.findOne({ repairId: req.params.repairId });
    if (!repair) {
      return res.status(404).json({ success: false, message: 'Repair not found.' });
    }

    repair.status = status;
    repair.history.push({ status, note: note || `Status updated to ${status} by admin.` });
    await repair.save();

    await Notification.create({
      type: 'status_update',
      message: `${repair.repairId} → ${status}`,
    });

    return res.json({ success: true, message: 'Status updated.', repair });
  } catch (err) {
    next(err);
  }
}

export async function updateRepairDetails(req, res, next) {
  try {
    const { technicianNotes, estimatedCost, finalCost, deliveryDate } = req.body;
    const repair = await Repair.findOne({ repairId: req.params.repairId });
    if (!repair) {
      return res.status(404).json({ success: false, message: 'Repair not found.' });
    }

    if (technicianNotes !== undefined) repair.technicianNotes = technicianNotes;
    if (estimatedCost !== undefined) repair.estimatedCost = estimatedCost;
    if (finalCost !== undefined) repair.finalCost = finalCost;
    if (deliveryDate !== undefined) repair.deliveryDate = deliveryDate;
    await repair.save();

    return res.json({ success: true, message: 'Repair details updated.', repair });
  } catch (err) {
    next(err);
  }
}

export async function deleteRepair(req, res, next) {
  try {
    const repair = await Repair.findOneAndDelete({ repairId: req.params.repairId });
    if (!repair) {
      return res.status(404).json({ success: false, message: 'Repair not found.' });
    }
    return res.json({ success: true, message: 'Repair deleted.' });
  } catch (err) {
    next(err);
  }
}
