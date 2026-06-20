const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const shipmentSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: true,
      unique: true,
    },
    trackingNumber: {
      type: String,
      required: true,
      unique: true,
    },
    currentStatus: {
      type: String,
      enum: ['Approved', 'In Transit', 'Delivered'],
      default: 'Approved',
    },
    activityTimeline: [activitySchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Shipment', shipmentSchema);
