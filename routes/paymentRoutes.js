const r=require("express").Router();const c=require("../controllers/paymentController");const{protect}=require("../controllers/authController");
r.use(protect);r.get("/",c.getAll);r.post("/",c.create);module.exports=r;
