import { GoogleGenerativeAI } from "@google/generative-ai";

const key = process.env.GEMINI_API_KEY;
const modelName = "gemini-2.0-flash-exp";

let model;
if (key) {
  const client = new GoogleGenerativeAI(key);
  model = client.getGenerativeModel({ model: modelName });
}

export async function generateStructuredJson(prompt, fallback) {
  if (!model) return fallback;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();

  const sanitized = text.replace(/```json|```/g, "").trim();
  return JSON.parse(sanitized);
}
