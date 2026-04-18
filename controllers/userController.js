const M=require("../models/userModel");const f=require("../utils/handlerFactory");
exports.getAll=f.getAll(M,"users");exports.getOne=f.getOne(M,null,"user");exports.create=f.createOne(M,"user");exports.update=f.updateOne(M,"user");exports.delete=f.deleteOne(M,"user");
