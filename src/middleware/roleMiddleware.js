//Role-based Authorization Middleware , so here we check if the user has the required role to access a route. We can use this middleware in our routes to protect them based on user roles.

exports.authorize = (roles) => {
  return (req, res, next) => {
    try {
      //check if user exists (from auth middleware)
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      //check if user's role is allowed to access the route
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({ message: "Forbidden: Access denied" });
      }

      next();
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
};