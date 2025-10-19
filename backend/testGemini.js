import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

async function testGeminiDirect() {
  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=" +AIzaSyCw8qF_vjHXF-J3LNMZu-cLqzGl92vyEX0,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "Say Hello Gemini!" }] }],
        }),
      }
    );

    const data = await response.json();
    console.log("✅ Direct Gemini test result:");
    console.log(data);
  } catch (error) {
    console.error("❌ Direct Gemini test failed:", error);
  }
}

testGeminiDirect();