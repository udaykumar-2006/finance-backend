const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please use a valid email"]
  },

  password: {
    type: String,
    required: true,
    select: false   //important - this means that by default, when we query for users, the password field will not be included in the results. This is a security measure to prevent accidental exposure of hashed passwords. When we need to access the password (e.g., during login), we can explicitly include it in our query using .select("+password").
  },

  role: {
    type: String,
    enum: ["viewer", "analyst", "admin"],
    default: "viewer"
  },

  isActive: {
    type: Boolean,
    default: true
  }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);