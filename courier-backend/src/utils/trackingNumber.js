const Counter = require('../models/Counter');

const generateTrackingNumber = async () => {
  const counter = await Counter.findOneAndUpdate(
    { name: 'tracking' },
    { $inc: { sequence: 1 } },
    { new: true, upsert: true }
  );

  return `TRK-${counter.sequence}`;
};

module.exports = generateTrackingNumber;
