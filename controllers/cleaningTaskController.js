const M=require("../models/cleaningTaskModel");const f=require("../utils/handlerFactory");
exports.getAll=f.getAll(M,"cleaningTasks");exports.getOne=f.getOne(M,null,"cleaningTask");exports.create=f.createOne(M,"cleaningTask");exports.update=f.updateOne(M,"cleaningTask");exports.delete=f.deleteOne(M,"cleaningTask");
