const express = require("express");
const router = express.Router();
const recordController = require("../controllers/recordController");
const auth = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.get("/dashboard", auth, authorize(["admin", "analyst"]), recordController.getDashboard);
router.post("/", auth, authorize(["admin"]), recordController.create);
router.get("/", auth, authorize(["admin", "analyst"]), recordController.getAll);
router.put("/:id", auth, authorize(["admin"]), recordController.update);
router.delete("/:id", auth, authorize(["admin"]), recordController.remove);

module.exports = router;