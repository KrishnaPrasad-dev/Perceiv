import express from "express";
import { generateStructuredJson } from "../services/gemini.js";

export const analyzeTextRouter = express.Router();

const fallback = {
  trustScore: 52,
  verdict: "Misleading",
  oneLineReason: "Content uses emotionally loaded language and lacks clear evidence.",
  flaggedClaims: [],
  manipulationTechniques: ["Emotional Amplification"],
  headlineMismatch: {
    detected: false,
    headline: "",
    mismatchReason: ""
  },
  isWhatsAppForward: {
    detected: false,
    triggers: [],
    forwardRisk: "safe"
  },
  phantomSources: {
    detected: false,
    examples: []
  }
};

analyzeTextRouter.post("/", async (req, res, next) => {
  try {
    const { text, url } = req.body;
    if (!text && !url) {
      return res.status(400).json({ error: "Provide text or url" });
    }

    const content = text || `URL provided by user: ${url}`;

    const prompt = `You are Perceiv, an AI misinformation forensics engine.
Analyze the following content and return ONLY valid JSON.

Return this exact structure:
${JSON.stringify(fallback, null, 2)}

Content to analyze:
${content}`;

    const data = await generateStructuredJson(prompt, fallback);
    return res.json(data);
  } catch (error) {
    return next(error);
  }
});
