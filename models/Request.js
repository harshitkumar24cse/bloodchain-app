const mongoose = require('mongoose');

const RequestSchema = new mongoose.Schema({
  patient: String,
  bloodGroup: String,
  urgency: String,
  unitsRequired: { type: Number, default: 1 },
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Request', RequestSchema);