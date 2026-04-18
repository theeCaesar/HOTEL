const r = require("express").Router();
const c = require("../controllers/gymController");
const { protect, restrictTo } = require("../controllers/authController");
r.use(protect);

// Clients
r.route("/clients").get(c.getClients).post(c.createClient);
r.route("/clients/:id").get(c.getClient).patch(c.updateClient).delete(restrictTo("admin"), c.deleteClient);
r.post("/clients/link-hotel", c.linkHotelGuest);

// Subscriptions
r.route("/subscriptions").get(c.getSubscriptions).post(c.createSubscription);
r.get("/subscriptions/active", c.getActiveSubscribers);
r.route("/subscriptions/:id").get(c.getSubscription);
r.patch("/subscriptions/:id/cancel", c.cancelSubscription);

// Visits
r.route("/visits").get(c.getVisits).post(c.logVisit);

// Invoices & Payments
r.get("/invoices", c.getInvoices);
r.get("/invoices/:id", c.getInvoice);
r.get("/payments", c.getPayments);
r.post("/payments", c.createPayment);

module.exports = r;
