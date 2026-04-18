const r=require("express").Router();const c=require("../controllers/bookingController");const{protect,restrictTo}=require("../controllers/authController");
r.use(protect);
r.route("/").get(c.getAll).post(c.create);
r.route("/:id").get(c.getOne).patch(c.update).delete(restrictTo("admin"),c.delete);
r.post("/:id/checkout",c.checkout);
module.exports=r;
