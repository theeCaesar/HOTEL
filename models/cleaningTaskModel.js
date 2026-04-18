const mongoose=require("mongoose");
const cleaningTaskSchema=new mongoose.Schema({room:{type:mongoose.Schema.ObjectId,ref:"Room",required:true},status:{type:String,enum:["pending","in_progress","done"],default:"pending"},assignedTo:{type:mongoose.Schema.ObjectId,ref:"User"},notes:String},{timestamps:true});
module.exports=mongoose.model("CleaningTask",cleaningTaskSchema);
