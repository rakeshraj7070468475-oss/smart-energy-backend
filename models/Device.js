const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  status: {
    type: Boolean,
    default: false,
  },

  mode: {
    type: String,
    enum: ["manual", "auto"],
    default: "manual",
  },

}, {
  timestamps: true,
});

module.exports =
  mongoose.model(
    "Device",
    deviceSchema
  );