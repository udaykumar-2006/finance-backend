const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");
const { validateAuth } = require("../middleware/validateMiddleware");

// 🔹 Register
router.post("/register", validateAuth, register);

// 🔹 Login
router.post("/login", validateAuth, login);

module.exports = router;