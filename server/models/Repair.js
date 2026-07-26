import mongoose from 'mongoose';

const REPAIR_STATUSES = [
  'Pending',
  'Accepted',
  'Pickup Scheduled',
  'Picked Up',
  'Repairing',
  'Waiting For Parts',
  'Ready For Delivery',
  'Delivered',
  'Cancelled',
];

const repairHistorySchema = new mongoose.Schema(
  {
    status: { type: String, required: true, enum: REPAIR_STATUSES },
    note: { type: String, trim: true },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const repairSchema = new mongoose.Schema(
  {
    repairId: { type: String, required: true, unique: true, index: true },
    customer: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true, index: true },
      email: { type: String, trim: true, lowercase: true },
      address: { type: String, required: true, trim: true },
    },
    device: {
      brand: { type: String, required: true, trim: true },
      model: { type: String, required: true, trim: true },
      imei: { type: String, trim: true },
    },
    problem: { type: String, required: true, trim: true },
    pickupDate: { type: Date, required: true },
    pickupTime: { type: String, required: true, trim: true },
    status: { type: String, required: true, enum: REPAIR_STATUSES, default: 'Pending', index: true },
    images: [{ type: String, trim: true }],
    technicianNotes: { type: String, trim: true },
    estimatedCost: { type: Number, min: 0 },
    finalCost: { type: Number, min: 0 },
    deliveryDate: { type: Date },
    history: [repairHistorySchema],
  },
  { timestamps: true }
);

repairSchema.methods.addHistory = function (status, note) {
  this.history.push({ status, note });
  return this;
};

export default mongoose.model('Repair', repairSchema);
export { REPAIR_STATUSES };
