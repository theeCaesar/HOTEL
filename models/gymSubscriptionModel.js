const mongoose = require("mongoose");
const gymSubscriptionSchema = new mongoose.Schema({
  gymClient: { type: mongoose.Schema.ObjectId, ref: "GymClient", required: true },
  type: { type: String, enum: ["daily", "monthly"], required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  price: { type: Number, required: true },
  status: { type: String, enum: ["active", "expired", "cancelled"], default: "active" },
  hotelBooking: { type: mongoose.Schema.ObjectId, ref: "Booking", default: null },
  invoiceSource: { type: String, enum: ["hotel", "gym"], required: true }
}, { timestamps: true });
gymSubscriptionSchema.index({ gymClient: 1, status: 1 });
gymSubscriptionSchema.index({ hotelBooking: 1 });
module.exports = mongoose.model("GymSubscription", gymSubscriptionSchema);
