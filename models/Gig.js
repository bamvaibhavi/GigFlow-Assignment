const mongoose = require("mongoose");

const GigSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  budget: { type: String, required: true },
  clientId: { type: String, required: true }, // Konaty client ne takla
  clientName: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Gig", GigSchema);