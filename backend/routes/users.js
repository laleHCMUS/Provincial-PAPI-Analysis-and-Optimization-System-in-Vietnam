const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Đăng ký 
router.post("/register", async (req, res) => {
  const { cccd, password, role } = req.body;
  try {
    const existingUser = await User.findOne({ cccd });
    if (existingUser) return res.status(400).json({ message: "CCCD đã tồn tại" });

    const newUser = new User({ cccd, password, role }); 
    await newUser.save();

    res.status(201).json({ message: "Đăng ký thành công" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Đăng nhập 
router.post("/login", async (req, res) => {
  const { cccd, password } = req.body;
  try {
    const user = await User.findOne({ cccd });
    if (!user) return res.status(400).json({ message: "CCCD không tồn tại" });

    if (user.password !== password) {
      return res.status(400).json({ message: "Mật khẩu không đúng" });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ token, user: { id: user._id, cccd: user.cccd, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;