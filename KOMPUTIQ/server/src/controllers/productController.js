/**
 * Product Controller
 * Handles HTTP request/response logic for product routes.
 */
const productService = require('../services/productService');

/**
 * GET /api/products
 */
const getProducts = async (req, res, next) => {
  try {
    const products = await productService.getAllProducts();
    res.json({ success: true, count: products.length, data: products });
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/products/:slug
 */
const getProductBySlug = async (req, res, next) => {
  try {
    const product = await productService.getProductBySlug(req.params.slug);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProducts, getProductBySlug };
