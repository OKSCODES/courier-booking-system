const Booking = require('../models/Booking');
const Shipment = require('../models/Shipment');
const asyncHandler = require('../utils/asyncHandler');
const generateTrackingNumber = require('../utils/trackingNumber');

const createBooking = asyncHandler(async (req, res) => {
  const {
    senderName,
    senderPhone,
    receiverName,
    receiverPhone,
    packageType,
    packageWeight,
  } = req.body;

  const booking = await Booking.create({
    user: req.user._id,
    senderName,
    senderPhone,
    receiverName,
    receiverPhone,
    packageType,
    packageWeight,
    status: 'Pending',
  });

  res.status(201).json({
    success: true,
    message: 'Booking created successfully',
    data: booking,
  });
});

const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate('shipment')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: bookings.length,
    data: bookings,
  });
});

const getAllBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find()
    .populate('user', 'name email')
    .populate('shipment')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: bookings.length,
    data: bookings,
  });
});

const approveBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  if (booking.status === 'Approved' && booking.shipment) {
    res.status(400);
    throw new Error('Booking already approved');
  }

  if (booking.status === 'Rejected') {
    res.status(400);
    throw new Error('Rejected booking cannot be approved');
  }

  const trackingNumber = await generateTrackingNumber();

  const shipment = await Shipment.create({
    booking: booking._id,
    trackingNumber,
    currentStatus: 'Approved',
    activityTimeline: [
      {
        status: 'Approved',
        message: 'Approved by Admin',
      },
    ],
  });

  booking.status = 'Approved';
  booking.shipment = shipment._id;
  await booking.save();

  const updatedBooking = await Booking.findById(booking._id).populate('shipment');

  res.json({
    success: true,
    message: 'Booking approved and shipment created',
    data: updatedBooking,
  });
});

const rejectBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  if (booking.status === 'Approved') {
    res.status(400);
    throw new Error('Approved booking cannot be rejected');
  }

  booking.status = 'Rejected';
  await booking.save();

  res.json({
    success: true,
    message: 'Booking rejected successfully',
    data: booking,
  });
});

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  approveBooking,
  rejectBooking,
};
