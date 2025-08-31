const db = require("../config/db");
const { validationResult } = require("express-validator");

// GET /api/challenges
exports.getAllChallenges = async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id, title, description FROM challenges ORDER BY id ASC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching challenges:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// GET /api/challenges/:id
exports.getChallengeById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query("SELECT * FROM challenges WHERE id = $1", [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Challenge not found" });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching challenge:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// POST /api/challenges (Admin only)
exports.createChallenge = async (req, res) => {
  const { title, description, sampleInput, sampleOutput, test_cases } = req.body;

  
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const result = await db.query(
      `INSERT INTO challenges (title, description, sample_input, sample_output, test_cases)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [title, description, sampleInput, sampleOutput, test_cases]
    );

    res.status(201).json({
      message: "Challenge created successfully",
      id: result.rows[0].id,
    });
  } catch (error) {
    console.error("Error creating challenge:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// PUT /api/challenges/:id (Admin only)
exports.updateChallenge = async (req, res) => {
  const { id } = req.params;
  const { title, description, sampleInput, sampleOutput, test_cases } = req.body;

  try {
    const result = await db.query(
      `UPDATE challenges 
       SET title = $1, description = $2, sample_input = $3, sample_output = $4, test_cases = $5, updated_at = CURRENT_TIMESTAMP
       WHERE id = $6 RETURNING id`,
      [title, description, sampleInput, sampleOutput, test_cases, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Challenge not found" });
    }

    res.json({ message: "Challenge updated successfully" });
  } catch (error) {
    console.error("Error updating challenge:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

// challengeController.js (ส่วนของ submitChallenge)
const { compileAndRunC } = require("../services/compilerService");

// POST /api/challenges/submit/:id
exports.submitChallenge = async (req, res) => {
  const challengeId = req.params.id;
  const { code } = req.body;
  const userId = req.user.userId; // มาจาก verifyToken middleware

  if (!code) {
    return res.status(400).json({ message: "Missing code" });
  }

  try {
    // ดึง test cases
    const challengeRes = await db.query("SELECT test_cases FROM challenges WHERE id = $1", [challengeId]);
    if (challengeRes.rows.length === 0) {
      return res.status(404).json({ message: "Challenge not found" });
    }

    const testCases = challengeRes.rows[0].test_cases;
    let passed = 0;
    let total = testCases.length;
    let details = [];
    let executionTimeTotal = 0;

    for (const testCase of testCases) {
      const result = await compileAndRunC(code, testCase.input);

      if (!result.success) {
        await db.query(
          `INSERT INTO challenge_submissions (user_id, challenge_id, code, result, execution_time)
           VALUES ($1, $2, $3, $4, $5)`,
          [userId, challengeId, code, "error", 0]
        );
        return res.status(200).json({
          result: "error",
          error: result.error,
        });
      }

      const output = result.output.trim();
      const expected = testCase.output.trim();
      const passedThisCase = output === expected;

      if (passedThisCase) passed++;
      executionTimeTotal += result.executionTime;

      details.push({
        input: testCase.input,
        expected,
        output,
        passed: passedThisCase,
      });
    }

    const finalResult = passed === total ? "passed" : "failed";
    const avgTime = (executionTimeTotal / total).toFixed(4);

    await db.query(
      `INSERT INTO challenge_submissions (user_id, challenge_id, code, result, execution_time)
       VALUES ($1, $2, $3, $4, $5)`,
      [userId, challengeId, code, finalResult, avgTime]
    );

    res.status(200).json({
      result: finalResult,
      passed,
      total,
      avgTime,
      details,
    });
  } catch (err) {
    console.error("Error in submitChallenge:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
