const db = require("../config/db");
const { validationResult } = require("express-validator");;

exports.getAllLessons = async (req, res) => {
    try {
        const result = await db.query
        ("SELECT id, title, content, level, order_index FROM lessons ORDER BY order_index ASC")
        res.status(200).json(result.rows);
    } catch (error) {
        console.error("Error fetching lessons:", error);
        res.status(500).json({ error: "เกิดข้อผิดพลาดในระบบgetAllLessons" });
    }
};

exports.getLessonById = async (req, res) => {
    const { id } =req.params;
    try {
        const result = await db.query("SELECT * FROM lessons WHERE id = $1", [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Lesson not found" });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error("Error fetching lesson:", error);
        res.status(500).json({ error: "เกิดข้อผิดพลาดในระบบgetLessonById" });
    }
};

exports.createLesson = async (req, res) => {
    const { title, content, level, order_index } = req.body;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const result = await db.query(
            `INSERT INTO lessons (title, content, level, order_index)
             VALUES ($1, $2, $3, $4) RETURNING id`,
            [title, content, level, order_index]
        );

        res.status(201).json({
            message: "Lesson created successfully",
            id: result.rows[0].id,
        });
    } catch (error) {
        console.error("Error creating lesson:", error);
        res.status(500).json({ error: "เกิดข้อผิดพลาดในระบบcreateLesson" });
    }
};

exports.updateLesson = async (req, res) => {
    const { id } = req.params;
    const { title, content, level, order_index } = req.body;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        const result = await db.query(
            `UPDATE lessons SET title = $1, content = $2, level = $3, order_index = $4
             WHERE id = $5 RETURNING id`,
            [title, content, level, order_index, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Lesson not found" });
        }

        res.status(200).json({
            message: "Lesson updated successfully",
            id: result.rows[0].id,
        });
    } catch (error) {
        console.error("Error updating lesson:", error);
        res.status(500).json({ error: "เกิดข้อผิดพลาดในระบบupdateLesson" });
    }
};

exports.deleteLesson = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await db.query("DELETE FROM lessons WHERE id = $1 RETURNING id", [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Lesson not found" });
        }

        res.status(200).json({ message: "Lesson deleted successfully" });
    } catch (error) {
        console.error("Error deleting lesson:", error);
        res.status(500).json({ error: "เกิดข้อผิดพลาดในระบบdeleteLesson" });
    }
};