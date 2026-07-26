import Contact from '../models/Contact.js';
import Notification from '../models/Notification.js';

export async function submitContact(req, res, next) {
  try {
    const { name, phone, email, message } = req.body;
    if (!name || !phone || !message) {
      return res.status(400).json({ success: false, message: 'Name, phone, and message are required.' });
    }

    const contact = await Contact.create({ name, phone, email: email || undefined, message });
    await Notification.create({ type: 'contact_message', message: `New inquiry from ${name}` });
    res.status(201).json({ success: true, message: 'Message sent successfully.' });
  } catch (err) {
    next(err);
  }
}
