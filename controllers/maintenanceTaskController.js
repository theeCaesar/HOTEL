const M=require("../models/maintenanceTaskModel");const f=require("../utils/handlerFactory");
exports.getAll=f.getAll(M,"maintenanceTasks");exports.getOne=f.getOne(M,null,"maintenanceTask");exports.create=f.createOne(M,"maintenanceTask");exports.update=f.updateOne(M,"maintenanceTask");exports.delete=f.deleteOne(M,"maintenanceTask");
