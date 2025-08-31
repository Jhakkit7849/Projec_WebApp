const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const authRoutes = require("./routes/authRoutes");
const challengeRoutes = require("./routes/challengeRoutes");
const lessonRoutes = require("./routes/lessonRoutes");

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("🌐 C Language WebApp API is running.");
});

// Challenge and Lesson routes
app.use("/api/lessons", lessonRoutes);



module.exports = app;