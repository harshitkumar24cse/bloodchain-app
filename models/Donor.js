const mongoose = require('mongoose');

const DonorSchema = new mongoose.Schema({
  name: { type: String, default: 'Anonymous' },
  preferredContact: String,
  nextDate: String,
  daysLeft: Number,
  available: { type: Boolean, default: true },
  history: [{ place: String, date: String }]
}, { timestamps: true });

module.exports = mongoose.model('Donor', DonorSchema);