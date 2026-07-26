import Product from '../models/Product.js';
import Notification from '../models/Notification.js';

export async function getProducts(req, res, next) {
  try {
    const { search, category, featured, sort, order, limit = 20, page = 1 } = req.query;
    const query = {};
    if (search) {
      const term = new RegExp(search, 'i');
      query.$or = [{ name: term }, { description: term }, { sku: term }, { category: term }, { tags: term }];
    }
    if (category) query.category = category;
    if (featured === 'true' || featured === 'false') query.featured = featured === 'true';

    const sortField = sort || 'createdAt';
    const sortOrder = order === 'asc' ? 1 : -1;
    const skip = (Number(page) - 1) * Number(limit);

    const [products, total] = await Promise.all([
      Product.find(query).sort({ [sortField]: sortOrder }).skip(skip).limit(Number(limit)),
      Product.countDocuments(query),
    ]);

    res.json({ success: true, products, page: Number(page), totalPages: Math.ceil(total / Number(limit)), total });
  } catch (err) {
    next(err);
  }
}

export async function getProductById(req, res, next) {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    res.json({ success: true, product });
  } catch (err) {
    next(err);
  }
}

export async function createProduct(req, res, next) {
  try {
    const { name, sku, category, description, price, discountPercentage = 0, stock, featured, tags, images, specs } = req.body;
    if (!name || !sku || !category || price === undefined || stock === undefined) {
      return res.status(400).json({ success: false, message: 'Missing required product fields.' });
    }

    if (discountPercentage < 0 || discountPercentage > 100) {
      return res.status(400).json({ success: false, message: 'Discount percentage must be between 0 and 100.' });
    }

    const existing = await Product.findOne({ sku });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Product SKU already exists.' });
    }

    const product = await Product.create({
      name,
      sku,
      category,
      description,
      price,
      discountPercentage,
      stock,
      featured: featured || false,
      tags: tags || [],
      images: images || [],
      specs: specs || {},
    });
    await Notification.create({ type: 'new_product', message: `New product added: ${product.name}` });
    res.status(201).json({ success: true, message: 'Product created.', product });
  } catch (err) {
    next(err);
  }
}

export async function updateProduct(req, res, next) {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });

    const updates = req.body;
    if (updates.discountPercentage !== undefined && (updates.discountPercentage < 0 || updates.discountPercentage > 100)) {
      return res.status(400).json({ success: false, message: 'Discount percentage must be between 0 and 100.' });
    }

    Object.assign(product, updates);
    await product.save();
    res.json({ success: true, message: 'Product updated.', product });
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req, res, next) {
  try {
    const product = await Product.findByIdAndDelete(req.params.productId);
    if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
    res.json({ success: true, message: 'Product deleted.' });
  } catch (err) {
    next(err);
  }
}
