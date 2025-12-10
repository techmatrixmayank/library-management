const Admin = require("../models/admin.model");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/jwt.util");
const TokenBlacklist = require("../models/tokenBlacklist.model");

// Admin registration (optional)
exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existing = await Admin.findOne({ email });
    if (existing) return res.status(400).json({ message: "Admin already exists" });

    const admin = new Admin({ email, password });
    await admin.save(); // triggers pre-save hook safely

    res.status(201).json({ message: "Admin registered successfully" });
  } catch (err) {
    console.error(err); // log for debugging
    res.status(400).json({ message: "Registration failed", error: err.message });
  }
};

// Admin login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = generateToken({ id: admin._id });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};

exports.logout = async (req, res) => {
  try {
    const token = req.token; // middleware attaches token
    await TokenBlacklist.create({ token }); // persist token in blacklist
    res.json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(500).json({ message: "Logout failed", error: err.message });
  }
};