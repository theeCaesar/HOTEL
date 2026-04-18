const router = require("express").Router();
const c = require("../controllers/authController");

router.post("/signup-admin", c.signupAdmin);
router.post("/login", c.login);
router.get("/me", c.protect, c.me);

module.exports = router;
