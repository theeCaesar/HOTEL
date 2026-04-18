require("dotenv").config({path:"./config.env"});
const mongoose=require("mongoose");const app=require("./app");
mongoose.connect(process.env.DATABASE).then(()=>console.log("DB connected"));
app.listen(process.env.PORT||3000,()=>console.log("Server on",process.env.PORT||3000));
