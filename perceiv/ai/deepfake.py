from io import BytesIO
from typing import Tuple

import base64
from PIL import Image


# Placeholder inference: swap this with HuggingFace model inference in production.
def predict_deepfake(image_b64: str) -> Tuple[str, float, Image.Image]:
    image = Image.open(BytesIO(base64.b64decode(image_b64))).convert("RGB")
    verdict = "ai-generated"
    confidence = 0.86
    return verdict, confidence, image
