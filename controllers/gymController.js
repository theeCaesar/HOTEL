const GymClient = require("../models/gymClientModel");
const GymSubscription = require("../models/gymSubscriptionModel");
const GymVisit = require("../models/gymVisitModel");
const GymInvoice = require("../models/gymInvoiceModel");
const GymPayment = require("../models/gymPaymentModel");
const Invoice = require("../models/invoiceModel");
const Customer = require("../models/customerModel");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const f = require("../utils/handlerFactory");

// --- Gym Clients ---
exports.getClients = f.getAll(GymClient, "gymClients");
exports.getClient = f.getOne(GymClient, null, "gymClient");
exports.createClient = f.createOne(GymClient, "gymClient");
exports.updateClient = f.updateOne(GymClient, "gymClient");
exports.deleteClient = f.deleteOne(GymClient, "gymClient");

// --- Subscriptions ---
exports.getSubscriptions = f.getAll(GymSubscription, "subscriptions");
exports.getSubscription = f.getOne(GymSubscription, ["gymClient"], "subscription");

exports.createSubscription = catchAsync(async (req, res, next) => {
  const { gymClient, type, startDate, endDate, price, hotelBooking } = req.body;

  const client = await GymClient.findById(gymClient);
  if (!client) return next(new AppError("Gym client not found", 404));

  const invoiceSource = hotelBooking ? "hotel" : "gym";
  const sub = await GymSubscription.create({
    gymClient, type, startDate, endDate, price, hotelBooking, invoiceSource
  });

  if (hotelBooking) {
    // Post charge to hotel invoice
    const hotelInv = await Invoice.findOne({ booking: hotelBooking, closed: false });
    if (hotelInv) {
      hotelInv.items.push({ type: "gym", refId: sub._id, name: `Gym ${type} subscription`, qty: 1, unitPrice: price, total: price });
      hotelInv.totalAmount += price;
      await hotelInv.save();
    }
  } else {
    // Create standalone gym invoice
    await GymInvoice.create({
      gymClient,
      items: [{ name: `Gym ${type} subscription`, qty: 1, unitPrice: price, total: price }],
      totalAmount: price
    });
  }

  res.status(201).json({ status: "success", data: { subscription: sub } });
});

exports.cancelSubscription = catchAsync(async (req, res, next) => {
  const sub = await GymSubscription.findByIdAndUpdate(req.params.id, { status: "cancelled" }, { new: true });
  if (!sub) return next(new AppError("Subscription not found", 404));
  res.json({ status: "success", data: { subscription: sub } });
});

// --- Active subscribers list (hotel + standalone merged) ---
exports.getActiveSubscribers = catchAsync(async (req, res) => {
  const subs = await GymSubscription.find({ status: "active" })
    .populate({ path: "gymClient", select: "name phone hotelCustomer" })
    .populate({ path: "hotelBooking", select: "room checkIn checkOut", populate: { path: "room", select: "roomNumber" } });
  res.json({ status: "success", results: subs.length, data: { subscribers: subs } });
});

// --- Visits ---
exports.getVisits = f.getAll(GymVisit, "visits");
exports.logVisit = catchAsync(async (req, res, next) => {
  const sub = await GymSubscription.findById(req.body.subscription);
  if (!sub || sub.status !== "active") return next(new AppError("No active subscription", 400));
  if (new Date() > new Date(sub.endDate)) {
    sub.status = "expired"; await sub.save();
    return next(new AppError("Subscription expired", 400));
  }
  const visit = await GymVisit.create({ gymClient: sub.gymClient, subscription: sub._id });
  res.status(201).json({ status: "success", data: { visit } });
});

// --- Gym Invoices & Payments ---
exports.getInvoices = f.getAll(GymInvoice, "gymInvoices");
exports.getInvoice = f.getOne(GymInvoice, ["gymClient"], "gymInvoice");

exports.createPayment = catchAsync(async (req, res, next) => {
  const inv = await GymInvoice.findById(req.body.gymInvoice);
  if (!inv) return next(new AppError("Gym invoice not found", 404));
  if (inv.closed) return next(new AppError("Invoice closed", 400));
  const p = await GymPayment.create({ ...req.body, createdBy: req.user._id });
  inv.paidAmount += p.amount;
  if (inv.paidAmount >= inv.totalAmount) { inv.paymentStatus = "paid"; inv.closed = true; }
  else if (inv.paidAmount > 0) inv.paymentStatus = "partial";
  await inv.save();
  res.status(201).json({ status: "success", data: { payment: p, gymInvoice: inv } });
});
exports.getPayments = f.getAll(GymPayment, "gymPayments");

// --- Bridge: link hotel guest to gym ---
exports.linkHotelGuest = catchAsync(async (req, res, next) => {
  const { customerId, bookingId } = req.body;
  const customer = await Customer.findById(customerId);
  if (!customer) return next(new AppError("Customer not found", 404));

  let gymClient = await GymClient.findOne({ hotelCustomer: customerId });
  if (!gymClient) {
    gymClient = await GymClient.create({
      name: customer.name, phone: customer.phone, idNumber: customer.idNumber,
      hotelCustomer: customerId
    });
  }
  res.status(201).json({ status: "success", data: { gymClient } });
});
