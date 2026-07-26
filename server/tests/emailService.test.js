import test from 'node:test';
import assert from 'node:assert/strict';

import { buildRepairConfirmationEmail } from '../services/emailService.js';

test('repair confirmation email includes the customer repair ID', () => {
  const repair = {
    repairId: 'REP-1001-234567',
    customer: { name: 'Ada Lovelace' },
    device: { brand: 'Apple', model: 'iPhone 14' },
    problem: 'Battery drains quickly',
    createdAt: '2026-07-24T10:00:00.000Z',
    status: 'Pending',
  };

  const email = buildRepairConfirmationEmail(repair);

  assert.match(email.text, /Repair ID: REP-1001-234567/);
  assert.match(email.html, /REP-1001-234567/);
});
