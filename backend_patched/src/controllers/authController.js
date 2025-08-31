const bcrypt = require("bcryptjs");
const pool = require("../config/db");
const otpService = require("../services/otpService");
const emailService = require("../services/emailService");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");


// POST /api/auth/register
exports.register = async (req, res) => {
  const { email, password, first_name, last_name } = req.body;
  if (!email || !password || !first_name || !last_name) {
    return res.status(400).json({ message: "กรุณากรอกข้อมูลให้ครบถ้วน" });
  }

  // ตรวจสอบรูปแบบ Password
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!passwordRegex.test(password)) {
    return res.status(400).json({ message: "รหัสผ่านไม่ปลอดภัยพอ" });
  }

  try {
    const existingUser = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (existingUser.rows.length > 0) {
      return res.status(409).json({ message: "Email นี้มีผู้ใช้งานแล้ว" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await pool.query(
      "INSERT INTO users (email, password_hash, first_name, last_name) VALUES ($1, $2, $3, $4) RETURNING id",
      [email, hashedPassword, first_name, last_name]
    );

    const userId = newUser.rows[0].id;

    // สร้าง OTP และส่ง
    const otpCode = otpService.generateOTP();
    const expiresAt = otpService.generateExpiry();
    await pool.query(
      "INSERT INTO otps (user_id, code, expires_at, purpose) VALUES ($1, $2, $3, 'register')",
      [userId, otpCode, expiresAt]
    );

    await emailService.sendOTP(email, otpCode);

    return res.status(201).json({ message: "สมัครสำเร็จ กรุณายืนยัน OTP ที่ส่งไปยังอีเมล" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "เกิดข้อผิดพลาดในระบบ" });
  }
};

// POST /api/auth/verify-otp
exports.verifyOtp = async (req, res) => {
  const { email, code } = req.body;

  try {
    const user = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
    if (user.rows.length === 0) {
      return res.status(404).json({ message: "ไม่พบผู้ใช้นี้" });
    }

    const userId = user.rows[0].id;

    const otpRecord = await pool.query(
      "SELECT * FROM otps WHERE user_id = $1 AND code = $2 AND purpose = 'register'",
      [userId, code]
    );

    if (otpRecord.rows.length === 0) {
      return res.status(400).json({ message: "OTP ไม่ถูกต้อง" });
    }

    const now = new Date();
    if (now > otpRecord.rows[0].expires_at) {
      return res.status(410).json({ message: "OTP หมดอายุ" });
    }

    // OTP ถูกต้อง: ลบ OTP และอัปเดต is_verified เป็น true
    await pool.query("DELETE FROM otps WHERE id = $1", [otpRecord.rows[0].id]);
    await pool.query("UPDATE users SET is_verified = true WHERE id = $1", [userId]);

    return res.status(200).json({ message: "ยืนยัน OTP สำเร็จ" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "เกิดข้อผิดพลาดในระบบ" });
  }
};


// POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "กรุณากรอก email และ password" });

  try {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);

    if (result.rows.length === 0)
      return res.status(404).json({ message: "ไม่พบบัญชีผู้ใช้นี้" });

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch)
      return res.status(401).json({ message: "รหัสผ่านไม่ถูกต้อง" });

    // สร้าง JWT Token
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "เข้าสู่ระบบสำเร็จ",
      token,
      user: {
        id: user.id,
        email: user.email,
        first_name: user.first_name ,
        last_name: user.last_name,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "เกิดข้อผิดพลาดในระบบ" });
  }
};

// POST /api/auth/forgot-password
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "กรุณากรอกอีเมล" });

  try {
    const userRes = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
    if (userRes.rows.length === 0)
      return res.status(404).json({ message: "ไม่พบบัญชีผู้ใช้นี้" });

    const userId = userRes.rows[0].id;

    // สร้าง OTP รหัสผ่านใหม่
    const otpCode = otpService.generateOTP();
    const expiresAt = otpService.generateExpiry();

    // ลบ OTP reset_password ก่อนหน้า (ถ้ามี)
    await pool.query("DELETE FROM otps WHERE user_id = $1 AND purpose = 'reset_password'", [userId]);

    // บันทึก OTP ใหม่
    await pool.query(
      "INSERT INTO otps (user_id, code, expires_at, purpose) VALUES ($1, $2, $3, 'reset_password')",
      [userId, otpCode, expiresAt]
    );

    await emailService.sendOTP(email, otpCode, 'reset_password');

    res.json({ message: "ส่ง OTP รหัสผ่านใหม่ไปยังอีเมลแล้ว" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "เกิดข้อผิดพลาดในระบบ" });
  }
};

