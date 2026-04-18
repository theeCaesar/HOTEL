const express = require("express");
const path = require("path");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const AppError = require("./utils/appError");
const errorMiddleware = require("./middlewares/errorMiddleware");

const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "5mb" }));
app.use(cookieParser());
if (process.env.NODE_ENV !== "production") app.use(morgan("dev"));

const r = n => require("./routes/" + n + "Routes");

// API routes
app.use("/api/v1/auth", r("auth"));
app.use("/api/v1/users", r("user"));
app.use("/api/v1/customers", r("customer"));
app.use("/api/v1/rooms", r("room"));
app.use("/api/v1/bookings", r("booking"));
app.use("/api/v1/invoices", r("invoice"));
app.use("/api/v1/payments", r("payment"));
app.use("/api/v1/services", r("service"));
app.use("/api/v1/cleaning", r("cleaning"));
app.use("/api/v1/maintenance", r("maintenance"));
app.use("/api/v1/reports", r("report"));
app.use("/api/v1/logs", r("log"));
app.use("/api/v1/gym", r("gym"));
app.use("/api/v1/restaurant", r("restaurant"));

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.all("/api/*", (req, res, next) => next(new AppError("Route " + req.originalUrl + " not found", 404)));
app.use(errorMiddleware);
module.exports = app;
