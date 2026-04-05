exports.validateAuth = (req, res, next) => {
  const { email, password, name } = req.body;
 // Basic validation for email and password
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }
// Additional validation for registration
  if (req.path === "/register" && !name) {
    return res.status(400).json({ message: "Name is required" });
  }

  next();
};