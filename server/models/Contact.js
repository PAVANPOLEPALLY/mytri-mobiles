import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ['New', 'In Progress', 'Closed'], default: 'New' },
  },
  { timestamps: true }
);

export default mongoose.model('Contact', contactSchema);
