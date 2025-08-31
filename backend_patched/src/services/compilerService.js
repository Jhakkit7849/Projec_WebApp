const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");
const { v4: uuidv4 } = require("uuid");

const compileAndRunC = (code, input = "") => {
  return new Promise((resolve, reject) => {
    const folderPath = path.join(__dirname, "../../tmp");
    const fileId = uuidv4();
    const cFilePath = path.join(folderPath, `${fileId}.c`);
    const executablePath = path.join(folderPath, `${fileId}.out`);
    const inputFilePath = path.join(folderPath, `${fileId}_input.txt`);

    // สร้างโฟลเดอร์ชั่วคราวหากยังไม่มี
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath);
    }

    // เขียนโค้ดลงไฟล์ .c
    fs.writeFileSync(cFilePath, code);

    // เขียน input ลงไฟล์
    fs.writeFileSync(inputFilePath, input);

    // คอมไพล์ C ด้วย gcc
    const compileCmd = `gcc "${cFilePath}" -o "${executablePath}"`;

    exec(compileCmd, (compileErr, _, compileStderr) => {
      if (compileErr) {
        // Compile error
        return resolve({
          success: false,
          error: compileStderr || compileErr.message,
        });
      }

      // รันโปรแกรม โดยใส่ input จากไฟล์
      const runCmd = `"${executablePath}" < "${inputFilePath}"`;

      const start = Date.now();
      exec(runCmd, { timeout: 3000 }, (runErr, stdout, stderr) => {
        const end = Date.now();

        // ลบไฟล์ชั่วคราว
        fs.unlinkSync(cFilePath);
        fs.unlinkSync(executablePath);
        fs.unlinkSync(inputFilePath);

        if (runErr) {
          return resolve({
            success: false,
            error: stderr || runErr.message,
          });
        }

        return resolve({
          success: true,
          output: stdout.trim(),
          executionTime: (end - start) / 1000,
        });
      });
    });
  });
};

module.exports = {
  compileAndRunC,
};
