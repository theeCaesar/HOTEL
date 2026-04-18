const M=require("../models/serviceModel");const f=require("../utils/handlerFactory");
exports.getAll=f.getAll(M,"services");exports.getOne=f.getOne(M,null,"service");exports.create=f.createOne(M,"service");exports.update=f.updateOne(M,"service");exports.delete=f.deleteOne(M,"service");
