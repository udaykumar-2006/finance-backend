const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.get("/", auth, authorize(["admin"]), userController.getAll);
router.patch("/:id/role", auth, authorize(["admin"]), userController.updateRole);
router.patch("/:id/status", auth, authorize(["admin"]), userController.toggleStatus);

module.exports = router;