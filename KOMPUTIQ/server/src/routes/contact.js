/**
 * Contact Routes
 * POST /api/contact
 * Uses express-validator for input validation.
 */
const express = require('express');
const { body } = require('express-validator');
const { submitContact } = require('../controllers/contactController');

const router = express.Router();

router.post(
  '/',
  [
    body('name')
      .trim()
      .notEmpty().withMessage('Name is required')
      .isLength({ max: 100 }).withMessage('Name must not exceed 100 characters'),

    body('email')
      .trim()
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Please provide a valid email address')
      .normalizeEmail(),

    body('organisation')
      .optional()
      .trim()
      .isLength({ max: 150 }).withMessage('Organisation must not exceed 150 characters'),

    body('country')
      .optional()
      .trim()
      .isLength({ max: 100 }).withMessage('Country must not exceed 100 characters'),

    body('message')
      .trim()
      .notEmpty().withMessage('Message is required')
      .isLength({ min: 10, max: 2000 }).withMessage('Message must be between 10 and 2000 characters'),
  ],
  submitContact
);

module.exports = router;
