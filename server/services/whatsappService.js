import { normalizePhone, validatePhone } from '../utils/validators.js';

function getWhatsAppConfig() {
  return {
    accessToken: process.env.WHATSAPP_ACCESS_TOKEN?.trim(),
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID?.trim(),
    apiVersion: process.env.WHATSAPP_API_VERSION?.trim() || 'v21.0',
  };
}

function formatCreatedAt(createdAt) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(createdAt));
}

function buildConfirmationMessage({ customer, device, problem, repairId, createdAt }) {
  return `Hello ${customer.name},\n\n✅ Your repair request has been registered successfully.\n\n🆔 Repair ID:\n${repairId}\n\n📱 Device:\n${device.brand} ${device.model}\n\n🔧 Problem:\n${problem}\n\n📅 Date:\n${formatCreatedAt(createdAt)}\n\nPlease keep this Repair ID safe.\nYou can use it to track your repair status on our website.\n\nThank you for choosing Mythri Mobiles.`;
}

/**
 * Sends the customer repair-confirmation message through Meta WhatsApp Cloud API.
 * A failed delivery is returned to the caller rather than thrown, so it cannot undo a saved repair.
 */
export async function sendRepairConfirmation(phoneNumber, repairData) {
  const { accessToken, phoneNumberId, apiVersion } = getWhatsAppConfig();

  if (!accessToken || !phoneNumberId) {
    const error = 'WhatsApp Cloud API is not configured.';
    console.warn(`[whatsapp] ${error}`);
    return { success: false, error };
  }

  if (!validatePhone(phoneNumber)) {
    const error = 'A valid E.164 phone number is required for WhatsApp delivery.';
    console.warn(`[whatsapp] ${error}`);
    return { success: false, error };
  }

  try {
    const response = await fetch(`https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: normalizePhone(phoneNumber).slice(1),
        type: 'text',
        text: { body: buildConfirmationMessage(repairData) },
      }),
    });

    if (!response.ok) {
      const details = await response.text();
      const error = `WhatsApp API request failed (${response.status}): ${details}`;
      console.error(`[whatsapp] ${error}`);
      return { success: false, error };
    }

    return { success: true };
  } catch (err) {
    console.error('[whatsapp] Error sending repair confirmation:', err.message);
    return { success: false, error: 'Unable to reach WhatsApp Cloud API.' };
  }
}
