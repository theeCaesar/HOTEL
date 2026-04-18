const r=require("express").Router();const M=require("../models/activityLogModel");const{protect,restrictTo}=require("../controllers/authController");
r.use(protect,restrictTo("admin"));r.get("/",async(req,res)=>res.json({data:await M.find().sort("-timestamp").limit(200)}));module.exports=r;
