const M=require("../models/activityLogModel");const f=require("../utils/handlerFactory");
exports.getAll=f.getAll(M,"activityLogs");exports.getOne=f.getOne(M,null,"activityLog");exports.create=f.createOne(M,"activityLog");exports.update=f.updateOne(M,"activityLog");exports.delete=f.deleteOne(M,"activityLog");
