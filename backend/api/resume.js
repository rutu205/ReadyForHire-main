// File: backend/api/resume.js

const express = require("express");
const multer = require("multer");
const pdf = require("pdf-parse");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

// Main route
router.post("/generate", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No resume file uploaded." });
    }

    const { role } = req.body;
    if (!role) {
      return res.status(400).json({ error: "Target role is missing." });
    }

    const pdfBuffer = req.file.buffer;
    const parsed = await pdf(pdfBuffer);
    const resumeText = parsed.text;

    const prompt = `
You are an expert technical recruiter. Based on the following resume text and the target job role, generate exactly 10 multiple-choice questions to assess the candidate's skills.

**Resume Text:**
---
${resumeText}
---

**Target Job Role:**
${role}

**Instructions:**
1. Generate exactly 10 questions.
2. The questions must be relevant to the skills in the resume AND the target job role.
3. Provide four options for each question.
4. Clearly indicate the correct answer for each question.
5. Return the output ONLY as a valid JSON array. Do not include any other text, markdown formatting (\`\`\`json), or explanations.

**Required JSON Format:**
[
  {
    "question": "Your question here...",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "answer": "The correct option text here"
  },
  ...
]
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let aiResponseText = await response.text();

    aiResponseText = aiResponseText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const questions = JSON.parse(aiResponseText);
    res.json({ questions });
  } catch (error) {
    console.error("Error in /generate route:", error);
    res.status(500).json({ error: "Failed to generate questions: " + error.message });
  }
});

module.exports = router;
