const mongoose = require("mongoose");
const restaurantOrderSchema = new mongoose.Schema({
  source: { type: String, enum: ["walkin", "hotel", "mealplan"], required: true },
  restaurantClient: { type: mongoose.Schema.ObjectId, ref: "RestaurantClient", default: null },
  hotelBooking: { type: mongoose.Schema.ObjectId, ref: "Booking", default: null },
  mealPlan: { type: mongoose.Schema.ObjectId, ref: "MealPlan", default: null },
  mealType: { type: String, enum: ["breakfast", "lunch", "dinner"], default: null },
  items: [{ item: { type: mongoose.Schema.ObjectId, ref: "RestaurantItem" }, name: String, qty: Number, price: Number }],
  total: Number,
  status: { type: String, enum: ["pending", "delivered", "cancelled"], default: "pending" }
}, { timestamps: true });
restaurantOrderSchema.index({ hotelBooking: 1 });
restaurantOrderSchema.index({ restaurantClient: 1 });
module.exports = mongoose.model("RestaurantOrder", restaurantOrderSchema);
