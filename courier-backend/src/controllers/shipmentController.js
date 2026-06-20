const Shipment = require('../models/Shipment');
const asyncHandler = require('../utils/asyncHandler');

const trackShipment = asyncHandler(async (req, res) => {
  const { trackingNumber } = req.params;

  const shipment = await Shipment.findOne({ trackingNumber: trackingNumber.toUpperCase() })
    .populate({
      path: 'booking',
      select: 'senderName receiverName packageType packageWeight status createdAt',
    });

  if (!shipment) {
    res.status(404);
    throw new Error('Shipment not found');
  }

  res.json({
    success: true,
    data: shipment,
  });
});

const getAllShipments = asyncHandler(async (req, res) => {
  const shipments = await Shipment.find()
    .populate({
      path: 'booking',
      populate: { path: 'user', select: 'name email' },
    })
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: shipments.length,
    data: shipments,
  });
});

const updateShipmentStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const allowedStatuses = ['Approved', 'In Transit', 'Delivered'];

  if (!allowedStatuses.includes(status)) {
    res.status(400);
    throw new Error('Invalid shipment status');
  }

  const shipment = await Shipment.findById(req.params.id);

  if (!shipment) {
    res.status(404);
    throw new Error('Shipment not found');
  }

  if (shipment.currentStatus === 'Delivered') {
    res.status(400);
    throw new Error('Delivered shipment cannot be updated');
  }

  const order = {
    Approved: 1,
    'In Transit': 2,
    Delivered: 3,
  };

  if (order[status] < order[shipment.currentStatus]) {
    res.status(400);
    throw new Error('Shipment status cannot move backwards');
  }

  shipment.currentStatus = status;
  shipment.activityTimeline.push({
    status,
    message: status === 'In Transit' ? 'Shipment is in transit' : status,
  });

  await shipment.save();

  res.json({
    success: true,
    message: 'Shipment status updated successfully',
    data: shipment,
  });
});

module.exports = { trackShipment, getAllShipments, updateShipmentStatus };
