const jwt = require("jsonwebtoken");
const Admin = require("../models/admin.model");
const TokenBlacklist = require("../models/tokenBlacklist.model"); // persistent storage

const authMiddleware = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header) return res.status(403).json({ message: "Access denied. Token missing." });

    const token = header.split(" ")[1];
    if (!token) return res.status(403).json({ message: "Token missing." });

    // check if token is blacklisted
    const blacklisted = await TokenBlacklist.findOne({ token });
    if (blacklisted) return res.status(401).json({ message: "Token is invalidated. Please login again." });

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
    req.admin = decoded; // attach admin info
    req.token = token;   // attach token
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token", error: err.message });
  }
};

module.exports = authMiddleware;
