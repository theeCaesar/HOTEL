const r=require("express").Router();const c=require("../controllers/cleaningTaskController");const{protect,restrictTo}=require("../controllers/authController");
r.use(protect);
r.route("/").get(c.getAll).post(c.create);
r.route("/:id").get(c.getOne).patch(c.update).delete(restrictTo("admin"),c.delete);
module.exports=r;
