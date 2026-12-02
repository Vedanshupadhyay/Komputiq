/**
 * News Controller
 */
const newsService = require('../services/newsService');

const getNews = async (req, res, next) => {
  try {
    const news = await newsService.getAllNews();
    res.json({ success: true, count: news.length, data: news });
  } catch (err) {
    next(err);
  }
};

const getNewsBySlug = async (req, res, next) => {
  try {
    const article = await newsService.getNewsBySlug(req.params.slug);
    if (!article) {
      return res.status(404).json({ success: false, message: 'News article not found' });
    }
    res.json({ success: true, data: article });
  } catch (err) {
    next(err);
  }
};

module.exports = { getNews, getNewsBySlug };
