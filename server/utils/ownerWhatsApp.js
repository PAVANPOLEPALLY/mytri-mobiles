const normalizePhone = (value) => {
  const digits = String(value || '').replace(/\D/g, '');
  return digits;
};

const isConfigured = () => {
  const ownerNumber = normalizePhone(process.env.OWNER_WHATSAPP_NUMBER);
  const phoneId = process.env.WHATSAPP_PHONE_ID?.trim();
  const token = process.env.WHATSAPP_API_TOKEN?.trim();

  return Boolean(ownerNumber && phoneId && token);
};

export async function sendOwnerWhatsAppAlert(message) {
  const ownerNumber = normalizePhone(process.env.OWNER_WHATSAPP_NUMBER);
  const phoneId = process.env.WHATSAPP_PHONE_ID?.trim();
  const token = process.env.WHATSAPP_API_TOKEN?.trim();
  const apiVersion = process.env.WHATSAPP_API_VERSION?.trim() || 'v20.0';

  if (!ownerNumber || !phoneId || !token) {
    return { success: false, reason: 'not_configured' };
  }

  try {
    const response = await fetch(`https://graph.facebook.com/${apiVersion}/${phoneId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: ownerNumber,
        type: 'text',
        text: {
          body: message,
        },
      }),
    });

    if (!response.ok) {
      const payload = await response.text();
      console.warn('[whatsapp] Failed to send owner alert:', payload);
      return { success: false, reason: 'request_failed' };
    }

    return { success: true };
  } catch (error) {
    console.warn('[whatsapp] Error sending owner alert:', error.message);
    return { success: false, reason: 'network_error' };
  }
}

export function hasOwnerWhatsAppConfig() {
  return isConfigured();
}
