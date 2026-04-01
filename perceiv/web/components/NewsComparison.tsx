import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CompareResponse } from "@/lib/types";

type Props = {
  result: CompareResponse;
};

export function NewsComparison({ result }: Props) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Live News Comparison</CardTitle>
        <Badge>{result.consensus}</Badge>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <p className="text-muted-foreground">Credibility Gap: {result.credibilityGap}</p>
        <p>{result.summary}</p>
        <div className="space-y-2">
          {result.outlets.map((outlet, index) => (
            <div key={`${outlet.name}-${index}`} className="rounded-lg border border-border/70 p-3">
              <p className="font-medium">{outlet.name}</p>
              <p className="text-muted-foreground">{outlet.headline}</p>
              <p className="text-xs uppercase tracking-wide">{outlet.stance}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
