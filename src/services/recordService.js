const Record = require("../models/Record");

exports.createRecord = async (data, userId) => {
  return await Record.create({ ...data, createdBy: userId });
};

exports.getRecords = async (query) => {
  const filter = { isDeleted: false };

  if (query.type) filter.type = query.type;
  if (query.category) filter.category = query.category;
  if (query.startDate || query.endDate) {
    filter.date = {};
    if (query.startDate) filter.date.$gte = new Date(query.startDate);
    if (query.endDate) filter.date.$lte = new Date(query.endDate);
  }

  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;

  const total = await Record.countDocuments(filter);
  const records = await Record.find(filter).sort({ date: -1 }).skip(skip).limit(limit);

  return { total, page, totalPages: Math.ceil(total / limit), records };
};

exports.updateRecord = async (id, data) => {
  const record = await Record.findOne({ _id: id, isDeleted: false });
  if (!record) throw new Error("Record not found");

  const allowed = ["amount", "type", "category", "date", "notes"];
  allowed.forEach((field) => {
    if (data[field] !== undefined) record[field] = data[field];
  });

  await record.save();
  return record;
};

exports.deleteRecord = async (id) => {
  const record = await Record.findOne({ _id: id, isDeleted: false });
  if (!record) throw new Error("Record not found");

  record.isDeleted = true;
  record.deletedAt = new Date();
  await record.save();

  return { message: "Record deleted successfully" };
};

exports.getDashboardSummary = async () => {
  const filter = { isDeleted: false };

  const totals = await Record.aggregate([
    { $match: filter },
    { $group: { _id: "$type", total: { $sum: "$amount" } } }
  ]);

  let totalIncome = 0;
  let totalExpense = 0;
  totals.forEach((t) => {
    if (t._id === "income") totalIncome = t.total;
    if (t._id === "expense") totalExpense = t.total;
  });

  const categoryTotals = await Record.aggregate([
    { $match: filter },
    { $group: { _id: { category: "$category", type: "$type" }, total: { $sum: "$amount" } } },
    { $sort: { total: -1 } }
  ]);

  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  const monthlyTrends = await Record.aggregate([
    { $match: { ...filter, date: { $gte: sixMonthsAgo } } },
    {
      $group: {
        _id: { year: { $year: "$date" }, month: { $month: "$date" }, type: "$type" },
        total: { $sum: "$amount" }
      }
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } }
  ]);

  const recentActivity = await Record.find(filter).sort({ createdAt: -1 }).limit(5);

  return {
    totalIncome,
    totalExpense,
    netBalance: totalIncome - totalExpense,
    categoryTotals,
    monthlyTrends,
    recentActivity
  };
};