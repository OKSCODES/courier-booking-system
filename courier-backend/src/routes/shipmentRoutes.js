const express = require('express');
const {
  trackShipment,
  getAllShipments,
  updateShipmentStatus,
} = require('../controllers/shipmentController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/track/:trackingNumber', trackShipment);
router.get('/', protect, adminOnly, getAllShipments);
router.patch('/:id/status', protect, adminOnly, updateShipmentStatus);

module.exports = router;
