const express = require('express');
const {
  createBooking,
  getMyBookings,
  getAllBookings,
  approveBooking,
  rejectBooking,
} = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/my-bookings', protect, getMyBookings);
router.get('/', protect, adminOnly, getAllBookings);
router.patch('/:id/approve', protect, adminOnly, approveBooking);
router.patch('/:id/reject', protect, adminOnly, rejectBooking);

module.exports = router;
