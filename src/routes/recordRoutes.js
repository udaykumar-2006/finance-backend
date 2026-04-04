const express = require("express");
const router = express.Router();

const recordController = require("../controllers/recordController");
const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

// 🔥 Create → ONLY admin
router.post("/", auth, authorize(["admin"]), recordController.create);

// 🔥 View → admin + analyst
router.get("/", auth, authorize(["admin", "analyst"]), recordController.getAll);
// console.log("auth:", typeof auth);
// console.log("authorize:", typeof authorize);
// console.log("recordController:", recordController);
module.exports = router;