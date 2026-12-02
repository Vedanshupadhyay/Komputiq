/**
 * AEROSHIELD Express App Configuration
 * Sets up middleware, routes, and error handling
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const errorHandler = require('./middleware/errorHandler');

// Route imports
const healthRoutes = require('./routes/health');
const solutionsRoutes = require('/Users/Asus/.gemini/antigravity/scratch/aeroshield/server/src/routes/solutions');
const productRoutes = require('./routes/products');
const newsRoutes = require('./routes/news');
const resourceRoutes = require('./routes/resources');
const contactRoutes = require('./routes/contact');
const { default: Solutions } = require('../../client/src/pages/Solutions');

const app = express();

// ─── Security & Utility Middleware ───────────────────────────────────────────
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/health',    healthRoutes);
app.use('/api/solutions', solutionsRoutes );
app.use('/api/products',  productRoutes);
app.use('/api/news',      newsRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/contact',   contactRoutes);

// ─── 404 Catch-all ───────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ─── Centralized Error Handler ────────────────────────────────────────────────
app.use(errorHandler);

module.exports = app;
