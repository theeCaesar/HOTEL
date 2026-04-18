const r = require("express").Router();
const c = require("../controllers/restaurantController");
const { protect, restrictTo } = require("../controllers/authController");
r.use(protect);

// Clients
r.route("/clients").get(c.getClients).post(c.createClient);
r.route("/clients/:id").get(c.getClient).patch(c.updateClient).delete(restrictTo("admin"), c.deleteClient);
r.post("/clients/link-hotel", c.linkHotelGuest);

// Menu Items
r.route("/items").get(c.getItems).post(c.createItem);
r.route("/items/:id").get(c.getItem).patch(c.updateItem).delete(restrictTo("admin"), c.deleteItem);

// Orders
r.route("/orders").get(c.getOrders).post(c.createOrder);
r.route("/orders/:id").get(c.getOrder).patch(c.updateOrder);

// Meal Plans
r.route("/meal-plans").get(c.getMealPlans).post(c.createMealPlan);
r.route("/meal-plans/:id").get(c.getMealPlan);
r.patch("/meal-plans/:id/cancel", c.cancelMealPlan);
r.get("/active-diners", c.getActiveHotelDiners);

// Invoices & Payments
r.get("/invoices", c.getInvoices);
r.get("/invoices/:id", c.getInvoice);
r.get("/payments", c.getPayments);
r.post("/payments", c.createPayment);

module.exports = r;
