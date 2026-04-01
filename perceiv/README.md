# Perceiv

Perceiv is a full-stack AI fake-news detector with text forensics, source intelligence, cross-outlet comparison, and image deepfake analysis.

## Stack

- Frontend: Next.js 14, React, Tailwind, shadcn-style components
- Backend: Node.js, Express
- AI service: FastAPI, HuggingFace-ready pipeline, GradCAM-ready heatmaps, Tesseract OCR

## Project Structure

- `web/` Next.js frontend
- `api/` Express backend orchestration layer
- `ai/` FastAPI image microservice

## Prerequisites

- Node.js 20+
- Python 3.10+
- Tesseract installed and available in PATH

## 1) Configure backend env

Copy `api/.env.example` to `api/.env` and set:

- `GEMINI_API_KEY`
- `NEWS_API_KEY` (optional)
- `PYTHON_AI_URL` (default `http://localhost:8000`)

## 2) Start API server

```bash
cd api
npm install
npm run dev
```

Runs on `http://localhost:3001`.

## 3) Start AI service

```bash
cd ai
python -m venv .venv
# Windows
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Runs on `http://localhost:8000`.

## 4) Start frontend

```bash
cd web
npm install
npm run dev
```

Runs on `http://localhost:3000`.

## Important Note About AI Models

Current AI image inference uses a placeholder function in `ai/deepfake.py` so the full flow works immediately.
Replace it with HuggingFace model inference (for example `dima806/deepfake_vs_real_image_detection`) and replace synthetic heatmap generation in `ai/heatmap.py` with real GradCAM output.

## API Routes

- `POST /analyze/text` body: `{ text }` or `{ url }`
- `POST /analyze/source` body: `{ url }`
- `POST /analyze/compare` body: `{ topic, originalClaim }`
- `POST /analyze/image` body: `{ imageBase64 }`

## Frontend Env

Optional in `web/.env.local`:

- `NEXT_PUBLIC_API_URL=http://localhost:3001`
