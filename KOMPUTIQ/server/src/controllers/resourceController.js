/**
 * Resource Controller
 */
const resourceService = require('../services/resourceService');

const getResources = async (req, res, next) => {
  try {
    const resources = await resourceService.getAllResources();
    res.json({ success: true, count: resources.length, data: resources });
  } catch (err) {
    next(err);
  }
};

module.exports = { getResources };
