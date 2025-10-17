const mongoose = require('mongoose');

const sensorSchema = new mongoose.Schema({
  timestamp: Date,
  speed: Number,
  rpm: Number,
  temp: Number,
  voltage: Number,
  noiseLevel: Number
}, { _id: false });

const reportSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  sensors: [sensorSchema],
  prediction: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', reportSchema);
