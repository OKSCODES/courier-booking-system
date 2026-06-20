const express = require('express');
const { createAdmin } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/create-admin', protect, adminOnly, createAdmin);

module.exports = router;
