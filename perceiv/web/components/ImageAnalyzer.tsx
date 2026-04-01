"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";
import { ImageResponse } from "@/lib/types";
import { Loader2, UploadCloud } from "lucide-react";
import { ChangeEvent, useState } from "react";

export function ImageAnalyzer() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ImageResponse | null>(null);

  const onSelectFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError("");
    try {
      const base64 = await toBase64(file);
      const response = await api.analyzeImage({ imageBase64: base64 });
      setResult(response);
    } catch (caughtError) {
      const message = caughtError instanceof Error ? caughtError.message : "Unexpected error";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader>
          <CardTitle>Deepfake Image Detection</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-border p-5 text-sm hover:border-primary">
            <UploadCloud className="h-5 w-5" />
            <span>Upload image or screenshot for OCR-backed verification</span>
            <input type="file" accept="image/*" className="hidden" onChange={onSelectFile} />
          </label>
          {loading ? (
            <Button disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing image
            </Button>
          ) : null}
          {error ? <p className="text-sm text-rose-500">{error}</p> : null}
        </CardContent>
      </Card>

      {result ? (
        <Card>
          <CardHeader>
            <CardTitle>Image Forensics Result</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>Verdict: {result.verdict}</p>
            <p>Confidence: {Math.round(result.confidence * 100)}%</p>
            <p>Screenshot: {result.isScreenshot ? "Yes" : "No"}</p>
            {result.ocrText ? <p>OCR: {result.ocrText}</p> : null}
            {result.heatmapBase64 ? (
              <img
                src={`data:image/png;base64,${result.heatmapBase64}`}
                alt="Manipulation heatmap"
                className="w-full rounded-lg border border-border"
              />
            ) : null}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const data = String(reader.result || "");
      resolve(data.replace(/^data:.+;base64,/, ""));
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
