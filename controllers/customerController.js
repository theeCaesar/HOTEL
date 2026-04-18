const M=require("../models/customerModel");const f=require("../utils/handlerFactory");
exports.getAll=f.getAll(M,"customers");exports.getOne=f.getOne(M,null,"customer");exports.create=f.createOne(M,"customer");exports.update=f.updateOne(M,"customer");exports.delete=f.deleteOne(M,"customer");
