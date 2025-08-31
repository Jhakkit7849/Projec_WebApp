const express = require("express");
const router = express.Router();

// ดึง controller ทั้งหมดในบรรทัดเดียว
const {
  register,
  verifyOtp,
  resendOtp,
  login,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");

// เส้นทาง Auth ทั้งหมด
router.post("/register", register);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);


module.exports = router;
