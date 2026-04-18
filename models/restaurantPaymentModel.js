const mongoose = require("mongoose");
const restaurantPaymentSchema = new mongoose.Schema({
  restaurantInvoice: { type: mongoose.Schema.ObjectId, ref: "RestaurantInvoice", required: true },
  amount: { type: Number, required: true },
  method: { type: String, enum: ["cash", "card", "transfer"], default: "cash" },
  date: { type: Date, default: Date.now },
  createdBy: { type: mongoose.Schema.ObjectId, ref: "User" }
}, { timestamps: true });
module.exports = mongoose.model("RestaurantPayment", restaurantPaymentSchema);
