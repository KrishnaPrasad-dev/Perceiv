from fastapi import FastAPI
from pydantic import BaseModel

from deepfake import predict_deepfake
from heatmap import create_heatmap_overlay
from ocr import run_ocr

app = FastAPI(title="Perceiv AI Service", version="0.1.0")


class ImagePayload(BaseModel):
    imageBase64: str


@app.get("/health")
def health_check():
    return {"ok": True, "service": "perceiv-ai"}


@app.post("/detect")
def detect(payload: ImagePayload):
    verdict, confidence, image = predict_deepfake(payload.imageBase64)
    heatmap = create_heatmap_overlay(image)
    return {
        "verdict": verdict,
        "confidence": confidence,
        "heatmapBase64": heatmap,
    }


@app.post("/ocr")
def ocr(payload: ImagePayload):
    is_screenshot, ocr_text = run_ocr(payload.imageBase64)
    return {
        "isScreenshot": is_screenshot,
        "ocrText": ocr_text,
    }
