const mongoose=require("mongoose");
const roomSchema=new mongoose.Schema({roomNumber:{type:String,required:true,unique:true},type:{type:String,enum:["single","double","suite","apartment"],required:true},capacity:Number,dailyPrice:{type:Number,required:true},monthlyPrice:Number,status:{type:String,enum:["available","occupied","cleaning","maintenance"],default:"available"},floor:Number,description:String,photos:[String]},{timestamps:true});
module.exports=mongoose.model("Room",roomSchema);
