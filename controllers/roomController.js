const M=require("../models/roomModel");const f=require("../utils/handlerFactory");
exports.getAll=f.getAll(M,"rooms");exports.getOne=f.getOne(M,null,"room");exports.create=f.createOne(M,"room");exports.update=f.updateOne(M,"room");exports.delete=f.deleteOne(M,"room");
