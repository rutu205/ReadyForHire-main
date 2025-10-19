const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// --- 1. CONFIGURE GEMINI AI ---
// Use the official .env variable name and the stable 'gemini-pro' model
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

// --- 2. DEFINE THE API ROUTE ---
// Full URL will be: POST http://localhost:5001/api/quiz/analyze
router.post('/analyze', async (req, res) => {
  try {
    // --- 3. GET ANSWERS FROM FRONTEND ---
    const { answers } = req.body;
    if (!answers) {
      return res.status(400).json({ error: "No answers provided." });
    }

    // Convert the answers object (e.g., {1: "In a team"}) into a simple string
    const answersText = Object.entries(answers)
      .map(([id, answer]) => `Q${id}: ${answer}`)
      .join('\n');

    // --- 4. CREATE THE AI PROMPT ---
    const prompt = `
      You are an expert career coach. Based on the following personality quiz answers, generate a career analysis.

      Answers:
      ---
      ${answersText}
      ---

      Instructions:
      1.  Suggest one primary job role (e.g., "Data Analyst", "UI/UX Designer", "Backend Developer").
      2.  Provide a "careerInsight" (1-2 sentences) explaining WHY this role fits the answers.
      3.  List exactly 4 "keyStrengths" based on the answers (e.g., "Analytical Thinker", "Creative Problem Solver").
      4.  Provide a 3-step "roadmap" for a beginner.
      5.  Suggest 2 "projects" for a beginner, including 3-4 technology "tags" for each.
      6.  Suggest 3 "resources" with a "title" and "platform" (e.g., "freeCodeCamp", "Coursera").

      Return ONLY a valid JSON object. Do not include markdown (like \`\`\`json) or any other text.
      
      Required JSON Format:
      {
        "jobRole": "Job Role Here",
        "careerInsight": "Your insight here...",
        "keyStrengths": ["Strength 1", "Strength 2", "Strength 3", "Strength 4"],
        "roadmap": [
          { "step": 1, "title": "Roadmap Step 1", "description": "Description for step 1..." },
          { "step": 2, "title": "Roadmap Step 2", "description": "Description for step 2..." },
          { "step": 3, "title": "Roadmap Step 3", "description": "Description for step 3..." }
        ],
        "projects": [
          { "title": "Project 1", "description": "Description for project 1", "tags": ["Tech1", "Tech2", "Tech3"] },
          { "title": "Project 2", "description": "Description for project 2", "tags": ["Tech1", "Tech2", "Tech3"] }
        ],
        "resources": [
          { "title": "Resource 1", "platform": "Platform 1" },
          { "title": "Resource 2", "platform": "Platform 2" },
          { "title": "Resource 3", "platform": "Platform 3" }
        ]
      }
    `;

    // --- 5. CALL THE GEMINI API ---
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let aiResponseText = await response.text();

    // --- 6. CLEAN & SEND THE RESPONSE ---
    aiResponseText = aiResponseText.replace(/```json/g, '').replace(/```/g, '').trim();

    const analysis = JSON.parse(aiResponseText);

    // Send the analysis back to the frontend
    res.json({ analysis: analysis });

  } catch (error) {
    console.error("Error in /api/quiz/analyze route:", error);
    // This will send the error to your frontend's .catch() block
    res.status(500).json({ error: "Failed to generate analysis: " + error.message });
  }
});

module.exports = router;