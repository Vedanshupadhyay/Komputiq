/**
 * News Service
 * Handles all data access for news articles.
 *
 * TODO: replace with MongoDB Atlas (Mongoose model)
 *   1. npm install mongoose
 *   2. Create /models/News.js with Mongoose schema
 *   3. Replace the in-memory imports below with Mongoose CRUD calls
 */
const news = require('../data/news');

/**
 * Retrieve all news items sorted by date descending.
 * @returns {Promise<Array>}
 */
const getAllNews = async () => {
  // TODO: return await News.find({}).sort({ date: -1 });
  return [...news].sort((a, b) => new Date(b.date) - new Date(a.date));
};

/**
 * Retrieve a single news article by its URL slug.
 * @param {string} slug
 * @returns {Promise<Object|null>}
 */
const getNewsBySlug = async (slug) => {
  // TODO: return await News.findOne({ slug });
  return news.find((n) => n.slug === slug) || null;
};

module.exports = { getAllNews, getNewsBySlug };
