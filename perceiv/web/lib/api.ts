import { CompareResponse, ImageResponse, SourceResponse, TextAnalysisResponse } from "@/lib/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

async function request<T>(path: string, body: object): Promise<T> {
  try {
    const response = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message || "Request failed");
    }

    return response.json() as Promise<T>;
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error(
        `Cannot reach API at ${API_URL}. Start the backend server and verify NEXT_PUBLIC_API_URL.`
      );
    }
    throw error;
  }
}

export const api = {
  analyzeText: (payload: { text?: string; url?: string }) =>
    request<TextAnalysisResponse>("/analyze/text", payload),
  analyzeSource: (payload: { url: string }) => request<SourceResponse>("/analyze/source", payload),
  analyzeCompare: (payload: { topic: string; originalClaim: string }) =>
    request<CompareResponse>("/analyze/compare", payload),
  analyzeImage: (payload: { imageBase64: string }) => request<ImageResponse>("/analyze/image", payload)
};
