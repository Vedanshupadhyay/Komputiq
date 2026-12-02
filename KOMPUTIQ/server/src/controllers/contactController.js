/**
 * Contact Controller
 * Validates and stores contact form submissions.
 */
const { validationResult } = require('express-validator');
const contactService = require('../services/contactService');

/**
 * POST /api/contact
 * Validates the request body, then saves the message.
 */
const submitContact = async (req, res, next) => {
  try {
    // Check express-validator results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const { name, email, organisation, country, message } = req.body;
    const saved = await contactService.saveContactMessage({
      name,
      email,
      organisation: organisation || '',
      country: country || '',
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Your message has been received. Our team will be in touch shortly.',
      data: { id: saved.id, createdAt: saved.createdAt },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitContact };
