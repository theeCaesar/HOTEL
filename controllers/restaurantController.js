const RestaurantClient = require("../models/restaurantClientModel");
const RestaurantItem = require("../models/restaurantItemModel");
const RestaurantOrder = require("../models/restaurantOrderModel");
const RestaurantInvoice = require("../models/restaurantInvoiceModel");
const RestaurantPayment = require("../models/restaurantPaymentModel");
const MealPlan = require("../models/mealPlanModel");
const Invoice = require("../models/invoiceModel");
const Customer = require("../models/customerModel");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
const f = require("../utils/handlerFactory");

// --- Restaurant Clients ---
exports.getClients = f.getAll(RestaurantClient, "restaurantClients");
exports.getClient = f.getOne(RestaurantClient, null, "restaurantClient");
exports.createClient = f.createOne(RestaurantClient, "restaurantClient");
exports.updateClient = f.updateOne(RestaurantClient, "restaurantClient");
exports.deleteClient = f.deleteOne(RestaurantClient, "restaurantClient");

// --- Menu Items ---
exports.getItems = f.getAll(RestaurantItem, "menuItems");
exports.getItem = f.getOne(RestaurantItem, null, "menuItem");
exports.createItem = f.createOne(RestaurantItem, "menuItem");
exports.updateItem = f.updateOne(RestaurantItem, "menuItem");
exports.deleteItem = f.deleteOne(RestaurantItem, "menuItem");

// --- Orders ---
exports.getOrders = f.getAll(RestaurantOrder, "orders");
exports.getOrder = f.getOne(RestaurantOrder, null, "order");
exports.updateOrder = f.updateOne(RestaurantOrder, "order");

exports.createOrder = catchAsync(async (req, res, next) => {
  const { source, restaurantClient, hotelBooking, mealPlan, mealType, items } = req.body;
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);

  if (source === "mealplan") {
    // Validate meal plan
    const plan = await MealPlan.findById(mealPlan);
    if (!plan || plan.status !== "active") return next(new AppError("No active meal plan", 400));
    if (mealType && !plan.meals.includes(mealType)) return next(new AppError(`Meal plan does not cover ${mealType}`, 400));
    if (new Date() > new Date(plan.endDate)) {
      plan.status = "expired"; await plan.save();
      return next(new AppError("Meal plan expired", 400));
    }
    // Covered by plan — no charge
    const order = await RestaurantOrder.create({ source, hotelBooking: plan.hotelBooking, mealPlan, mealType, items, total, status: "pending" });
    return res.status(201).json({ status: "success", data: { order, charged: false, note: "Covered by meal plan" } });
  }

  if (source === "hotel") {
    // Charge to hotel invoice
    const order = await RestaurantOrder.create({ source, hotelBooking, items, total });
    const hotelInv = await Invoice.findOne({ booking: hotelBooking, closed: false });
    if (hotelInv) {
      hotelInv.items.push({ type: "restaurant", refId: order._id, name: "Restaurant order", qty: 1, unitPrice: total, total });
      hotelInv.totalAmount += total;
      await hotelInv.save();
    }
    return res.status(201).json({ status: "success", data: { order, charged: true, chargedTo: "hotel" } });
  }

  // walkin — standalone restaurant invoice
  const order = await RestaurantOrder.create({ source: "walkin", restaurantClient, items, total });
  if (restaurantClient) {
    let inv = await RestaurantInvoice.findOne({ restaurantClient, closed: false });
    if (!inv) inv = await RestaurantInvoice.create({ restaurantClient, items: [], totalAmount: 0 });
    inv.items.push({ name: "Restaurant order", qty: 1, unitPrice: total, total });
    inv.totalAmount += total;
    await inv.save();
  }
  res.status(201).json({ status: "success", data: { order, charged: true, chargedTo: "restaurant" } });
});

// --- Meal Plans ---
exports.getMealPlans = f.getAll(MealPlan, "mealPlans");
exports.getMealPlan = f.getOne(MealPlan, ["hotelBooking", "customer"], "mealPlan");

exports.createMealPlan = catchAsync(async (req, res, next) => {
  const { hotelBooking, customer, meals, startDate, endDate, pricePerDay } = req.body;
  const days = Math.ceil((new Date(endDate) - new Date(startDate)) / 864e5);
  const totalPrice = days * pricePerDay;
  const plan = await MealPlan.create({ hotelBooking, customer, meals, startDate, endDate, pricePerDay, totalPrice });

  // Post to hotel invoice
  const hotelInv = await Invoice.findOne({ booking: hotelBooking, closed: false });
  if (hotelInv) {
    hotelInv.items.push({ type: "service", refId: plan._id, name: `Meal plan (${meals.join(", ")})`, qty: days, unitPrice: pricePerDay, total: totalPrice });
    hotelInv.totalAmount += totalPrice;
    await hotelInv.save();
  }
  res.status(201).json({ status: "success", data: { mealPlan: plan } });
});

exports.cancelMealPlan = catchAsync(async (req, res, next) => {
  const plan = await MealPlan.findByIdAndUpdate(req.params.id, { status: "cancelled" }, { new: true });
  if (!plan) return next(new AppError("Meal plan not found", 404));
  res.json({ status: "success", data: { mealPlan: plan } });
});

// --- Hotel guests with active meal plans (for restaurant staff view) ---
exports.getActiveHotelDiners = catchAsync(async (req, res) => {
  const plans = await MealPlan.find({ status: "active" })
    .populate({ path: "customer", select: "name phone" })
    .populate({ path: "hotelBooking", select: "room checkIn checkOut", populate: { path: "room", select: "roomNumber" } });
  res.json({ status: "success", results: plans.length, data: { diners: plans } });
});

// --- Restaurant Invoices & Payments ---
exports.getInvoices = f.getAll(RestaurantInvoice, "restaurantInvoices");
exports.getInvoice = f.getOne(RestaurantInvoice, ["restaurantClient"], "restaurantInvoice");

exports.createPayment = catchAsync(async (req, res, next) => {
  const inv = await RestaurantInvoice.findById(req.body.restaurantInvoice);
  if (!inv) return next(new AppError("Restaurant invoice not found", 404));
  if (inv.closed) return next(new AppError("Invoice closed", 400));
  const p = await RestaurantPayment.create({ ...req.body, createdBy: req.user._id });
  inv.paidAmount += p.amount;
  if (inv.paidAmount >= inv.totalAmount) { inv.paymentStatus = "paid"; inv.closed = true; }
  else if (inv.paidAmount > 0) inv.paymentStatus = "partial";
  await inv.save();
  res.status(201).json({ status: "success", data: { payment: p, restaurantInvoice: inv } });
});
exports.getPayments = f.getAll(RestaurantPayment, "restaurantPayments");

// --- Bridge: link hotel guest ---
exports.linkHotelGuest = catchAsync(async (req, res, next) => {
  const customer = await Customer.findById(req.body.customerId);
  if (!customer) return next(new AppError("Customer not found", 404));
  let rc = await RestaurantClient.findOne({ hotelCustomer: customer._id });
  if (!rc) rc = await RestaurantClient.create({ name: customer.name, phone: customer.phone, hotelCustomer: customer._id });
  res.status(201).json({ status: "success", data: { restaurantClient: rc } });
});
