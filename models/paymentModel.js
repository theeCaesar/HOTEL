const mongoose=require("mongoose");
const paymentSchema=new mongoose.Schema({invoice:{type:mongoose.Schema.ObjectId,ref:"Invoice",required:true},amount:{type:Number,required:true},method:{type:String,enum:["cash","card","transfer"],default:"cash"},date:{type:Date,default:Date.now},createdBy:{type:mongoose.Schema.ObjectId,ref:"User"}},{timestamps:true});
module.exports=mongoose.model("Payment",paymentSchema);
