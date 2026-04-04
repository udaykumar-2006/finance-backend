// 🔐 Role-based Authorization Middleware

exports.authorize = (roles) => {
  return (req, res, next) => {
    try {
      // check if user exists (from auth middleware)
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      // check if user's role is allowed
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({ message: "Forbidden: Access denied" });
      }

      next();
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
};