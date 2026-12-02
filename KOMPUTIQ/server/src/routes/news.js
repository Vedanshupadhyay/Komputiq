/**
 * News Routes
 * GET /api/news
 * GET /api/news/:slug
 */
const express = require('express');
const { getNews, getNewsBySlug } = require('../controllers/newsController');

const router = express.Router();

router.get('/', getNews);
router.get('/:slug', getNewsBySlug);

module.exports = router;
