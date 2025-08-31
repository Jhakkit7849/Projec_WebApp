const express = require("express");
const router = express.Router();
const lessonController = require("../controllers/lessonController");
const { verifyToken, requireRole } = require("../middlewares/authMiddleware");
const { body } = require("express-validator");
// User: ดู lessons ทั้งหมด
router.get("/", lessonController.getAllLessons);
// User: ดู lesson ตาม ID
router.get("/:id", lessonController.getLessonById);

// Admin: สร้าง lesson ใหม่
router.post(
  "/",
  verifyToken,
  requireRole("admin"),
  [
    body("title").notEmpty().withMessage("ต้องระบุชื่อบทเรียน"),
    body("content").notEmpty().withMessage("ต้องระบุเนื้อหาบทเรียน"),
    body("level").notEmpty().withMessage("ต้องระบุระดับความยาก"),
    body("order_index").isInt().withMessage("ต้องระบุตำแหน่งลำดับเป็นตัวเลข"),
  ],
  lessonController.createLesson
);

// Admin: แก้ไข lesson ตาม ID
router.put(
  "/:id",
  verifyToken,
  requireRole("admin"),
  [
    body("title").notEmpty().withMessage("ต้องระบุชื่อบทเรียน"),
    body("content").notEmpty().withMessage("ต้องระบุเนื้อหาบทเรียน"),
    body("level").notEmpty().withMessage("ต้องระบุระดับความยาก"),
    body("order_index").isInt().withMessage("ต้องระบุตำแหน่งลำดับเป็นตัวเลข"),
  ],
  lessonController.updateLesson
);

// Admin: ลบ lesson ตาม ID
router.delete("/:id", verifyToken, requireRole("admin"), lessonController.deleteLesson);

module.exports = router;