const mongoose = require("mongoose");

const auth = new mongoose.Schema({
  _id: {
    type: String,
    required: true,
  },
  endsIn: {
    type: Number,
    required: true,
  },
  lifetime: {
    type: Boolean,
    required: false,
    default: false,
  },
  hwid: {
    type: String,
    required: false,
    default: null
  },
  used: {
    type: Boolean,
    required: true,
    default: false,
  },
  ip: {
    type: String,
    required: false,
    default: null
  }
});

module.exports = mongoose.models.auth || mongoose.model("auth", auth);
