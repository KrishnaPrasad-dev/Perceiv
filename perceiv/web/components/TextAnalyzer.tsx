"use client";

import { FlaggedClaims } from "@/components/FlaggedClaims";
import { NewsComparison } from "@/components/NewsComparison";
import { SourcePanel } from "@/components/SourcePanel";
import { TrustScore } from "@/components/TrustScore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { api } from "@/lib/api";
import { CompareResponse, SourceResponse, TextAnalysisResponse } from "@/lib/types";
import { Loader2 } from "lucide-react";
import { useState } from "react";

export function TextAnalyzer() {
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [topic, setTopic] = useState("");
  const [analysis, setAnalysis] = useState<TextAnalysisResponse | null>(null);
  const [sourceData, setSourceData] = useState<SourceResponse | null>(null);
  const [compareData, setCompareData] = useState<CompareResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onAnalyze = async () => {
    setLoading(true);
    setError("");
    try {
      const textResult = await api.analyzeText({ text: text || undefined, url: url || undefined });
      setAnalysis(textResult);

      if (url) {
        const sourceResult = await api.analyzeSource({ url });
        setSourceData(sourceResult);
      }

      if (topic && textResult.flaggedClaims.length > 0) {
        const compareResult = await api.analyzeCompare({
          topic,
          originalClaim: textResult.flaggedClaims[0].claim
        });
        setCompareData(compareResult);
      }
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
          <CardTitle>Analyze News Text or URL</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <input
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://example.com/article"
            className="w-full rounded-lg border border-border bg-background/70 px-3 py-2 text-sm outline-none ring-primary transition focus:ring-2"
          />
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Paste article content or suspicious claim"
            className="min-h-40 w-full rounded-lg border border-border bg-background/70 px-3 py-2 text-sm outline-none ring-primary transition focus:ring-2"
          />
          <input
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
            placeholder="Topic for live comparison (optional)"
            className="w-full rounded-lg border border-border bg-background/70 px-3 py-2 text-sm outline-none ring-primary transition focus:ring-2"
          />
          <Button onClick={onAnalyze} disabled={loading || (!url && !text)}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Run Forensic Analysis
          </Button>
          {error ? <p className="text-sm text-rose-500">{error}</p> : null}
        </CardContent>
      </Card>

      {analysis ? (
        <div className="grid gap-5 lg:grid-cols-2">
          <TrustScore trustScore={analysis.trustScore} verdict={analysis.verdict} oneLineReason={analysis.oneLineReason} />
          <FlaggedClaims claims={analysis.flaggedClaims} />
          {sourceData ? <SourcePanel source={sourceData} /> : null}
          {compareData ? <NewsComparison result={compareData} /> : null}
        </div>
      ) : null}
    </div>
  );
}
