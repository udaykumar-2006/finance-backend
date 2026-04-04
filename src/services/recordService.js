const Record = require("../models/Record");

// 🔹 Create Record
exports.createRecord = async (data, userId) => {
  return await Record.create({
    ...data,
    createdBy: userId
  });
};

// 🔹 Get Records with Filters
exports.getRecords = async (query) => {
  const filter = {};

  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;

  if (query.startDate || query.endDate) {
    filter.date = {};
    if (query.startDate) filter.date.$gte = new Date(query.startDate);
    if (query.endDate) filter.date.$lte = new Date(query.endDate);
  }

  return await Record.find(filter).sort({ date: -1 });
};