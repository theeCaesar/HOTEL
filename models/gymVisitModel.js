const mongoose = require("mongoose");
const gymVisitSchema = new mongoose.Schema({
  gymClient: { type: mongoose.Schema.ObjectId, ref: "GymClient", required: true },
  subscription: { type: mongoose.Schema.ObjectId, ref: "GymSubscription", required: true },
  date: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model("GymVisit", gymVisitSchema);
