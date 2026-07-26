export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePhone(phone) {
  const normalizedPhone = normalizePhone(phone);
  // WhatsApp Cloud API requires an international E.164-style customer number.
  return /^\+[1-9]\d{7,14}$/.test(normalizedPhone);
}

export function normalizePhone(phone) {
  const value = String(phone || '').trim();
  if (!value) return '';

  const digits = value.replace(/\D/g, '');
  return value.startsWith('+') ? `+${digits}` : '';
}

export function validateImei(imei) {
  return imei ? /^[0-9]{15}$/.test(imei) : true;
}
