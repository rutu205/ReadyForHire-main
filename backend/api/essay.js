const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// --- 1. CONFIGURE GEMINI AI ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

// --- 2. DEFINE THE API ROUTE ---
// Full URL: POST http://localhost:5001/api/essay/analyze
router.post('/analyze', async (req, res) => {
  try {
    // --- 3. GET ESSAY FROM FRONTEND ---
    const { essay, topic } = req.body;
    if (!essay || !topic) {
      return res.status(400).json({ error: "Missing essay or topic." });
    }

    // --- 4. CREATE THE AI PROMPT ---
    const prompt = `
      You are an expert writing coach and HR manager.
      A candidate was given the topic: "${topic}"
      
      Here is their essay:
      ---
      ${essay}
      ---

      Please analyze the essay and provide a score from 1 (poor) to 10 (excellent) and 
      1-2 sentences of constructive feedback for each of the following categories:
      1.  **Clarity:** How clear and easy to understand is the writing?
      2.  **Articulation:** How well are the ideas expressed? (e.g., vocabulary, professionalism)
      3.  **Structure:** How well is the essay organized? (e.g., intro, body, conclusion)
      4.  **Relevance:** How well does the essay answer the topic?

      Return ONLY a valid JSON object. Do not include markdown (like \`\`\`json) or any other text.
      
      Required JSON Format:
      {
        "scores": {
          "clarity": 8,
          "articulation": 7,
          "structure": 9,
          "relevance": 10
        },
        "feedback": {
          "clarity": "Your points are very clear and easy to follow.",
          "articulation": "You use professional language, but could vary your sentence structure.",
          "structure": "The essay has a logical flow with a clear beginning and end.",
          "relevance": "You directly addressed all parts of the topic."
        }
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
    console.error("Error in /api/essay/analyze route:", error);
    res.status(500).json({ error: "Failed to analyze essay: " + error.message });
  }
});

module.exports = router;