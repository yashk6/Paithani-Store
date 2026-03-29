const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  discountPrice: { type: Number, default: 0 },
  images: [{ type: String }],
  category: {
    type: String,
    required: true,
    enum: ['Yeola Paithani', 'Nashik Paithani', 'Pure Silk', 'Cotton Paithani', 'Bridal', 'Festival'],
  },
  color: { type: String, required: true },
  borderDesign: { type: String, default: '' },
  palluDesign: { type: String, default: '' },
  zariType: {
    type: String,
    enum: ['Pure Gold Zari', 'Silver Zari', 'Antique Zari', 'Synthetic Zari'],
    default: 'Pure Gold Zari',
  },
  fabric: { type: String, default: 'Pure Silk' },
  length: { type: Number, default: 6.5 }, // in meters
  weight: { type: Number, default: 800 }, // in grams
  stock: { type: Number, required: true, default: 0 },
  isFeatured: { type: Boolean, default: false },
  isNew: { type: Boolean, default: false },
  isBestseller: { type: Boolean, default: false },
  reviews: [reviewSchema],
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  tags: [{ type: String }],
}, { timestamps: true });

// Update rating on review change
productSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) {
    this.rating = 0;
    this.numReviews = 0;
  } else {
    this.numReviews = this.reviews.length;
    this.rating = this.reviews.reduce((acc, r) => acc + r.rating, 0) / this.reviews.length;
  }
};

// Text search index
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Product', productSchema);
