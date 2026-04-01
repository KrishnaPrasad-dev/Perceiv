export type Verdict = "Real" | "Misleading" | "Fake";

export type TextAnalysisResponse = {
  trustScore: number;
  verdict: Verdict;
  oneLineReason: string;
  flaggedClaims: Array<{
    claim: string;
    reason: string;
    severity: "high" | "medium" | "low";
  }>;
  manipulationTechniques: string[];
  headlineMismatch: {
    detected: boolean;
    headline: string;
    mismatchReason: string;
  };
  isWhatsAppForward: {
    detected: boolean;
    triggers: string[];
    forwardRisk: "safe" | "suspicious" | "dangerous";
  };
  phantomSources: {
    detected: boolean;
    examples: string[];
  };
};

export type SourceResponse = {
  credibilityScore: number;
  domainAge: string;
  ownerTransparency: "transparent" | "hidden" | "partial";
  knownBias: string;
  isVerifiedOutlet: boolean;
  pastViolations: string;
  outletType: string;
  trustVerdict: "reliable" | "use with caution" | "unreliable";
  summary: string;
};

export type CompareResponse = {
  credibilityGap: "none" | "low" | "medium" | "high" | "extreme";
  consensus: "supported" | "partially supported" | "contradicted" | "no coverage";
  summary: string;
  outlets: Array<{
    name: string;
    headline: string;
    stance: "agrees" | "partially agrees" | "contradicts" | "unrelated";
  }>;
};

export type ImageResponse = {
  verdict: "real" | "ai-generated";
  confidence: number;
  heatmapBase64: string | null;
  isScreenshot: boolean;
  ocrText: string;
};
