const mongoose = require("mongoose");

const modelSchema = new mongoose.Schema({
  name: String,
  description: String,
  fileUrl: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Model", modelSchema);