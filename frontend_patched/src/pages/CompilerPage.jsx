import React, { useState } from "react";
import { apiCompile } from "../services/api";
import CodeMirror from "@uiw/react-codemirror";
import { cpp } from "@codemirror/lang-cpp";
import { dracula } from "@uiw/codemirror-theme-dracula";
import { Link } from "react-router-dom";
export default function CompilerPage({ setToast }) {
  const [code, setCode] = useState(
    `#include <stdio.h>\nint main() {\n  printf("Hello World!\\n");\n  return 0;\n}`
  );
  const [output, setOutput] = useState("");

  const runCode = async () => {
    try {
      const res = await apiCompile({ code, language: "c" });
      setOutput(res.data.output || res.data.error || "ไม่มีผลลัพธ์");
    } catch (err) {
      setOutput("เกิดข้อผิดพลาดในการส่งไป Compile");
    }
  };
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        backgroundColor: "#0d1117",
        color: "#c9d1d9",
      }}
    >
      <div style={{ flex: 1, padding: 16 }}>
        <div style={{ marginBottom: 12 }}>
          <button
            onClick={runCode}
            style={{
              backgroundColor: "#238636",
              color: "#fff",
              padding: "6px 16px",
              border: "none",
              borderRadius: 6,
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            ▶ Run
          </button>
        </div>
        <div style={{ textAlign: "left", marginBottom: 16 }}>
          <Link to="/lessons">
            <button
              style={{
                backgroundColor: "#30363d",
                color: "#fff",
                padding: "8px 16px",
                border: "none",
                borderRadius: 6,
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              ⬅ กลับหน้าหลัก
            </button>
          </Link>
        </div>
        <CodeMirror
          value={code}
          height="88vh"
          extensions={[cpp()]}
          theme={dracula}
          onChange={setCode}
        />
      </div>
      <div
        style={{
          width: "40%",
          backgroundColor: "#010409",
          color: "#0f0",
          padding: "20px",
          fontFamily: "monospace",
          overflowY: "auto",
          borderLeft: "1px solid #30363d",
        }}
      >
        <h3 style={{ color: "#58a6ff", marginTop: 0 }}>Output</h3>
        <pre>{output}</pre>
      </div>
    </div>
  );
}
