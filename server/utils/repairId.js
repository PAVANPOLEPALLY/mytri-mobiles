import RepairSequence from '../models/RepairSequence.js';

export async function generateRepairId() {
  // Repair IDs follow the shop's Indian business date regardless of server location.
  const dateParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const dateKey = dateParts
    .filter((part) => ['year', 'month', 'day'].includes(part.type))
    .map((part) => part.value)
    .join('');

  // MongoDB increments this daily sequence atomically, preventing duplicate IDs.
  const counter = await RepairSequence.findOneAndUpdate(
    { dateKey },
    { $inc: { sequence: 1 } },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );

  if (counter.sequence > 9999) {
    throw new Error('Daily Repair ID limit reached.');
  }

  return `REP-${dateKey}-${String(counter.sequence).padStart(4, '0')}`;
}
