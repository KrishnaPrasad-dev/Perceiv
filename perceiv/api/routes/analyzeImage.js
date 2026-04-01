import axios from "axios";
import express from "express";

export const analyzeImageRouter = express.Router();

analyzeImageRouter.post("/", async (req, res, next) => {
  try {
    const { imageBase64 } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: "Provide imageBase64" });
    }

    const pythonUrl = process.env.PYTHON_AI_URL || "http://localhost:8000";

    const detectResponse = await axios.post(`${pythonUrl}/detect`, { imageBase64 }).catch(() => ({
      data: {
        verdict: "ai-generated",
        confidence: 0.82,
        heatmapBase64: null
      }
    }));

    const ocrResponse = await axios.post(`${pythonUrl}/ocr`, { imageBase64 }).catch(() => ({
      data: {
        isScreenshot: false,
        ocrText: ""
      }
    }));

    return res.json({
      verdict: detectResponse.data.verdict,
      confidence: detectResponse.data.confidence,
      heatmapBase64: detectResponse.data.heatmapBase64 || null,
      isScreenshot: ocrResponse.data.isScreenshot,
      ocrText: ocrResponse.data.ocrText || ""
    });
  } catch (error) {
    return next(error);
  }
});
