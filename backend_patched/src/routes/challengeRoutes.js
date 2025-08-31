const express = require('express');
const router = express.Router();
const challengeController = require('../controllers/challengeController');
const { verifyToken, requireRole } = require('../middlewares/authMiddleware');
const { body } = require('express-validator');



// user ทั่วไปสามารถดู challenge ได้
router.get('/', challengeController.getAllChallenges);
router.get('/:id', challengeController.getChallengeById);

// Admin สามารถสร้าง challenge ใหม่
router.post('/',verifyToken, requireRole('admin'), [
    body("title").notEmpty().withMessage('Title is required'),
    body("description").notEmpty().withMessage('Description is required'),
    body("sampleInput").notEmpty().withMessage('Sample input is required'),
    body("sampleOutput").notEmpty().withMessage('Sample output is required'),
    body("test_cases").isArray().withMessage('Test cases must be an array')
], challengeController.createChallenge);

// Admin สามารถแก้ไข challenge ได้
router.put('/:id', verifyToken, requireRole('admin'), [
    body("title").notEmpty().withMessage('Title is required'),
    body("description").notEmpty().withMessage('Description is required'),
    body("sampleInput").notEmpty().withMessage('Sample input is required'),
    body("sampleOutput").notEmpty().withMessage('Sample output is required'),
    body("test_cases").isArray().withMessage('Test cases must be an array')
], challengeController.updateChallenge);

// User: ส่งคำตอบ Challenge
router.post('/submit/:id', verifyToken, challengeController.submitChallenge);
// Alias path to match frontend expectation
router.post('/:id/submissions', verifyToken, challengeController.submitChallenge);

module.exports = router;
