const recordService = require("../services/recordService");

exports.create = async (req, res) => {
  try {
    const record = await recordService.createRecord(req.body, req.user.id);
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const result = await recordService.getRecords(req.query);
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const record = await recordService.updateRecord(req.params.id, req.body);
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const result = await recordService.deleteRecord(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getDashboard = async (req, res) => {
  try {
    const summary = await recordService.getDashboardSummary();
    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};