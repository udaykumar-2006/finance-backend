const User = require("../models/User");

exports.getAllUsers = async (query) => {
  const filter = {};
  if (query.role) filter.role = query.role;
  if (query.isActive !== undefined) filter.isActive = query.isActive === "true";

  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;

  const total = await User.countDocuments(filter);
  const users = await User.find(filter).select("-password").skip(skip).limit(limit).sort({ createdAt: -1 });

  return { total, page, totalPages: Math.ceil(total / limit), users };
};

exports.updateUserRole = async (id, role) => {
  const validRoles = ["viewer", "analyst", "admin"];
  if (!validRoles.includes(role)) throw new Error("Invalid role");

  const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select("-password");
  if (!user) throw new Error("User not found");
  return user;
};

exports.toggleUserStatus = async (id) => {
  const user = await User.findById(id);
  if (!user) throw new Error("User not found");

  user.isActive = !user.isActive;
  await user.save();

  return { id: user._id, name: user.name, email: user.email, role: user.role, isActive: user.isActive };
};