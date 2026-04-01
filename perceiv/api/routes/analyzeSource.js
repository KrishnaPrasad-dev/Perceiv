import express from "express";
import whois from "whois-json";
import { generateStructuredJson } from "../services/gemini.js";

export const analyzeSourceRouter = express.Router();

const fallback = {
  credibilityScore: 45,
  domainAge: "unknown",
  ownerTransparency: "partial",
  knownBias: "unknown",
  isVerifiedOutlet: false,
  pastViolations: "none known",
  outletType: "unknown",
  trustVerdict: "use with caution",
  summary: "Limited trust metadata was available for this domain."
};

analyzeSourceRouter.post("/", async (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: "Provide url" });
    }

    const domain = new URL(url).hostname;
    const whoisData = await whois(domain).catch(() => ({}));

    const prompt = `You are a media credibility analyst.
Given this domain and WHOIS data, return ONLY raw JSON:
${JSON.stringify(fallback, null, 2)}

Domain: ${domain}
WHOIS: ${JSON.stringify(whoisData)}`;

    const data = await generateStructuredJson(prompt, {
      ...fallback,
      domainAge: String(whoisData.creationDate || "unknown")
    });

    return res.json(data);
  } catch (error) {
    return next(error);
  }
});
