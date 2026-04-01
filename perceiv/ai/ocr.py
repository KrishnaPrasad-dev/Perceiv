from io import BytesIO

import base64
import pytesseract
from PIL import Image


def run_ocr(image_b64: str) -> tuple[bool, str]:
    image = Image.open(BytesIO(base64.b64decode(image_b64))).convert("RGB")
    text = pytesseract.image_to_string(image).strip()
    is_screenshot = len(text) > 20
    return is_screenshot, text
