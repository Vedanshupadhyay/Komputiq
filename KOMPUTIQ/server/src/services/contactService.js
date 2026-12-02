/**
 * Contact Service
 * Handles storing and retrieving contact form submissions.
 *
 * TODO: replace with MongoDB Atlas (Mongoose model)
 *   1. npm install mongoose
 *   2. Create /models/ContactMessage.js with Mongoose schema
 *   3. Replace the in-memory array below with Mongoose CRUD calls
 *   4. Optionally add email sending with nodemailer
 */

// In-memory store for contact submissions
// TODO: replace with MongoDB Atlas (Mongoose model)
const contactMessages = [];

/**
 * Save a new contact form submission.
 * @param {Object} data - { name, email, organisation, country, message }
 * @returns {Promise<Object>} The saved message with id and timestamp
 */
const saveContactMessage = async (data) => {
  const message = {
    id: `msg_${Date.now()}`,
    ...data,
    createdAt: new Date().toISOString(),
  };
  // TODO: const message = await ContactMessage.create(data);
  contactMessages.push(message);
  return message;
};

/**
 * Retrieve all contact messages (admin use).
 * @returns {Promise<Array>}
 */
const getAllMessages = async () => {
  // TODO: return await ContactMessage.find({}).sort({ createdAt: -1 });
  return contactMessages;
};

module.exports = { saveContactMessage, getAllMessages };
