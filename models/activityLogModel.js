const mongoose=require("mongoose");
const activityLogSchema=new mongoose.Schema({user:{type:mongoose.Schema.ObjectId,ref:"User"},action:String,tableName:String,recordId:mongoose.Schema.ObjectId,timestamp:{type:Date,default:Date.now},diff:Object},{timestamps:true});
module.exports=mongoose.model("ActivityLog",activityLogSchema);
