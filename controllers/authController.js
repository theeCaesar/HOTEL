const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");

const sign = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

exports.login = catchAsync(async (req, res, next) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return next(new AppError("Provide username and password", 400));
  }

  const user = await User.findOne({ username }).select("+password");

  if (!user || !(await user.checkPassword(password))) {
    return next(new AppError("Invalid credentials", 401));
  }

  user.password = undefined;

  res.json({
    status: "success",
    token: sign(user._id),
    data: { user },
  });
});

exports.protect = catchAsync(async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(new AppError("Not logged in", 401));
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findById(decoded.id);

  if (!user || !user.active) {
    return next(new AppError("User no longer exists", 401));
  }

  req.user = user;
  next();
});

exports.restrictTo = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(new AppError("Forbidden", 403));
  }

  next();
};

exports.signupAdmin = catchAsync(async (req, res, next) => {
  const { name, username, email, password, adminSecret } = req.body;

  if (!adminSecret || adminSecret !== process.env.ADMIN_SECRET) {
    return next(new AppError("Invalid admin secret", 403));
  }

  if (!name || !username || !password) {
    return next(new AppError("Provide name, username and password", 400));
  }

  const user = await User.create({ name, username, email, password, role: "admin" });
  user.password = undefined;

  res.status(201).json({
    status: "success",
    token: sign(user._id),
    data: { user },
  });
});

exports.me = (req, res) =>
  res.json({
    status: "success",
    data: { user: req.user },
  });
