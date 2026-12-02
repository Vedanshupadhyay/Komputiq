/**
 * Resource Service
 * Handles all data access for downloadable resources.
 *
 * TODO: replace with MongoDB Atlas (Mongoose model)
 *   1. npm install mongoose
 *   2. Create /models/Resource.js with Mongoose schema
 *   3. Replace the in-memory imports below with Mongoose CRUD calls
 */
const resources = require('../data/resources');

/**
 * Retrieve all resources.
 * @returns {Promise<Array>}
 */
const getAllResources = async () => {
  // TODO: return await Resource.find({});
  return resources;
};

module.exports = { getAllResources };
