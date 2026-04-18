const mongoose=require("mongoose");
const maintenanceTaskSchema=new mongoose.Schema({room:{type:mongoose.Schema.ObjectId,ref:"Room",required:true},issueType:String,description:String,status:{type:String,enum:["open","in_progress","fixed"],default:"open"},reportedDate:{type:Date,default:Date.now},fixedDate:Date,assignedTo:{type:mongoose.Schema.ObjectId,ref:"User"}},{timestamps:true});
module.exports=mongoose.model("MaintenanceTask",maintenanceTaskSchema);
