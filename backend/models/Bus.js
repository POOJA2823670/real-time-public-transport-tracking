const mongoose = require("mongoose");

const busSchema = new mongoose.Schema({
  busName: {
    type: String,
    required: true,
  },

  busNumber: {
    type: String,
    required: true,
  },

  route: {
    type: String,
    required: true,
  },

  driver: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("Bus", busSchema);