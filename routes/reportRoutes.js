const r=require("express").Router();const c=require("../controllers/reportController");const{protect,restrictTo}=require("../controllers/authController");
r.use(protect,restrictTo("admin","accountant"));r.get("/revenue",c.revenue);r.get("/occupancy",c.occupancy);module.exports=r;
