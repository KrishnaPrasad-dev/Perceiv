from io import BytesIO

import base64
import numpy as np
from PIL import Image    


def create_heatmap_overlay(image: Image.Image) -> str:
    arr = np.array(image)

    # Quick synthetic hotspot centered in image; replace with GradCAM output.
    h, w, _ = arr.shape
    yy, xx = np.mgrid[0:h, 0:w]
    dist = np.sqrt((xx - w / 2) ** 2 + (yy - h / 2) ** 2)
    mask = np.clip(1 - dist / (min(w, h) / 2), 0, 1)

    heat = np.zeros_like(arr)
    heat[..., 0] = (mask * 255).astype(np.uint8)

    blend = (0.65 * arr + 0.35 * heat).astype(np.uint8)
    out = Image.fromarray(blend)

    buff = BytesIO()
    out.save(buff, format="PNG")
    return base64.b64encode(buff.getvalue()).decode("utf-8")
