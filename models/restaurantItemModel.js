const mongoose=require("mongoose");
const restaurantItemSchema=new mongoose.Schema({name:{type:String,required:true},price:{type:Number,required:true},category:String,available:{type:Boolean,default:true}},{timestamps:true});
module.exports=mongoose.model("RestaurantItem",restaurantItemSchema);
