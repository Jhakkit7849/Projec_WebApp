const express = require("express");
const router = express.Router();
const fs = require("fs")
const path = require("path")
const { exec } = require("child_process");

router.post("/compile", async (req, res) => {
  const { code, language } = req.body
  if (!code || language !== "c") return res.status(400).json({ error: "Invalid input" })

  const filename = `code_${Date.now()}.c`
  const filepath = path.join(__dirname, "../../tmp", filename)
  const outputfile = filepath.replace(".c", ".exe")

  try {
    fs.writeFileSync(filepath, code)

    exec(`gcc "${filepath}" -o "${outputfile}" && "${outputfile}"`, (err, stdout, stderr) => {
      fs.unlinkSync(filepath)
      if (fs.existsSync(outputfile)) fs.unlinkSync(outputfile)

      if (err) return res.json({ error: stderr || err.message })
      return res.json({ output: stdout })
    })
  } catch (e) {
    return res.status(500).json({ error: "Server error" })
  }
})

module.exports = router