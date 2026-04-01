import express from "express";
import NewsAPI from "newsapi";
import { generateStructuredJson } from "../services/gemini.js";

export const analyzeCompareRouter = express.Router();

const fallback = {
  credibilityGap: "medium",
  consensus: "partially supported",
  summary: "Some outlets cover similar events, but details diverge from the original claim.",
  outlets: []
};

analyzeCompareRouter.post("/", async (req, res, next) => {
  try {
    const { topic, originalClaim } = req.body;
    if (!topic || !originalClaim) {
      return res.status(400).json({ error: "Provide topic and originalClaim" });
    }

    const key = process.env.NEWS_API_KEY;
    let articles = [];

    if (key) {
      const newsapi = new NewsAPI(key);
      const response = await newsapi.v2.everything({
        q: topic,
        language: "en",
        sortBy: "relevancy",
        pageSize: 8
      });
      articles = response.articles || [];
    }

    const compactNews = articles.map((item) => ({
      source: item.source?.name,
      title: item.title,
      description: item.description
    }));

    const prompt = `You are a news comparison analyst for Perceiv.
Original claim: "${originalClaim}"
Other outlets reporting on same topic:
${JSON.stringify(compactNews, null, 2)}
Return ONLY raw JSON with this structure:
${JSON.stringify(fallback, null, 2)}`;

    const data = await generateStructuredJson(prompt, fallback);
    return res.json(data);
  } catch (error) {
    return next(error);
  }
});
