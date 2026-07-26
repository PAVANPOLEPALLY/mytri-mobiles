import Repair from '../models/Repair.js';
import Notification from '../models/Notification.js';
import { generateRepairId } from '../utils/repairId.js';
import { normalizePhone, validateEmail, validatePhone, validateImei } from '../utils/validators.js';
import { sendOwnerWhatsAppAlert } from '../utils/ownerWhatsApp.js';
import { sendRepairConfirmation } from '../services/whatsappService.js';
import { sendRepairConfirmationEmail } from '../services/emailService.js';

export async function bookRepair(req, res, next) {
  try {
    const {
      fullName, phone, email, address, brand, model, imei,
      problem, pickupDate, pickupTime, images,
    } = req.body;

    if (!fullName || !phone || !address || !brand || !model || !problem || !pickupDate || !pickupTime) {
      return res.status(400).json({ success: false, message: 'Missing required fields.' });
    }
    const normalizedPhone = normalizePhone(phone);
    if (!validatePhone(normalizedPhone)) {
      return res.status(400).json({ success: false, message: 'Enter a valid international phone number, for example +919876543210.' });
    }
    if (email && !validateEmail(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address.' });
    }
    if (!validateImei(imei)) {
      return res.status(400).json({ success: false, message: 'IMEI must be 15 digits.' });
    }

    const repairId = await generateRepairId();

    const repair = await Repair.create({
      repairId,
      customer: { name: fullName, phone: normalizedPhone, email: email || undefined, address },
      device: { brand, model, imei: imei || undefined },
      problem,
      pickupDate,
      pickupTime,
      status: 'Pending',
      images: Array.isArray(images) ? images.filter((img) => typeof img === 'string') : [],
      history: [{ status: 'Pending', note: 'Repair request submitted by customer.' }],
    });

    const notificationMessage = `New repair booked: ${repairId} (${brand} ${model}) for ${fullName} (${normalizedPhone})`;
    await Notification.create({
      type: 'new_repair',
      message: notificationMessage,
    });
    await sendOwnerWhatsAppAlert(notificationMessage);

    // Delivery failure is intentionally non-blocking: the repair has already been saved.
    const whatsappResult = await sendRepairConfirmation(normalizedPhone, repair);
    // Email delivery is also non-blocking: the repair remains saved if SMTP fails.
    const emailResult = await sendRepairConfirmationEmail(repair);
    const warning = whatsappResult.success ? undefined : 'Repair saved, but the WhatsApp confirmation could not be sent.';

    return res.status(201).json({
      success: true,
      message: warning || 'Repair booked successfully.',
      repairId,
      repair,
      whatsappSent: whatsappResult.success,
      emailSent: emailResult.success,
      ...(warning && { warning }),
    });
  } catch (err) {
    next(err);
  }
}

export async function trackRepair(req, res, next) {
  try {
    const { repairId, phone } = req.query;
    if (!repairId && !phone) {
      return res.status(400).json({ success: false, message: 'Provide a Repair ID or phone number.' });
    }

    const query = repairId ? { repairId } : { 'customer.phone': normalizePhone(phone) };
    const repair = await Repair.findOne(query).sort({ createdAt: -1 });

    if (!repair) {
      return res.status(404).json({ success: false, message: 'No repair found.' });
    }

    return res.json({ success: true, repair });
  } catch (err) {
    next(err);
  }
}
