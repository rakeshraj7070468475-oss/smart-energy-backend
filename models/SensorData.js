const mongoose = require("mongoose");

const sensorSchema = new mongoose.Schema({
  
  voltage: {
    type: Number,
  },

  current: {
    type: Number,
  },

  power: {
    type: Number,
  },

  status: {
    type: String,
  },

  timestamp: {
    type: Date,
    default: Date.now,
  },

});

module.exports = mongoose.model(
  "SensorData",
  sensorSchema
);