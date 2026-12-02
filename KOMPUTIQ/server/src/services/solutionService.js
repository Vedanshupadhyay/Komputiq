/**
 * Solution Service
 * Handles all data access for solutions.
 *
 * TODO: replace with MongoDB Atlas (Mongoose model)
 *   1. npm install mongoose
 *   2. Create /models/Solution.js with Mongoose schema
 *   3. Replace the in-memory imports below with Mongoose CRUD calls
 *   4. Connect via mongoose.connect(process.env.MONGO_URI) in app.js
 */
const solutions = require('../data/solutions');

/**
 * Retrieve all solutions.
 * @returns {Promise<Array>}
 */
const getAllSolutions = async () => {
  // TODO: return await Solution.find({});
  return solutions;
};

/**
 * Retrieve a single solution by its URL slug.
 * @param {string} slug
 * @returns {Promise<Object|null>}
 */
const getSolutionBySlug = async (slug) => {
  // TODO: return await Solution.findOne({ slug });
  return solutions.find((s) => s.slug === slug) || null;
};

module.exports = { getAllSolutions, getSolutionBySlug };
