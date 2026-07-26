import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true, uppercase: true, index: true },
    category: { type: String, required: true, trim: true, index: true },
    description: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    discountPercentage: { type: Number, min: 0, max: 100, default: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    featured: { type: Boolean, default: false },
    tags: [{ type: String, trim: true }],
    images: [{ type: String, trim: true }],
    specs: { type: Map, of: String },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
