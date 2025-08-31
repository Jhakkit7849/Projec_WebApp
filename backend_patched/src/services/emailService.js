const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.sendOTP = async (to, otp, purpose = 'register') => {
  let subject = "OTP สำหรับยืนยันตัวตน";
  let content = `รหัส OTP ของคุณคือ: ${otp} (หมดอายุใน 10 นาที)`;

  if (purpose === 'reset_password') {
    subject = "Reset Password Web Application ภาษา C";
    const resetLink = `http://localhost:5173/reset-password?email=${encodeURIComponent(to)}&code=${otp}`;
    content = `ตั้งรหัสผ่านใหม่ได้ที่ลิงก์นี้:${resetLink}
`;
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject,
    text: content
  };

  return transporter.sendMail(mailOptions);
};

