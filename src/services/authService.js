const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//Register - This function handles user registration. It checks if a user with the given email already exists, hashes the password using bcrypt, and creates a new user in the database. It returns the user's ID, name, email, and role (without the password) upon successful registration.
exports.registerUser = async (data) => {
  const { name, email, password, role } = data;

  const existingUser = await User.findOne({ email });
  if (existingUser) throw new Error("User already exists");

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashed,
    role
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
  };
};

//Login - This function handles user login. It checks if the user exists, verifies the password, and generates a JWT token if the credentials are valid. The token includes the user's ID and role, which can be used for authentication and authorization in protected routes.
exports.loginUser = async (data) => {
  const { email, password } = data;

  const user = await User.findOne({ email }).select("+password");

  if (!user) throw new Error("Invalid credentials");

  if (!user.isActive) throw new Error("User inactive");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
};