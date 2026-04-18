const r=require("express").Router();const c=require("../controllers/invoiceController");const{protect}=require("../controllers/authController");
r.use(protect);r.get("/",c.getAll);r.get("/:id",c.getOne);r.post("/:id/items",c.addItem);module.exports=r;
