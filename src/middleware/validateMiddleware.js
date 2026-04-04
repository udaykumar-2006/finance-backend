exports.validateAuth = (req, res, next) => {
  const { email, password, name } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  if (req.path === "/register" && !name) {
    return res.status(400).json({ message: "Name is required" });
  }

  next();
};