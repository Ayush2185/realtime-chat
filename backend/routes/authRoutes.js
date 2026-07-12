const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    register,
    login,
    profile,
    verifyEmail
} = require("../controllers/authController");

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Profile
router.get("/profile", protect, profile);

// Verify Email
router.get("/verify/:token", verifyEmail);

module.exports = router;