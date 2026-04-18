const mongoose = require("mongoose");
const mealPlanSchema = new mongoose.Schema({
  hotelBooking: { type: mongoose.Schema.ObjectId, ref: "Booking", required: true },
  customer: { type: mongoose.Schema.ObjectId, ref: "Customer", required: true },
  meals: [{ type: String, enum: ["breakfast", "lunch", "dinner"] }],
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  pricePerDay: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ["active", "expired", "cancelled"], default: "active" }
}, { timestamps: true });
mealPlanSchema.index({ hotelBooking: 1, status: 1 });
module.exports = mongoose.model("MealPlan", mealPlanSchema);
