// File: backend/server.js

require("dotenv").config(); // Loads environment variables from a .env file

// --- 1. DIAGNOSTIC CHECK ---
// Use the *same* variable name in your check and your logs.
if (!process.env.GEMINI_API_KEY) {
  console.error("FATAL ERROR: GEMINI_API_KEY is not defined in your .env file.");
  console.error("Please ensure the .env file exists in the 'backend' folder.");
  process.exit(1); // Stop the server
} else {
  console.log("✅ Successfully loaded GEMINI_API_KEY from .env file.");
}

// --- 2. IMPORT MODULES ---
const express = require("express");
const cors = require("cors");
const resumeRoutes = require('./api/resume');
const quizRoutes = require('./api/quiz');
const essayRoutes = require('./api/essay');
const dashboardRoutes = require('./api/dashboard');
// --- 3. INITIALIZE EXPRESS APP ---
const app = express();

// --- 4. MIDDLEWARE ---
// Middleware must be set *after* 'app' is created.
app.use(cors());
app.use(express.json());

// --- 5. USE ROUTERS ---
// Tell the app to use your route files.
app.use("/api/resume", resumeRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/essay", essayRoutes);
app.use("/api/dashboard", dashboardRoutes);
// --- 6. TEST ROUTE ---
app.get("/", (req, res) => {
  res.send("Backend server is running successfully 🚀");
});

// --- 7. START SERVER ---
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});