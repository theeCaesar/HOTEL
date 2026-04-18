const mongoose = require("mongoose");
const gymClientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: String,
  idNumber: { type: String, unique: true, sparse: true },
  hotelCustomer: { type: mongoose.Schema.ObjectId, ref: "Customer", default: null },
  notes: String,
  active: { type: Boolean, default: true }
}, { timestamps: true });
gymClientSchema.index({ hotelCustomer: 1 });
module.exports = mongoose.model("GymClient", gymClientSchema);
