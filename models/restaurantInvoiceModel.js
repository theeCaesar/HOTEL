const mongoose = require("mongoose");
const restaurantInvoiceSchema = new mongoose.Schema({
  restaurantClient: { type: mongoose.Schema.ObjectId, ref: "RestaurantClient", required: true },
  items: [{ name: String, qty: Number, unitPrice: Number, total: Number }],
  totalAmount: { type: Number, default: 0 },
  paidAmount: { type: Number, default: 0 },
  paymentStatus: { type: String, enum: ["unpaid", "partial", "paid"], default: "unpaid" },
  closed: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model("RestaurantInvoice", restaurantInvoiceSchema);
