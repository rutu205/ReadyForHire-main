const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// --- 1. CONFIGURE GEMINI AI ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

// --- 2. DEFINE THE API ROUTE ---
// Full URL: POST http://localhost:5001/api/dashboard/analyze
router.post('/analyze', async (req, res) => {
  try {
    // --- 3. GET DATA FROM FRONTEND ---
    const { resumeScore, voiceAnalyses, essayAnalysis } = req.body;

    // Basic validation
    if (!resumeScore || !voiceAnalyses || !essayAnalysis) {
      return res.status(400).json({ error: "Missing assessment data." });
    }

    // Prepare data for the prompt (stringify objects)
    const resumeData = `Resume MCQ Score: ${resumeScore.score}/${resumeScore.total}`;
    // Combine voice analyses if there are multiple
    const voiceData = Object.entries(voiceAnalyses)
      .map(([key, analysis]) => `--- Voice Q${key.split('_')[1]} ---\nTranscript: ${analysis.transcript}\nFluency: ${analysis.scores.fluency}/10\nVocabulary: ${analysis.scores.vocabulary}/10\nRelevance: ${analysis.scores.relevance}/10\nFeedback: ${analysis.feedback.fluency} ${analysis.feedback.vocabulary} ${analysis.feedback.relevance}`)
      .join('\n\n');
    const essayData = `--- Essay Analysis ---\nClarity: ${essayAnalysis.scores.clarity}/10\nArticulation: ${essayAnalysis.scores.articulation}/10\nStructure: ${essayAnalysis.scores.structure}/10\nRelevance: ${essayAnalysis.scores.relevance}/10\nFeedback: ${essayAnalysis.feedback.clarity} ${essayAnalysis.feedback.articulation} ${essayAnalysis.feedback.structure} ${essayAnalysis.feedback.relevance}`;

    // --- 4. CREATE THE AI PROMPT ---
    const prompt = `
      You are an expert HR placement coach analyzing a candidate's readiness based on several assessments. 
      Here is the data:

      ${resumeData}

      ${voiceData}

      ${essayData}

      Instructions:
      1.  Provide an "overallSummary" (2-3 sentences) of the candidate's performance and placement readiness.
      2.  List exactly 4 key "strengths" observed across all assessments.
      3.  List exactly 3 specific "areasForImprovement".
      4.  Suggest a 3-step personalized "improvementRoadmap" with actionable advice.
      5.  Recommend 3 "learningResources" (title and platform) relevant to the areas for improvement.

      Return ONLY a valid JSON object. Do not include markdown (like \`\`\`json) or any other text.
      Do NOT suggest a specific job role. Focus ONLY on assessing readiness and improvement.
      
      Required JSON Format:
      {
        "overallSummary": "Your summary here...",
        "strengths": ["Strength 1", "Strength 2", "Strength 3", "Strength 4"],
        "areasForImprovement": ["Improvement 1", "Improvement 2", "Improvement 3"],
        "improvementRoadmap": [
          { "step": 1, "title": "Step 1 Title", "description": "Actionable advice for step 1..." },
          { "step": 2, "title": "Step 2 Title", "description": "Actionable advice for step 2..." },
          { "step": 3, "title": "Step 3 Title", "description": "Actionable advice for step 3..." }
        ],
        "learningResources": [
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

    res.json({ analysis: analysis });

  } catch (error) {
    console.error("Error in /api/dashboard/analyze route:", error);
    res.status(500).json({ error: "Failed to generate dashboard analysis: " + error.message });
  }
});

module.exports = router;