import nodemailer from 'nodemailer';

function getEmailConfig() {
  return {
    user: process.env.EMAIL_USER?.trim(),
    pass: process.env.EMAIL_PASS?.trim(),
    from: process.env.EMAIL_FROM?.trim(),
  };
}

function formatSubmissionDate(createdAt) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date(createdAt));
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function buildRepairConfirmationEmail({ customer, device, problem, repairId, createdAt, status }) {
  const submissionDate = formatSubmissionDate(createdAt);
  const repairIdentifier = repairId || 'Not assigned yet';
  const details = [
    ['Repair ID', repairIdentifier],
    ['Device', `${device.brand} ${device.model}`],
    ['Reported issue', problem],
    ['Submitted on', submissionDate],
    ['Current status', status],
  ];

  const text = `Hello ${customer.name},\n\nYour repair request has been registered successfully.\n\nYour Repair ID: ${repairIdentifier}\n\n${details
    .filter(([label]) => label !== 'Repair ID')
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n')}\n\nPlease keep this Repair ID safe. You can use it anytime to track your repair progress on our website.\n\nThank you for choosing Mythri Mobiles.`;

  const rows = details
    .map(([label, value]) => `<tr><td style="padding: 8px 16px 8px 0; font-weight: 600; color: #334155;">${escapeHtml(label)}</td><td style="padding: 8px 0; color: #0f172a;">${escapeHtml(value)}</td></tr>`)
    .join('');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a; line-height: 1.5;">
      <h2 style="color: #0f766e;">Repair request confirmed</h2>
      <p>Hello ${escapeHtml(customer.name)},</p>
      <p>Your repair request has been registered successfully. Here are your repair details:</p>
      <div style="margin: 20px 0; padding: 16px; border: 1px solid #ccfbf1; border-radius: 10px; background: #f0fdfa;">
        <p style="margin: 0 0 8px; font-size: 16px; color: #0f766e;"><strong>Your Repair ID</strong></p>
        <p style="margin: 0; font-size: 20px; font-weight: 700; color: #115e59;">${escapeHtml(repairIdentifier)}</p>
      </div>
      <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">${rows}</table>
      <p>Please keep this Repair ID safe. You can use it anytime to track your repair progress on our website.</p>
      <p>Thank you for choosing <strong>Mythri Mobiles</strong>.</p>
    </div>`;

  return { text, html };
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}

function buildOrderConfirmationEmail({ customer, items, orderId, totalAmount, paymentMethod, createdAt, status }) {
  const submissionDate = formatSubmissionDate(createdAt);
  const itemLines = items.map((item) => `${item.name} x ${item.quantity} - ${formatCurrency(item.subtotal)}`);
  const details = [
    ['Order ID', orderId],
    ['Order date', submissionDate],
    ['Payment method', paymentMethod],
    ['Current status', status],
    ['Order total', formatCurrency(totalAmount)],
  ];

  const text = `Hello ${customer.name},\n\nThank you for your order with Mythri Mobiles. Your order has been placed successfully.\n\n${details
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n')}\n\nItems:\n${itemLines.join('\n')}\n\nPlease keep your Order ID safe for future reference.\n\nThank you for choosing Mythri Mobiles.`;

  const itemRows = items
    .map((item) => `<tr><td style="padding: 8px 16px 8px 0; color: #0f172a;">${escapeHtml(item.name)} × ${escapeHtml(item.quantity)}</td><td style="padding: 8px 0; text-align: right; color: #0f172a;">${escapeHtml(formatCurrency(item.subtotal))}</td></tr>`)
    .join('');
  const detailRows = details
    .map(([label, value]) => `<tr><td style="padding: 8px 16px 8px 0; font-weight: 600; color: #334155;">${escapeHtml(label)}</td><td style="padding: 8px 0; color: #0f172a;">${escapeHtml(value)}</td></tr>`)
    .join('');

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a; line-height: 1.5;">
      <h2 style="color: #0f766e;">Order confirmed</h2>
      <p>Hello ${escapeHtml(customer.name)},</p>
      <p>Thank you for your order with Mythri Mobiles. Your order has been placed successfully.</p>
      <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">${detailRows}</table>
      <h3 style="margin-bottom: 4px;">Items</h3>
      <table style="border-collapse: collapse; width: 100%; margin: 0 0 20px;">${itemRows}</table>
      <p>Please keep your Order ID safe for future reference.</p>
      <p>Thank you for choosing <strong>Mythri Mobiles</strong>.</p>
    </div>`;

  return { text, html };
}

async function sendCustomerEmail({ recipient, subject, buildEmail }) {
  const { user, pass, from } = getEmailConfig();

  if (!recipient) {
    return { success: false, reason: 'no_recipient' };
  }

  if (!user || !pass) {
    const error = 'Gmail SMTP is not configured. Set EMAIL_USER and EMAIL_PASS.';
    console.error(`[email] ${error}`);
    return { success: false, reason: 'not_configured', error };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user, pass },
    });
    const { text, html } = buildEmail();

    await transporter.sendMail({
      from: from || `Mythri Mobiles <${user}>`,
      to: recipient,
      subject,
      text,
      html,
    });

    return { success: true };
  } catch (err) {
    console.error('[email] Error sending customer confirmation:', err.message);
    return { success: false, reason: 'send_failed', error: err.message };
  }
}

/**
 * Sends a Gmail SMTP repair-confirmation email. Failures are returned instead
 * of thrown so a successfully saved repair is never affected by delivery.
 */
export async function sendRepairConfirmationEmail(repair) {
  const recipient = repair.customer.email?.trim();
  return sendCustomerEmail({
    recipient,
    subject: `Repair request confirmed - ${repair.repairId}`,
    buildEmail: () => buildRepairConfirmationEmail(repair),
  });
}

/**
 * Sends an order confirmation with the generated Order ID after the order is saved.
 * Failures are returned instead of thrown so they cannot interrupt checkout.
 */
export async function sendOrderConfirmationEmail(order) {
  const recipient = order.customer.email?.trim();
  return sendCustomerEmail({
    recipient,
    subject: `Order confirmed - ${order.orderId}`,
    buildEmail: () => buildOrderConfirmationEmail(order),
  });
}
