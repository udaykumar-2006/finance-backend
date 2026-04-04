const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();

// 🔹 Middlewares
app.use(express.json());
app.use(cors());

// 🔹 Test Route
app.get("/", (req, res) => {
  res.send("API Running...");
});

// 🔹 Routes
const authRoutes = require("./routes/authRoutes");
const recordRoutes = require("./routes/recordRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/records", recordRoutes);

// 🔹 Global Error Handler (simple)
app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message });
});

// 🔹 Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));