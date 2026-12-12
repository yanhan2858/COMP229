// Category model (Mongoose) - "categories" collection in the Marketplace database
const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true }
  },
  { timestamps: true, collection: 'categories' }
);

module.exports = mongoose.model('Category', CategorySchema);
