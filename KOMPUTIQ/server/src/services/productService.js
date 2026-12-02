/**
 * Product Service
 * Handles all data access for products.
 *
 * TODO: replace with MongoDB Atlas (Mongoose model)
 *   1. npm install mongoose
 *   2. Create /models/Product.js with Mongoose schema
 *   3. Replace the in-memory imports below with Mongoose CRUD calls
 *   4. Connect via mongoose.connect(process.env.MONGO_URI) in app.js
 */
const products = require('../data/products');

/**
 * Retrieve all products.
 * @returns {Promise<Array>}
 */
const getAllProducts = async () => {
  // TODO: return await Product.find({});
  return products;
};

/**
 * Retrieve a single product by its URL slug.
 * @param {string} slug
 * @returns {Promise<Object|null>}
 */
const getProductBySlug = async (slug) => {
  // TODO: return await Product.findOne({ slug });
  return products.find((p) => p.slug === slug) || null;
};

module.exports = { getAllProducts, getProductBySlug };
