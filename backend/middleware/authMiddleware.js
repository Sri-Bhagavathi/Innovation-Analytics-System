const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Student = require("../models/Student");

// Verifies token and attaches decoded payload to req.user
const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // { id, role }
      return next();
    } catch (error) {
      res.status(401);
      return next(new Error("Not authorized, token invalid or expired"));
    }
  }

  res.status(401);
  return next(new Error("Not authorized, no token provided"));
};

// Restrict route to specific role(s): adminOnly, studentOnly
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403);
      return next(new Error(`Access denied for role: ${req.user ? req.user.role : "guest"}`));
    }
    next();
  };
};

// Loads the full admin/student document onto req.currentUser (optional convenience)
const loadCurrentUser = async (req, res, next) => {
  try {
    if (req.user.role === "admin") {
      req.currentUser = await Admin.findById(req.user.id).select("-password");
    } else if (req.user.role === "student") {
      req.currentUser = await Student.findById(req.user.id).select("-password").populate("department");
    }
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { protect, requireRole, loadCurrentUser };
