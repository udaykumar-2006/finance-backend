const recordService = require("../services/recordService");

exports.create = async (req, res) => {
  try {
    const record = await recordService.createRecord(
      req.body,
      req.user.id
    );
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const records = await recordService.getRecords(req.query);
    res.json(records);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};