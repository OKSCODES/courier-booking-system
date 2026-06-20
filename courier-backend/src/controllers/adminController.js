const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');

const createAdmin = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email and password are required');
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    res.status(400);
    throw new Error('User already exists');
  }

  const admin = await User.create({ name, email, password, role: 'admin' });

  res.status(201).json({
    success: true,
    message: 'Admin created successfully',
    data: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
});

module.exports = { createAdmin };
