const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const authRoutes = require("./routes/authRoutes");
const challengeRoutes = require("./routes/challengeRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const compileRoutes = require("./routes/compileRoutes")
dotenv.config();

const app = express();

// Middlewares
app.use(cors({ origin: ["http://localhost:3000", "http://localhost:5173"], credentials: true }));
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🌐 C Language WebApp API is running.");
});

// Challenge and Lesson routes
app.use("/api/lessons", lessonRoutes);
app.use("/api/challenges", challengeRoutes);

app.use("/api", compileRoutes)

module.exports = app;