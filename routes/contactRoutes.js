const express = require('express');
const router = express.Router();
const {
  submitContact,
  getContacts,
  getContactById,
  markAsRead,
  deleteContact,
  getUnreadCount,
} = require('../controllers/contactController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public route - anyone can submit contact form
router.post('/', submitContact);

// Protected routes - Admin only
router.get('/', protect, admin, getContacts);
router.get('/unread/count', protect, admin, getUnreadCount);
router.get('/:id', protect, admin, getContactById);
router.put('/:id/read', protect, admin, markAsRead);
router.delete('/:id', protect, admin, deleteContact);

module.exports = router;