// POST /api/auth/reset-password
exports.resetPassword = async (req, res) => {
  const { email, code, new_password } = req.body;

  if (!email || !code || !new_password) {
    return res.status(400).json({ message: "กรุณากรอกข้อมูลให้ครบถ้วน" });
  }

  // ตรวจสอบ password format
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!passwordRegex.test(new_password)) {
    return res.status(400).json({ message: "รหัสผ่านไม่ปลอดภัยพอ" });
  }

  try {
    const userRes = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
    if (userRes.rows.length === 0)
      return res.status(404).json({ message: "ไม่พบบัญชีผู้ใช้นี้" });

    const userId = userRes.rows[0].id;

    const otpRes = await pool.query(
      "SELECT * FROM otps WHERE user_id = $1 AND code = $2 AND purpose = 'reset_password'",
      [userId, code]
    );

    if (otpRes.rows.length === 0) {
      return res.status(400).json({ message: "OTP ไม่ถูกต้อง" });
    }

    const now = new Date();
    if (now > otpRes.rows[0].expires_at) {
      return res.status(410).json({ message: "OTP หมดอายุ" });
    }

    const hashedPassword = await bcrypt.hash(new_password, 10);
    await pool.query("UPDATE users SET password_hash = $1 WHERE id = $2", [hashedPassword, userId]);
    await pool.query("DELETE FROM otps WHERE id = $1", [otpRes.rows[0].id]);

    res.json({ message: "รีเซ็ตรหัสผ่านสำเร็จ" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "เกิดข้อผิดพลาดในระบบ" });
  }
};


// POST /api/auth/resend-otp
exports.resendOtp = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "กรุณาระบุอีเมล" });
  }

  try {
    const userRes = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
    if (userRes.rows.length === 0) {
      return res.status(404).json({ message: "ไม่พบบัญชีผู้ใช้นี้" });
    }

    const userId = userRes.rows[0].id;

    // สร้าง OTP ใหม่
    const otpCode = otpService.generateOTP();
    const expiresAt = otpService.generateExpiry();

    // ลบ OTP เดิม (purpose = 'register')
    await pool.query("DELETE FROM otps WHERE user_id = $1 AND purpose = 'register'", [userId]);

    // บันทึก OTP ใหม่
    await pool.query(
      "INSERT INTO otps (user_id, code, expires_at, purpose) VALUES ($1, $2, $3, 'register')",
      [userId, otpCode, expiresAt]
    );

    // ส่ง OTP ใหม่ทาง email
    await emailService.sendOTP(email, otpCode);

    res.json({ message: "ส่ง OTP ใหม่แล้ว" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "ส่ง OTP ไม่สำเร็จ" });
  }
};

// POST /api/auth/login

exports.login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "กรุณากรอก email และ password" });
  }

  try {
    const q = `
      SELECT id, email, password_hash, role, is_verified, first_name, last_name
      FROM users
      WHERE email = $1
      LIMIT 1
    `;
    const { rows } = await pool.query(q, [email]);
    if (rows.length === 0) {
      return res.status(401).json({ message: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" });
    }

    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ message: "อีเมลหรือรหัสผ่านไม่ถูกต้อง" });
    }

    if (!user.is_verified) {
      return res.status(403).json({ message: "กรุณายืนยัน OTP ก่อนเข้าสู่ระบบ" });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || "your_jwt_secret",
      { expiresIn: "7d" }
    );

    return res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
        is_verified: user.is_verified
      }
    });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "เกิดข้อผิดพลาดในระบบ" });
  }
};
