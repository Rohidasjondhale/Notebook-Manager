import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", function (req, res) {
  res.send("NoteBook AI server is running.");
});

app.post("/api/summarize", async function (req, res) {
  try {
    const text = req.body.text;

    if (!text || text.trim().length < 20) {
      return res.status(400).json({ message: "Please add a little more text before summarizing." });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: "Gemini API key is missing. Add it to server/.env." });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: "Summarize the following personal note in 3 to 5 short bullet points. Keep the original meaning and use simple English. Note:\\n" + text
    });

    res.json({ summary: response.text || "No summary was returned. Please try again." });
  } catch (error) {
    console.error("Gemini error:", error.message);
    res.status(500).json({ message: "AI summarization failed. Check your API key, model access and internet connection." });
  }
});

app.listen(port, function () {
  console.log("NoteBook AI server running at http://localhost:" + port);
});