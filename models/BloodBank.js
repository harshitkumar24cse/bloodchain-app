const mongoose = require('mongoose');

const BloodBankSchema = new mongoose.Schema({
  name: String,
  location: String,
  distance: String,
  time: String,
  availableUnits: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('BloodBank', BloodBankSchema);