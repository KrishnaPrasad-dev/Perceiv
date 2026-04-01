import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { analyzeCompareRouter } from "./routes/analyzeCompare.js";
import { analyzeImageRouter } from "./routes/analyzeImage.js";
import { analyzeSourceRouter } from "./routes/analyzeSource.js";
import { analyzeTextRouter } from "./routes/analyzeText.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: "15mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "perceiv-api" });
});

app.use("/analyze/text", analyzeTextRouter);
app.use("/analyze/image", analyzeImageRouter);
app.use("/analyze/source", analyzeSourceRouter);
app.use("/analyze/compare", analyzeCompareRouter);

app.use((error, _req, res, _next) => {
  const status = error.status || 500;
  res.status(status).json({ error: error.message || "Internal server error" });
});

app.listen(port, () => {
  console.log(`Perceiv API running on http://localhost:${port}`);
});
