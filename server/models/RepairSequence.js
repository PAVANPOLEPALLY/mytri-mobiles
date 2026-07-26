import mongoose from 'mongoose';

// One counter per calendar day keeps Repair ID allocation atomic across requests.
const repairSequenceSchema = new mongoose.Schema(
  {
    dateKey: { type: String, required: true, unique: true },
    sequence: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('RepairSequence', repairSequenceSchema);
